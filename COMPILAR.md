# Compilar y publicar

## Local (Windows)

```bat
npm ci
npm run dist
```
Resultado: `dist\ProjectHub_<versión>_portable.exe`.

## Local (Linux/macOS, compilación cruzada)

`npm run dist` también produce el .exe de Windows (electron-builder descarga lo necesario).

## Integración continua (GitHub Actions)

`.github/workflows/build.yml`:

| Evento | Qué hace |
|--------|----------|
| `push` a `main`, `pull_request` | Prueba de humo en Linux + compilación en Windows; el .exe queda como *artifact* (retención 90 días) |
| `push` de etiqueta `v*` | Lo anterior + publica el .exe en **Releases** |
| `workflow_dispatch` | Ejecución manual desde la pestaña Actions |

## Ícono propio

Copie `icon.ico` en `build/`.

## Firma de código (opcional)

Sin firma, SmartScreen avisa en la primera ejecución. Para firmar, agregue el certificado como secretos del repositorio y configure `CSC_LINK` y `CSC_KEY_PASSWORD` en el paso `npm run dist` del workflow; ponga además `signAndEditExecutable` en `true` en `package.json`.

## Problemas frecuentes

- **`Falta chart.js/...`**: ejecute `npm ci` antes de `npm run libs`.
- **La prueba falla en Linux por falta de pantalla**: use `xvfb-run -a npm test`.
