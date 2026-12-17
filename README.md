# Mi Web → mosset a mosset

Web personal de marca de Mar Ballester Pla.
Publicada en GitHub Pages: https://marballesterpla.github.io/Mi-Web/

## Fitxers
- `index.html` → estructura semàntica (header, nav, main, seccions, footer).
- `styles.css` → tokens CSS, paleta i tipografies (Fraunces / Hanken / Plex Mono), mode dia/nit.
- `script.js` → menú mòbil, filtre de targetes i tema amb localStorage.
- `chatbot.js` → chatbot-arbre de contacte (sense IA, sense xarxa) amb respostes preparades.
- `api.js` → widget de GitHub (API pública, sense clau) amb mètriques en directe.
- `embed-facada.js` → càrrega diferida de Spotify/YouTube (click-to-load, sense cookies fins al clic).
- `media/` → recursos propis: `fotos/`, `llibres/`, `poesia/`, `embeds/` i il·lustracions SVG.

## Decisions d'arquitectura
1. **Tokens CSS en lloc de colors solts** → el mode fosc canvia de cop sense tocar cada regla.
2. **Publicar des de `main` sense CNAME** → el CNAME apuntava a un domini que no resolia i la web no carregava; la URL de github.io funciona sense configuració extra.
3. **Carrusel genèric amb `data-carrusel`** → `carrusel.js` serveix per a qualsevol bloc de fitxes apilades; només cal afegir l'atribut i les classes, sense duplicar codi en cada secció.
4. **Click-to-load als bots d'embed** → els iframes de Spotify i YouTube no es creen fins que l'usuari clica, per no enviar cookies de tercers abans del consentiment.

## Com es publica
GitHub Pages des de la rama `main`, carpeta arrel (`/`), amb `.nojekyll` per publicar la web tal qual.
