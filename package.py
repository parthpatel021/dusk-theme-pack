"""Build the unpacked Chrome download or verify the checked-in copy."""
import argparse
import json
from pathlib import Path
import subprocess
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--check', action='store_true', help='Verify without writing files')
args = parser.parse_args()
root = Path(__file__).resolve().parent
src = root / 'Dusk-Theme-Pack'
preview = root / 'preview'
archive = preview / 'Dusk-Theme-Pack.zip'
manifest = json.loads((src / 'manifest.json').read_text())
files = {'manifest.json', manifest['action']['default_popup'], 'popup.js', 'popup.css'}
files.update(manifest['icons'].values())
for script in manifest['content_scripts']:
    files.update(script['js'] + script['css'])

payload = {'LICENSE': (root / 'LICENSE').read_bytes(),
           'INSTALL.md': (root / 'README.md').read_text().split('## Install in desktop Chrome')[1]
           .split('## Choose a theme')[0].strip().encode() + b'\n'}
for name in sorted(files):
    path = src / name
    if path.suffix == '.js':
        subprocess.run(['node', '--check', path], check=True)
    payload[f'{src.name}/{name}'] = path.read_bytes()

for name in ('48.png', 'editor.css'):
    expected = (src / name).read_bytes()
    if not args.check:
        (preview / name).write_bytes(expected)
    if (preview / name).read_bytes() != expected:
        raise SystemExit(f'Stale preview file: {name}')

if not args.check:
    with ZipFile(archive, 'w') as package:
        for name, data in payload.items():
            entry = ZipInfo(name)
            entry.external_attr = 0o100644 << 16
            package.writestr(entry, data, compress_type=ZIP_DEFLATED)

with ZipFile(archive) as package:
    if sorted(package.namelist()) != sorted(payload) or any(
        package.read(name) != data for name, data in payload.items()
    ):
        raise SystemExit('Stale archive. Run python3 package.py')
print(f"Verified {manifest['name']} {manifest['version']}")
