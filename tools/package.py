"""Rebuild the standalone download locally, without publishing."""
import hashlib
import os
from pathlib import Path
import subprocess
import zipfile

os.chdir(Path(__file__).resolve().parents[1])
subprocess.run(["node", "--test"], check=True)
folder = Path("skills/formpine")
files = ["SKILL.md", "agents/openai.yaml", "scripts/client.mjs", "scripts/formpine.mjs"]
for path in [folder, *folder.rglob("*")]:
    if path.is_symlink() or (path.is_file() and path.relative_to(folder).as_posix() not in files):
        raise ValueError(f"Unexpected skill file: {path}")
for name in files:
    if name.endswith(".mjs"):
        subprocess.run(["node", "--check", folder / name], check=True)

archive = Path("dist/formpine.zip")
archive.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(archive, "w") as out:
    for name in files:
        info = zipfile.ZipInfo("formpine/" + name)
        info.external_attr = 0o100644 << 16
        out.writestr(info, (folder / name).read_bytes())
digest = hashlib.sha256(archive.read_bytes()).hexdigest()
archive.with_name("SHA256SUMS").write_text(f"{digest}  {archive.name}\n")
print(digest, archive)
