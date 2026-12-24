from pathlib import Path
import sys
import zipfile

if len(sys.argv) != 3:
    raise SystemExit('Uso: python zip-release.py <carpeta_app> <archivo_zip>')

source = Path(sys.argv[1]).resolve()
output = Path(sys.argv[2]).resolve()
if not source.is_dir():
    raise SystemExit(f'No existe la carpeta de distribución: {source}')

output.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(output, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=6, allowZip64=True) as archive:
    files = sorted(p for p in source.rglob('*') if p.is_file())
    for file in files:
        relative = file.relative_to(source.parent)
        archive.write(file, relative.as_posix())
        print(f'Incluido: {relative.as_posix()}')

print(f'ZIP creado: {output} ({output.stat().st_size:,} bytes; {len(files)} archivos)')
