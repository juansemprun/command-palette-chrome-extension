#!/usr/bin/env bash
# scripts/package-extension.sh
# Runs Chrome Web Store pre-flight checks and packages a clean runtime-only ZIP
# into dist/dart-command-palette-v<version>.zip (zero build step per DEC-001).

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

python3 - <<'PY'
import json
import pathlib
import struct
import sys
import zipfile

root = pathlib.Path(".")
manifest_path = root / "manifest.json"
if not manifest_path.is_file():
    sys.exit("ERROR: manifest.json not found.")

manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

# 1. Manifest pre-flight checks
errors = []

if manifest.get("manifest_version") != 3:
    errors.append("manifest_version must be 3.")

name = manifest.get("name", "")
if not name or len(name) > 75:
    errors.append(f"name must be 1..75 chars (got {len(name)}).")

desc = manifest.get("description", "")
if not desc or len(desc) > 132:
    errors.append(f"description must be 1..132 chars (got {len(desc)}).")

for field_name, val in [("name", name), ("description", desc)]:
    if "raycast" in val.lower():
        errors.append(f"manifest.{field_name} contains trademarked term 'Raycast'.")

version = manifest.get("version", "")
if not version:
    errors.append("manifest.version is missing.")

# Verify icons exist and match declared pixel dimensions
def png_dimensions(path: pathlib.Path):
    data = path.read_bytes()
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError(f"{path} is not a valid PNG")
    w, h = struct.unpack(">II", data[16:24])
    return w, h

for size_str, rel_path in manifest.get("icons", {}).items():
    p = root / rel_path
    if not p.is_file():
        errors.append(f"Missing icon file: {rel_path}")
    else:
        expected = int(size_str)
        w, h = png_dimensions(p)
        if (w, h) != (expected, expected):
            errors.append(f"Icon {rel_path} is {w}x{h}, expected {expected}x{expected}.")

# Verify service worker & web_accessible_resources exist
sw = manifest.get("background", {}).get("service_worker")
if sw and not (root / sw).is_file():
    errors.append(f"Missing service_worker: {sw}")

for war in manifest.get("web_accessible_resources", []):
    for res in war.get("resources", []):
        if not (root / res).is_file():
            errors.append(f"Missing web_accessible_resource: {res}")

if errors:
    print("PRE-FLIGHT FAILED:")
    for e in errors:
        print("  -", e)
    sys.exit(1)

print(f"Pre-flight OK: {name} v{version} ({len(desc)}/132 description chars)")

# 2. Build clean runtime-only ZIP
include_roots = [
    "manifest.json",
    "background",
    "content",
    "popup",
    "shared",
    "icons",
]

ignore_names = {".DS_Store", "Thumbs.db"}

dist_dir = root / "dist"
dist_dir.mkdir(exist_ok=True)
zip_path = dist_dir / f"dart-command-palette-v{version}.zip"
if zip_path.exists():
    zip_path.unlink()

packaged_files = []
with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
    for entry in include_roots:
        p = root / entry
        if p.is_file():
            zf.write(p, arcname=p.as_posix())
            packaged_files.append(p.as_posix())
        elif p.is_dir():
            for child in sorted(p.rglob("*")):
                if child.is_file() and child.name not in ignore_names:
                    arc = child.as_posix()
                    zf.write(child, arcname=arc)
                    packaged_files.append(arc)

size_kb = zip_path.stat().st_size / 1024
print(f"\nCreated {zip_path} ({size_kb:.1f} KB, {len(packaged_files)} files):")
for f in packaged_files:
    print(f"  + {f}")
PY
