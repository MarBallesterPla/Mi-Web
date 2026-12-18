/* ═══════════════════════════════════════════════════════════════
   Els dos camins (Robert Frost). Només es mostra la primera visita.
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
      <h2 id="camins-titol">Dos camins es bifurquen</h2>
      <p class="camins__intro">Tria per on vols començar. Els dos porten a la mateixa Mar.</p>
      <svg class="camins__svg" viewBox="0 0 640 250" aria-hidden="true">
        <path class="camins__tronc" d="M320 250 C320 205 318 180 304 150"/>
        <path class="camins__cami camins__cami--esq" d="M304 150 C260 118 186 108 110 52"/>
        <path class="camins__cami camins__cami--dreta" d="M304 150 C356 118 440 108 530 52"/>
        <circle class="camins__bosc" cx="110" cy="52" r="7"/>
        <circle class="camins__bosc" cx="530" cy="52" r="7"/>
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
      const dins04 = desti === 'mossets' || desti === 'disco';
      const el = document.getElementById(dins04 ? 'llindars' : desti);
      if (!el) return;
      neteja();
      el.classList.add('es-activa');
      if (dins04) el.classList.add('mostra-extra');
      const s = SECCIONS.find(x => x.id === desti);
      if (desti === 'disco') {
        cap.innerHTML = '<p class="vista-detall__etq">05 — Mosset</p><h2>Disco i funk dels 70/80</h2><p class="vista-detall__sub">música que recarrega</p>';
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
        contacte: '#contacte .formulari',
        gusta_gimnas: '#gusta .caixa--gimnas'
      };
      const selector = desti === 'gusta' ? ANCRES.gusta_gimnas : ANCRES[desti];
      const filla = selector ? document.querySelector(selector) : null;
      if (desti === 'disco' && filla) filla.open = true;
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
      { clau: 'sèrie',      desti: 'disco',    etiqueta: 'Disco i funk' },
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
