# Mi Web → mosset a mosset

Web personal de marca de Mar Ballester Pla.
Publicada en GitHub Pages: https://marballesterpla.github.io/Mi-Web/

## Ficheros
- `index.html` → estructura semántica (header, nav, main, secciones, footer).
- `styles.css` → tokens CSS, paleta y tipografías (Fraunces / Hanken / Plex Mono), modo día/noche.
- `script.js` → menú móvil, filtro de tarjetas y tema con localStorage.
- `chatbot.js` → chatbot-árbol de contacto (sin IA, sin red) con respuestas preparadas.
- `api.js` → widget de GitHub (API pública, sin clave) con métricas en directo.
- `embed-facada.js` → carga diferida de Spotify/YouTube (click-to-load, sin cookies hasta el clic).
- `media/` → recursos propios (SVG/ilustraciones) y carpetas para fotos/libros.

## Decisiones de arquitectura
1. **Tokens CSS en vez de colores sueltos** → el modo oscuro cambia de golpe sin tocar cada regla.
2. **Publicar desde `main` sin CNAME** → el CNAME apuntaba a un dominio que no resolvía y la web no cargaba; la URL de github.io funciona sin configuración extra.

## Cómo se publica
GitHub Pages desde la rama `main`, carpeta raíz (`/`), con `.nojekyll` para publicar la web tal cual.
