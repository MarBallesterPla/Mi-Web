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

## Nota per a Edu

En els dies que hem tingut de marge he volgut donar forma a una idea que tenia en el cap: afegir una mica més d'interactivitat sense fer la web pesada de descarregar. El punt de partida va ser la web que havia definit el dia abans. D'ací va eixir l'experiment dels dos camins, que després hem fusionat a `main`. El detall tècnic i les ordres estan arxivats a `docs/prompts.md`.

### Com ho explicaria jo (text de Mar, amb correccions ortogràfiques)

> Com es suposa que encara estic dins del plaç que havíem acordat, he decidit intentar donar forma a la idea que tenia en el cap. M'agradava la idea d'afegir-li una mica més d'interactivitat, però sense que fora massa pesat de descarregar. Així que a partir de la web que vaig definir ahir vaig començar a experimentar com aconseguir que la web permetera veure l'original (el camí de l'esquerra) i, d'una altra banda, volia que tinguera un aspecte més compacte. Se'm va ocórrer utilitzar les caixes que ja tenien interactivitat de la secció de llindars: en els llindars s'arrepleguen influències que he rebut i que m'han fet veure la realitat que m'envolta amb una perspectiva més rica, diferents formes d'art que existeixen al nostre voltant i a les quals no sempre prestem atenció, que a vegades fan clic en nosaltres i ens transformen una mica i poc a poc, una darrere l'altra, ajudant a convertir-nos en qui som i a forjar la nostra identitat.
>
> Vaig trobar que el tema dels camins resulta recurrent dins de la meua ment i de les influències que solen vindre al cap. Per una banda està la peça de Machado (una mica com el vers de *Pain*, d'Imagine Dragons: «I'm the one at the sail, I'm the master of my sea, oh-ooh»), en què se'ns recorda que el nostre destí no està establert en pedra: és adaptable a les nostres experiències, les nostres circumstàncies i el que decidim fer amb elles.
>
> Però he trobat més joc en el poema de Frost per a mostrar les opcions de veure la mateixa pàgina de dues maneres diferents. D'ací va sorgir la idea de l'animació que es carrega al principi (i a la qual es pot tornar amb la fletxeta de recàrrega a la dreta). En el poema l'autor descriu com, en una caminata, es va trobar en una bifurcació i com es debat entre els dos camins, perquè «both roads were really about the same». En el cas de la web el contingut és el mateix, però segons el camí que tries canvien l'embolcall i l'experiència de visualització.
>
> Una mica com els camins que triem en la vida: a vegades dubtem quin triar i, una vegada feta la tria, ens preguntem si l'altre camí hauria sigut millor, més profitós o més fàcil. Quan en realitat l'únic camí que importa és on estàs xafant ara mateix, perquè és el moment present i el que fas ara el que crea nous senders amb noves bifurcacions de possibilitats entre les quals triar.

### Per què aquest disseny (inspiració)

- **Els llindars com a portada del camí dret:** no són una llista de coses que m'agraden, sinó les influències que em fan veure la realitat amb una mirada més rica. Per això la vista compacta és la seua graella i no un menú: ells són el fil conductor.
- **Machado i Imagine Dragons:** la idea que el destí no està escrit en pedra, sinó que es fa en caminar, és la que va portar la poesia al carrusel de «Més mossets».
- **Frost:** «both roads were really about the same» va donar el joc de les dues opcions: el contingut és idèntic, però l'experiència canvia. D'ací l'animació d'entrada i el botó ↺ per a reviure-la.
- **El paisatge:** el cel de posta de sol, el riu, els oleanders en flor i el martinet no són imatges de stock: vénen de les meues fotos de la galeria (`cel-drama.webp`, `garca-riu.webp`).
- **La idea força:** l'únic camí que importa és el que estàs xafant ara; el present obri noves bifurcacions. Això és el que la web intenta dir sense paraules.
