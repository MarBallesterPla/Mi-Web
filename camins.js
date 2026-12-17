/* ═══════════════════════════════════════════════════════════════
   Els dos camins (Robert Frost). Només es mostra la primera visita.
   Camí esquerra → la web de sempre, sencera (no es toca res).
   Camí dreta    → vista de targetes que substitueix el full llarg.
   ═══════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const CLAU = 'camins-triats';
  const html = document.documentElement;

  let triat = null;
  try { triat = localStorage.getItem(CLAU); } catch (e) {}

  const SECCIONS = [
    { id: 'sobre',    num: '01', titol: 'Sobre mi',      sub: 'la segona oportunitat' },
    { id: 'fet',      num: '02', titol: 'El que he fet', sub: 'estudis, cursos i projectes' },
    { id: 'gusta',    num: '03', titol: 'M’agrada',      sub: 'natura, gimnàs i sèries' },
    { id: 'llindars', num: '04', titol: 'Els llindars',  sub: 'obres que em van canviar' },
    { id: 'mossets',  num: '05', titol: 'Més mossets',   sub: 'el poder de la poesia' },
    { id: 'contacte', num: '06', titol: 'Contacte',      sub: 'escriu-me' }
  ];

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
          <strong>Camí de la dreta</strong><small>Una altra manera de mirar</small>
        </button>
      </div>
    </div>`;

  const guardar = (cami) => {
    try { localStorage.setItem(CLAU, cami); } catch (e) {}
  };

  const muntarTargetes = () => {
    const tauler = document.createElement('nav');
    tauler.className = 'vista-targetes';
    tauler.id = 'vista-targetes';
    tauler.setAttribute('aria-label', 'Tria una secció');
    tauler.innerHTML = SECCIONS.map(s => `
      <button type="button" class="targeta-vista" data-seccio="${s.id}">
        <span class="targeta-vista__num" aria-hidden="true">${s.num}</span>
        <strong>${s.titol}</strong>
        <small>${s.sub}</small>
        <span class="targeta-vista__fletxa" aria-hidden="true">↗</span>
      </button>`).join('');
    document.body.appendChild(tauler);

    const tornar = document.createElement('button');
    tornar.type = 'button';
    tornar.className = 'vista-tornar';
    tornar.textContent = '← Tornar a les targetes';
    tornar.hidden = true;
    document.body.appendChild(tornar);

    const detall = document.createElement('div');
    detall.className = 'vista-detall';
    document.body.appendChild(detall);
    const originals = new Map();

    tauler.addEventListener('click', (e) => {
      const b = e.target.closest('[data-seccio]');
      if (!b) return;
      const id = b.dataset.seccio;
      const el = id === 'mossets'
        ? document.querySelector('.llindars__extra')
        : document.getElementById(id);
      if (!el) return;
      if (!originals.has(el)) originals.set(el, { pare: el.parentNode, seguent: el.nextSibling });
      const seccio = SECCIONS.find(s => s.id === id);
      if (seccio) {
        const cap = document.createElement('header');
        cap.className = 'vista-detall__cap';
        cap.innerHTML = `<p class="vista-detall__etq">${seccio.num} — Secció</p><h2>${seccio.titol}</h2><p class="vista-detall__sub">${seccio.sub}</p>`;
        detall.appendChild(cap);
      }
      detall.appendChild(el);
      html.dataset.vista = 'detall';
      html.dataset.seccio = id;
      tauler.hidden = true;
      tornar.hidden = false;
      const desti = id === 'mossets' ? el.querySelector('.carrusel')
                  : id === 'contacte' ? el.querySelector('.formulari') : null;
      if (desti) requestAnimationFrame(() => desti.scrollIntoView({ block: 'start' }));
      else scrollTo(0, 0);
      tornar.focus();
    });

    tornar.addEventListener('click', () => {
      originals.forEach((o, el) => o.pare.insertBefore(el, o.seguent));
      originals.clear();
      detall.replaceChildren();
      html.dataset.vista = 'targetes';
      delete html.dataset.seccio;
      tauler.hidden = false;
      tornar.hidden = true;
      scrollTo(0, 0);
      tauler.querySelector('button')?.focus();
    });
  };

  overlay.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cami]');
    if (!b) return;
    const cami = b.dataset.cami;
    guardar(cami);
    if (cami === 'dreta') {
      html.dataset.vista = 'targetes';
      muntarTargetes();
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
    html.dataset.vista = 'targetes';
    muntarTargetes();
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
