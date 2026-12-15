# Mi Web ? mosset a mosset

Web personal de marca de Mar Ballester Pla.
Publicada en GitHub Pages: https://marballesterpla.github.io/Mi-Web/

## Ficheros
- `index.html` ? estructura sem?ntica (header, nav, main, secciones, footer).
- `style.css` ? tokens CSS, paleta y tipograf?as (Fraunces / Hanken / Plex Mono), modo d?a/noche.
- `script.js` ? men? m?vil, filtro de tarjetas y tema con localStorage.
- `chatbot.js` ? chatbot-?rbol de contacto (sin IA, sin red) con respuestas preparadas.
- `api.js` ? widget de GitHub (API p?blica, sin clave) con m?tricas en directo.
- `embed-facada.js` ? carga diferida de Spotify/YouTube (click-to-load, sin cookies hasta el clic).
- `media/` ? recursos propios (SVG/ilustraciones) y carpetas para fotos/libros.

## Decisiones de arquitectura
1. **Tokens CSS en vez de colores sueltos** ? el modo oscuro cambia de golpe sin tocar cada regla.
2. **Publicar desde `main` sin CNAME** ? el CNAME apuntaba a un dominio que no resolv?a y la web no cargaba; la URL de github.io funciona sin configuraci?n extra.

## C?mo se publica
GitHub Pages desde la rama `main`, carpeta ra?z (`/`), con `.nojekyll` para publicar la web tal cual.
