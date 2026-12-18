/* ═══════════════════════════════════════════════════════════════
   La bifurcació (Robert Frost). Només es mostra la primera visita.
   Camí esquerra → la web de sempre, sencera (no es toca res).
   Camí dreta    → la portada són els llindars: les sis peces pengen
                   d'ací i cada una enllaça amb la seua secció.
   ═══════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const CLAU = 'camins-triats';
  const html = document.documentElement;

  let triat = null;
  try { triat = localStorage.getItem(CLAU); } catch (e) {}

  /* Les sis peces del camí dreta: cinc obres + Més mossets. El número
     és el que porta el vincle; l'atribut és l'element del DOM. */
  const PECES = [
    { num: '01', id: 'llindar1', titol: 'La música que em mou',              sub: 'Stevie Wonder · Superstition' },
    { num: '02', id: 'llindar2', titol: 'Un quadre que et para',             sub: 'Van Gogh · La nit estrellada' },
    { num: '03', id: 'llindar3', titol: 'Una pel·lícula que et canvia',      sub: 'Projecte Salvació' },
    { num: '04', id: 'llindar4', titol: 'Un joc que et deixa pensant',       sub: 'Els Sims' },
    { num: '05', id: 'llindar5', titol: 'Una sèrie per a desconnectar',      sub: 'Perdidos' },
    { num: '06', id: 'llindar6', titol: 'Un llibre que t’obri la ment',      sub: 'Süskind · El perfum' },
    { num: '07', id: 'mossets',  titol: 'Més mossets',                       sub: 'el poder de la poesia' }
  ];

  /* Les seccions de la web a les que poden portar els vincles. */
  const SECCIONS = [
    { id: 'sobre',    num: '01', titol: 'Sobre mi',      sub: 'la segona oportunitat' },
    { id: 'fet',      num: '02', titol: 'El que he fet', sub: 'estudis, cursos i projectes' },
    { id: 'gusta',    num: '03', titol: 'M’agrada',      sub: 'natura, gimnàs i sèries' },
    { id: 'llindars', num: '04', titol: 'Els llindars',  sub: 'obres que em van canviar' },
    { id: 'mossets',  num: '05', titol: 'Més mossets',   sub: 'el poder de la poesia' },
    { id: 'contacte', num: '06', titol: 'Contacte',      sub: 'escriu-me' }
  ];

  /* Cada obra es vincula amb la secció que té a eixa alçada a la web:
     01 ↔ M'agrada (gimnàs), 02 ↔ El que he fet, 03 ↔ Sobre mi… */
  const NUM_A_ID = { '01': 'gusta', '02': 'fet', '03': 'sobre', '04': 'mossets', '05': 'mossets', '06': 'contacte' };

  const overlay = document.createElement('div');
  overlay.className = 'camins';
  overlay.innerHTML = `
    <div class="camins__dialeg" role="dialog" aria-modal="true" aria-labelledby="camins-titol">
      <p class="camins__etq">Robert Frost · The Road Not Taken</p>
      <h2 id="camins-titol">Un camí es bifurca en dos</h2>
      <p class="camins__intro">Tria per on vols començar. Els dos porten a la mateixa Mar.</p>
      <svg class="camins__svg" viewBox="0 0 640 250" role="img" aria-label="Dos senders que es bifurquen als peus d'una muntanya, entre oleanders, canyissos i un riu al capvespre">
        <defs>
          <linearGradient id="cel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#f0a07f"/>
            <stop offset="0.55" stop-color="#f9cc9e"/>
            <stop offset="1" stop-color="#eae3b8"/>
          </linearGradient>
          <linearGradient id="aigua" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#8cbfb2"/>
            <stop offset="1" stop-color="#4e857d"/>
          </linearGradient>
          <radialGradient id="llum" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stop-color="#fff3c4" stop-opacity=".9"/>
            <stop offset="1" stop-color="#fff3c4" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <g class="camins__camera">
        <!-- cel de posta de sol, Arbres en silueta i riu (cel-drama + garca-riu) -->
        <g class="camins__paisatge">
          <rect x="0" y="0" width="640" height="250" fill="url(#cel)"/>
          <circle cx="304" cy="62" r="70" fill="url(#llum)"/>
          <circle cx="304" cy="62" r="11" fill="#fff1c0"/>
          <path d="M0 176 C34 158 58 170 86 156 C112 144 138 168 166 156 C194 144 222 170 250 158 C278 146 300 166 324 158 C352 146 378 170 406 158 C434 146 462 170 490 158 C518 146 548 170 576 158 C600 148 620 168 640 160 L640 214 L0 214 Z"
                fill="#3d4a34" opacity=".9"/>
          <path d="M0 196 C60 184 110 200 170 190 C230 180 280 198 340 190 C400 182 450 200 510 190 C570 180 610 196 640 190 L640 236 L0 236 Z"
                fill="#557046" opacity=".85"/>
          <path d="M0 214 C120 198 240 226 360 212 C480 198 560 224 640 210 L640 250 L0 250 Z" fill="url(#aigua)"/>
          <g stroke="#d9eade" stroke-width="1.5" fill="none" opacity=".7">
            <path d="M30 230 Q70 226 110 231 M150 240 Q190 236 230 241 M420 232 Q460 228 500 233 M540 242 Q580 238 620 243"/>
          </g>
        </g>
        <!-- canyissos a la vora del riu -->
        <g class="camins__canyissos" fill="none" stroke-linecap="round">
          <g stroke="#4f7d43" stroke-width="2.5">
            <path d="M40 216 Q34 196 30 184 M48 218 Q52 198 58 188 M56 216 Q60 200 66 194"/>
            <path d="M580 216 Q574 196 570 186 M590 218 Q596 198 602 190"/>
          </g>
          <g stroke="#8aa85c" stroke-width="1.6">
            <path d="M80 220 Q76 206 72 198 M90 220 Q94 206 98 200"/>
          </g>
        </g>
        <!-- oleanders en flor, com els de la foto del riu -->
        <g class="camins__flors">
          <g class="camins__rama camins__rama--esq" stroke="#6c5238" stroke-width="2" fill="none">
            <path d="M0 8 C34 18 56 36 88 46 C112 54 130 58 146 66"/>
            <g fill="#5d8a4a" stroke="none">
              <ellipse cx="30" cy="18" rx="8" ry="2.6" transform="rotate(28 30 18)"/>
              <ellipse cx="62" cy="34" rx="8" ry="2.6" transform="rotate(-18 62 34)"/>
              <ellipse cx="98" cy="48" rx="8" ry="2.6" transform="rotate(32 98 48)"/>
              <ellipse cx="128" cy="60" rx="7" ry="2.4" transform="rotate(-22 128 60)"/>
            </g>
            <g fill="#e8889c" stroke="none">
              <circle cx="42" cy="26" r="4.5"/><circle cx="50" cy="22" r="3.5"/><circle cx="46" cy="32" r="3"/>
              <circle cx="76" cy="40" r="4.5"/><circle cx="84" cy="36" r="3.5"/><circle cx="80" cy="46" r="3"/>
              <circle cx="112" cy="54" r="4.5"/><circle cx="120" cy="50" r="3.5"/><circle cx="116" cy="60" r="3"/>
              <circle cx="140" cy="64" r="4"/><circle cx="146" cy="60" r="3"/>
            </g>
          </g>
          <g class="camins__rama camins__rama--dreta" stroke="#6c5238" stroke-width="2" fill="none">
            <path d="M640 8 C606 18 584 36 552 46 C528 54 510 58 494 66"/>
            <g fill="#5d8a4a" stroke="none">
              <ellipse cx="610" cy="18" rx="8" ry="2.6" transform="rotate(-28 610 18)"/>
              <ellipse cx="578" cy="34" rx="8" ry="2.6" transform="rotate(18 578 34)"/>
              <ellipse cx="542" cy="48" rx="8" ry="2.6" transform="rotate(-32 542 48)"/>
              <ellipse cx="512" cy="60" rx="7" ry="2.4" transform="rotate(22 512 60)"/>
            </g>
            <g fill="#e8889c" stroke="none">
              <circle cx="598" cy="26" r="4.5"/><circle cx="590" cy="22" r="3.5"/><circle cx="594" cy="32" r="3"/>
              <circle cx="564" cy="40" r="4.5"/><circle cx="556" cy="36" r="3.5"/><circle cx="560" cy="46" r="3"/>
              <circle cx="528" cy="54" r="4.5"/><circle cx="520" cy="50" r="3.5"/><circle cx="524" cy="60" r="3"/>
              <circle cx="500" cy="64" r="4"/><circle cx="494" cy="60" r="3"/>
            </g>
          </g>
          <!-- un parell de branquetes més, una a cada banda -->
          <g class="camins__rama" stroke="#6c5238" stroke-width="1.6" fill="none">
            <path d="M0 78 C28 88 50 100 72 110"/>
            <g fill="#5d8a4a" stroke="none">
              <ellipse cx="28" cy="90" rx="6" ry="2" transform="rotate(26 28 90)"/>
              <ellipse cx="52" cy="102" rx="6" ry="2" transform="rotate(-16 52 102)"/>
            </g>
            <g fill="#e8889c" stroke="none">
              <circle cx="36" cy="94" r="3.4"/><circle cx="44" cy="88" r="2.6"/><circle cx="60" cy="104" r="3"/><circle cx="70" cy="110" r="2.4"/>
            </g>
          </g>
          <g class="camins__rama" stroke="#6c5238" stroke-width="1.6" fill="none">
            <path d="M640 78 C612 88 590 100 568 110"/>
            <g fill="#5d8a4a" stroke="none">
              <ellipse cx="612" cy="90" rx="6" ry="2" transform="rotate(-26 612 90)"/>
              <ellipse cx="588" cy="102" rx="6" ry="2" transform="rotate(16 588 102)"/>
            </g>
            <g fill="#e8889c" stroke="none">
              <circle cx="604" cy="94" r="3.4"/><circle cx="596" cy="88" r="2.6"/><circle cx="580" cy="104" r="3"/><circle cx="570" cy="110" r="2.4"/>
            </g>
          </g>
        </g>
        <!-- els dos senders de terra -->
        <g class="camins__vores" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M320 244 C318 226 310 210 304 198"/>
          <path d="M304 198 C250 205 170 195 150 160 C135 130 170 132 222 140"/>
          <path d="M304 198 C358 205 438 195 458 160 C473 130 438 132 386 140"/>
        </g>
        <g class="camins__cami-fons" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M320 244 C318 226 310 210 304 198"/>
          <path d="M304 198 C250 205 170 195 150 160 C135 130 170 132 222 140"/>
          <path d="M304 198 C358 205 438 195 458 160 C473 130 438 132 386 140"/>
        </g>
        <path class="camins__tronc" d="M320 244 C318 226 310 210 304 198"/>
        <path class="camins__ruta camins__ruta--esq" d="M304 198 C250 205 170 195 150 160 C135 130 170 132 222 140"/>
        <path class="camins__ruta camins__ruta--dreta" d="M304 198 C358 205 438 195 458 160 C473 130 438 132 386 140"/>
        <!-- La muntanya es dibuixa DESPRÉS dels camins: els extrema hi
             passen per sota i sembla que s'hi perden, no que s'hi acaben. -->
        <g class="camins__muntanya">
          <path d="M186 168 L304 68 L422 168 Z" fill="#465442"/>
          <path d="M230 168 L304 68 L378 168 Z" fill="#36442f"/>
          <path d="M304 68 L280 102 L291 98 L304 109 L317 98 L328 102 Z" fill="#f1f1e1"/>
          <path d="M304 68 L304 109" stroke="#e6e9d8" stroke-width="1" opacity=".5"/>
        </g>
        <circle class="camins__nodi" cx="304" cy="198" r="4.5"/>
        <!-- el martinet de la foto, a la vora de l'aigua -->
        <g class="camins__martinet" transform="translate(342 2)">
          <ellipse cx="168" cy="207" rx="10" ry="4.5" fill="#e2e6db"/>
          <path d="M160 206 Q166 202 174 207" stroke="#6b7a72" stroke-width="1.4" fill="none"/>
          <path d="M176 205 C186 200 186 188 181 183" stroke="#e2e6db" stroke-width="3.2" fill="none" stroke-linecap="round"/>
          <circle cx="181" cy="182" r="2.6" fill="#e2e6db"/>
          <path d="M183 182 L193 182" stroke="#d6a14a" stroke-width="2" stroke-linecap="round"/>
          <path d="M166 211 L164 222 M172 211 L174 222" stroke="#6b7a72" stroke-width="1.6" stroke-linecap="round"/>
        </g>
        <!-- pètals que cauen -->
        <g class="camins__pals" fill="#e8889c">
          <ellipse class="camins__fulla camins__fulla--1" cx="180" cy="60" rx="3" ry="1.6"/>
          <ellipse class="camins__fulla camins__fulla--2" cx="470" cy="70" rx="2.6" ry="1.4"/>
          <ellipse class="camins__fulla camins__fulla--3" cx="360" cy="50" rx="2.4" ry="1.3"/>
          <ellipse class="camins__fulla camins__fulla--4" cx="250" cy="90" rx="2.8" ry="1.5"/>
        </g>
        </g>
      </svg>
      <div class="camins__opcions">
        <button type="button" class="camins__boto camins__boto--esq" data-cami="esquerra">
          <strong>Camí de l’esquerra</strong><small>La web de sempre, sencera</small>
        </button>
        <button type="button" class="camins__boto camins__boto--dreta" data-cami="dreta">
          <strong>Camí de la dreta</strong><small>Els llindars, un per un</small>
        </button>
      </div>
    </div>`;

  const guardar = (cami) => {
    try { localStorage.setItem(CLAU, cami); } catch (e) {}
  };

  const muntarCamíDreta = () => {
    html.classList.add('dreta');
    /* El botó per eixir de la secció oberta i tornar a la portada. */
    const tornar = document.createElement('button');
    tornar.type = 'button';
    tornar.className = 'vista-tornar';
    tornar.textContent = '← Tornar als llindars';
    tornar.hidden = true;
    document.body.appendChild(tornar);

    /* El títol gran que encapçalava les targetes ara no cal: la portada
       és la pròpia secció 04, que ja té el seu capítol. */
    const cap = document.createElement('header');
    cap.className = 'vista-detall__cap';
    document.body.appendChild(cap);

    /* El <main> de l'HTML es tanca abans d'hora: #llindars i el peu no
       en són fills. Per això tot es controla amb marques al <html> i
       amb classes .es-activa, no amb la estructura. */
    /* Apaga tot, però la portada (.seccio-portada) es torna a encendre
       de seguida: al camí dreta és l'única que es veu quan no hi ha cap
       secció oberta. */
    const neteja = () => {
      document.querySelectorAll('.es-activa, .mostra-extra')
        .forEach(x => { x.classList.remove('es-activa'); x.classList.remove('mostra-extra'); });
      const p = document.querySelector('.seccio-portada');
      p?.classList.add('es-activa');
    };

    /* Obri una secció (o Més mossets, o el mosset de disco) al camí dreta. */
    const anar = (desti) => {
      const dins04 = desti === 'mossets' || desti === 'disco' || desti === 'mossets-llista';
      const el = document.getElementById(dins04 ? 'llindars' : desti);
      if (!el) return;
      neteja();
      el.classList.add('es-activa');
      if (dins04) el.classList.add('mostra-extra');
      const s = SECCIONS.find(x => x.id === desti);
      if (desti === 'disco') {
        cap.innerHTML = '<p class="vista-detall__etq">05 — Mosset</p><h2>Disco i funk dels 70/80</h2><p class="vista-detall__sub">música que recarrega</p>';
      } else if (desti === 'mossets-llista') {
        cap.innerHTML = '<p class="vista-detall__etq">05 — Mossets</p><h2>Més mossets</h2><p class="vista-detall__sub">disco i funk, sèries i més</p>';
      } else if (s) {
        cap.innerHTML = `<p class="vista-detall__etq">${s.num} — Secció</p><h2>${s.titol}</h2><p class="vista-detall__sub">${s.sub}</p>`;
      }
      html.setAttribute('data-seccio', desti);
      html.setAttribute('data-llindar', '');
      tornar.hidden = false;
      /* Àncores dins de la secció: música → gimnàs; Més mossets → carrusel;
         Contacte → formulari; Sèrie → el mosset de disco i funk. */
      const ANCRES = {
        mossets: '#llindars .carrusel',
        disco: '#llindars .mossets .mosset:first-child',
        'mossets-llista': '#llindars .mossets',
        contacte: '#contacte .formulari',
        gusta_gimnas: '#gusta .caixa--gimnas'
      };
      const selector = desti === 'gusta' ? ANCRES.gusta_gimnas : ANCRES[desti];
      const filla = selector ? document.querySelector(selector) : null;
      if (desti === 'disco' && filla) filla.open = true;
      if (desti === 'mossets-llista') {
        /* S'obra el mosset de Sèrie (Reacher), que és l'altra sèrie. */
        document.querySelectorAll('#llindars .mossets .mosset')[2]?.setAttribute('open', '');
      }
      if (filla) requestAnimationFrame(() => filla.scrollIntoView({ block: 'start' }));
      else scrollTo(0, 0);
      tornar.focus();
    };

    /* Des de la navegació (‹ ›): canviar de llindar sense eixir de la 04.
       Si el destí és Més mossets, eixim de la portada i anem al carrusel. */
    const navegar = (art) => {
      const el = art === 'mossets' ? document.getElementById('llindars') : art;
      if (!el) return;
      if (art === 'mossets') { anar('mossets'); return; }
      html.setAttribute('data-seccio', 'llindars');
      html.setAttribute('data-llindar', el.getAttribute('id'));
      cap.innerHTML = '';
      tornar.hidden = false;
      scrollTo(0, 0);
    };

    const tornarPortada = () => {
      /* A la portada cal veure totes les peces: es tanca el filtre
         individual que havien posat les fletxes. */
      html.setAttribute('data-llindar', '');
      neteja();
      cap.innerHTML = '';
      html.setAttribute('data-seccio', '');
      html.setAttribute('data-llindar', '');
      tornar.hidden = true;
      scrollTo(0, 0);
    };

    tornar.addEventListener('click', tornarPortada);

    muntarLlindars(anar, navegar);
  };

  /* Posa a la graella la classe .portada-llindars perquè el CSS
     l'convertisca en la portada del camí dreta. */
  const marcaPortada = () => {
    const g = document.querySelector('#llindars .llindars__graella');
    if (g) g.classList.add('portada-llindars');
    const s = document.getElementById('llindars');
    if (s) { s.classList.add('seccio-portada'); s.classList.add('es-activa'); }
  };

  const muntarLlindars = (anar, navegar) => {
    const graella = document.querySelector('#llindars .llindars__graella');
    if (!graella) return;
    marcaPortada();
    /* Ordre de la portada: els dos llargs (pel·lícula i llibre) al final,
       perquè el principi quede menys carregat. El vincle de cada obra
       s'identifica pel títol, no per la posició. */
    const clau = (a) => (a.querySelector('h3')?.textContent.trim() || '');
    const ordre = ['música', 'quadre', 'joc', 'sèrie', 'pel·lícula', 'llibre'];
    const articles = ordre
      .map(k => [...graella.querySelectorAll(':scope > article.llindar')].find(a => clau(a).toLowerCase().includes(k)))
      .filter(Boolean);
    graella.querySelectorAll(':scope > article.llindar').forEach(a => {
      if (!articles.includes(a)) articles.push(a);
    });
    articles.forEach(a => graella.appendChild(a));

    /* Destí de cada obra, pel seu títol. El número que es mostra al vincle
       és el de la seua posició a la portada (01, 02, …). */
    const VINCLES = [
      { clau: 'música',     desti: 'gusta',    etiqueta: 'Gimnàs' },
      { clau: 'quadre',     desti: 'fet' },
      { clau: 'joc',        desti: 'mossets' },
      { clau: 'sèrie',      desti: 'mossets-llista', etiqueta: 'Més mossets' },
      { clau: 'pel·lícula', desti: 'sobre' },
      { clau: 'llibre',     desti: 'contacte' }
    ];

    articles.forEach((art, i) => {
      const id = `llindar${i + 1}`;
      art.setAttribute('id', id);

      /* El vincle: número + títol de la secció, enllaç al peu. */
      const num = String(i + 1).padStart(2, '0');
      const cfg = VINCLES.find(v => clau(art).toLowerCase().includes(v.clau));
      if (cfg && !art.querySelector('.llindar__vincle')) {
        const s = SECCIONS.find(x => x.id === cfg.desti);
        const btn = document.createElement('a');
        btn.className = 'llindar__vincle';
        btn.href = `#${cfg.desti}`;
        btn.setAttribute('data-ancla', cfg.desti);
        btn.innerHTML =
          `<span aria-hidden="true">${num}</span><span>${cfg.etiqueta || (s ? s.titol : cfg.desti)}</span><span aria-hidden="true">↗</span>`;
        art.appendChild(btn);
      }

      /* 2. Navegació circular per les set peces: les cinc obres i el
         mosaic de Més mossets, que tanca la fila. L'identificador
             s'acaba de posar amunt, però si no es reflectix a l'atribut
             es recupera per posició. */
      const tot = [...articles, 'mossets'];
      const r = articles.indexOf(art);
      const seg = tot[(r + 1) % tot.length];
      const ant = tot[(r - 1 + tot.length) % tot.length];
      const nom = (x) => x === 'mossets'
        ? 'Més mossets'
        : x.querySelector('h3')?.textContent.trim() || '';
      /* Els articles no tenen id a l'HTML, i l'atribut id no sempre es
         pot lleg de seguida: el destí es dedueix de la posició. */
      const destin = (x) => {
        if (x === 'mossets') return 'mossets';
        const k = articles.indexOf(x);
        return 'llindar' + (k + 1);
      };

      if (!art.querySelector('.llindar__nav')) {
        const nav = document.createElement('p');
        nav.className = 'llindar__nav';
        /* Enlloc d'un atribut data- (algun filtre dels que hi ha ací els
           eixuga), el destí és la posició dins la llista, que sempre
           existeix: «peça 2» és la de dalt, i el seu títol. */
        const fer = (cls, x) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = cls;
          b.setAttribute('data-desti', destin(x));
          b.innerHTML = cls === 'llindar__nav-ant'
            ? '‹ <span>' + nom(x) + '</span>'
            : '<span>' + nom(x) + '</span> ›';
          return b;
        };
        nav.appendChild(fer('llindar__nav-ant', ant));
        nav.appendChild(fer('llindar__nav-seg', seg));
        art.appendChild(nav);
      }
    });

    /* Més mossets no es veu a la portada: s'hi accedeix només pels
       vincles (el del joc va al carrusel, el de la sèrie al mosset de
       disco i funk). La setena targeta s'ha llevat. */

    /* Tot plegat dins del camí dreta: enllaços → seccions; fletxes →
       la peça següent, sense eixir de la portada. */
    document.addEventListener('click', (e) => {
      if (!html.getAttribute('data-seccio') && !graella.classList.contains('portada-llindars')) return;
      const vincle = e.target.closest('.llindar__vincle');
      if (vincle) {
        e.preventDefault();
        anar(vincle.getAttribute('data-ancla'));
        return;
      }
      const nav = e.target.closest('.llindar__nav button');
      if (nav) {
        e.preventDefault();
        const desti = nav.getAttribute('data-desti');
        navegar(desti === 'mossets' ? 'mossets' : document.getElementById(desti));
      }
    });
  };

  overlay.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cami]');
    if (!b) return;
    const cami = b.dataset.cami;
    guardar(cami);
    if (cami === 'dreta') {
      html.setAttribute('data-seccio', '');
      html.setAttribute('data-llindar', '');
      muntarCamíDreta();
    }
    overlay.remove();
    /* En triar el camí no recarreguem: cal muntar el botó ↺ ací també,
       si no no apareix fins a la següent visita. */
    muntarReinici();
  });

  const muntarReinici = () => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'camins-reinici';
    b.textContent = '↺';
    b.title = 'Tornar als dos camins de l’inici';
    b.setAttribute('aria-label', 'Tornar als dos camins de l’inici');
    b.addEventListener('click', () => {
      try { localStorage.removeItem(CLAU); } catch (e) {}
      location.reload();
    });
    document.body.appendChild(b);
  };

  if (triat === 'dreta') {
    html.setAttribute('data-seccio', '');
    html.setAttribute('data-llindar', '');
    muntarCamíDreta();
    muntarReinici();
    return;
  }
  if (triat) { // ja s'ha triat el camí esquerra: la web carrega sense res més
    muntarReinici();
    return;
  }

  document.body.appendChild(overlay);
  overlay.querySelector('[data-cami="esquerra"]')?.focus();
})();
