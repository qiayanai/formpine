"""Rebuild the standalone download locally, without publishing."""
import hashlib
import os
from pathlib import Path
import subprocess
import zipfile

os.chdir(Path(__file__).resolve().parents[1])
subprocess.run(["node", "--test"], check=True)
folder = Path("skills/formpine")
files = [
    "SKILL.md",
    "agents/openai.yaml",
    "examples/bug-report.json",
    "examples/contact-form.json",
    "examples/course-evaluation.json",
    "examples/customer-satisfaction.json",
    "examples/event-registration.json",
    "examples/feature-voting.json",
    "examples/job-application.json",
    "examples/lead-generation.json",
    "examples/product-feedback.json",
    "examples/quote-request.json",
    "examples/user-research.json",
    "examples/waitlist.json",
    "references/analytics.md",
    "references/authentication.md",
    "references/commands.md",
    "references/delivery.md",
    "references/embed.md",
    "references/field-types.md",
    "references/form-design.md",
    "references/live-operations.md",
    "references/project-delivery.md",
    "references/publishing.md",
    "references/troubleshooting.md",
    "scripts/client.mjs",
    "scripts/formpine.mjs",
    "scripts/insights.mjs",
    "scripts/project-context.mjs",
    "scripts/qr.mjs",
    "scripts/schema.mjs"
]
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
