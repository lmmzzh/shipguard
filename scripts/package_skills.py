"""Create deterministic ZIPs of installable skill folders and check the contents."""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import re
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
VERSION = re.search(r"^## (\d+\.\d+\.\d+)\b", (ROOT / "CHANGELOG.md").read_text(), re.M)[1]


def bundles():
    for file in sorted((ROOT / "packs").glob("*.json")):
        pack = json.loads(file.read_text(encoding="utf-8"))
        if not re.fullmatch("[a-z0-9-]+", file.stem) or pack["name"] != file.stem:
            raise ValueError("Unexpected pack name")
        yield "shipguard-" + file.stem, pack["skills"]


def package(output):
    sums = []
    for name, members in bundles():
        entries = {"LICENSE": (ROOT / "LICENSE").read_bytes()}
        sources = {}
        for source in members:
            folder = ROOT / source
            if not folder.is_dir() or folder.resolve() != folder or ROOT not in folder.resolve().parents:
                raise ValueError("Invalid skill path " + source)
            skill = folder.name
            if skill in sources or not (folder / "SKILL.md").is_file():
                raise ValueError("Missing or duplicate skill " + skill)
            sources[skill] = source
            for file in sorted(folder.rglob("*")):
                if file.is_symlink():
                    raise ValueError("Unexpected symlink " + str(file))
                if file.is_file() and file.suffix in (".md", ".yaml"):
                    rel = file.relative_to(folder)
                    if any(piece.startswith(".") for piece in rel.parts):
                        raise ValueError("Hidden skill content")
                    entries["skills/" + skill + "/" + rel.as_posix()] = file.read_bytes()
        entries["manifest.json"] = (json.dumps({
            "name": name, "tag": "v" + VERSION, "sources": sources
        }, sort_keys=True, indent=2) + "\n").encode()
        archive = output / f"{name}-v{VERSION}.zip"
        with ZipFile(archive, "x") as zipped:
            for entry, content in sorted(entries.items()):
                info = ZipInfo(entry)
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                zipped.writestr(info, content, compress_type=ZIP_DEFLATED, compresslevel=9)
        with ZipFile(archive) as zipped:
            if (sorted(zipped.namelist()) != sorted(entries) or zipped.testzip() or
                    any(zipped.read(p) != source for p, source in entries.items())):
                raise ValueError("Archive verification failed")
        sums.append(sha256(archive.read_bytes()).hexdigest() + "  " + archive.name)
        print(archive.name, len(sources), "skills verified")
    (output / "SHA256SUMS").write_text("\n".join(sums) + "\n", encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, help="New directory outside this checkout. Omit to test only.")
    args = parser.parse_args()
    if args.output:
        destination = args.output.resolve()
        if ROOT == destination or ROOT in destination.parents:
            parser.error("Choose a new directory outside the checkout.")
        destination.mkdir(mode=0o700)
        package(destination)
    else:
        with TemporaryDirectory() as tmp:
            package(Path(tmp))
