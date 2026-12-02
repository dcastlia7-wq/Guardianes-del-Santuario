# Guardianes del Santuario · Portafolio

Sitio estático (HTML, CSS y JavaScript, sin dependencias) para mostrar el videojuego.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `guardianes-del-santuario`), público.
2. Sube **todo el contenido de esta carpeta** (`index.html`, `style.css`, `script.js`, `favicon.png`, `.nojekyll` y la carpeta `assets`).
3. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Espera uno o dos minutos. La página queda en `https://TU-USUARIO.github.io/guardianes-del-santuario/`.

## Qué editar

- **Enlace de descarga:** en `index.html` busca `drive.google.com` y cámbialo por el enlace final del .zip del juego. El enlace de Drive debe estar en "Cualquier persona con el enlace".
- **Video:** en `index.html` busca `BtJNSs2RlS0` (dos veces) y cámbialo por el ID de tu video de YouTube. Debe estar en público o no listado.
- **Equipo:** sección `id="equipo"`.
- **Colores y fuentes:** variables al inicio de `style.css`.

## Estructura

```
index.html
style.css
script.js
favicon.png
assets/   (logo, ícono, guardianes, enemigos, niveles, objetos, gameplay y mapa mental)
```
