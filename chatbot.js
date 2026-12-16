(() => {
  'use strict';

  // EDITA ACÍ EL TEXT (ve de notas.txt): respostes del bot (arbre de regles, sense IA)
  const RESPOSTES = {
    salutacio: "Hola! Sóc l'assistent de la web de Mar Ballester Pla. Pregunta'm pels seus estudis, projectes, gustos, llibres o com contactar amb ella.",
    qui: "Sóc el bot de la web de Mar Ballester Pla. No sóc una persona: només responc amb frases que ella ha deixat preparades.",
    estudis: "Mar estudia 1r de DAM a l'IES Simarro (Xàtiva). Abans va provar Enginyeria Tècnica de Gestió de Sistemes i ara ha agafat una segona oportunitat, mosset a mosset.",
    projectes: "Mar ha fet cursos d'Ofimàtica, Disseny Web i Multimèdia, i ara estudia Programació amb IA a 1r de DAM. També ha fet un projecte propi: una CLI per a buscar i ordenar ofertes de feina des del terminal. Pots vore-ho a la secció \"El que he fet\".",
    llibres: "El seu llibre dels llindars és El perfum, de Patrick Süskind: li va fer percebre el món a través d'un sentit al qual no solem prestar atenció. Pots llegir-ne un tros a la secció \"Els llindars\".",
    gustos: "Fora de classe li agrada caminar per la natura, anar al gimnàs, passar temps amb la família i aprendre coses noves. En música, li agrada Stevie Wonder, el funk i el soul dels 70 i el disco dels 80; en cinema, Project Hail Mary i El Senyor dels Anells; i en sèries, Reacher i The Wheel of Time.",
    contacte: "Pots escriure a Mar a mar_ballester@hotmail.com. També tens l'enllaç de correu a la secció de Contacte.",
    practiques: "Mar està buscant pràctiques FCT per la zona de Xàtiva o València. Si li vols fer una proposta, el millor és escriure-li a mar_ballester@hotmail.com.",
    historia: "Mar no va encaixar en Enginyeria Tècnica de Gestió de Sistemes, però ho va prendre com una dada, no com un fracàs. Ara continua aprenent pas a pas: mosset a mosset.",
    defecte: "Això no ho tinc preparat, però pots escriure directament a Mar a mar_ballester@hotmail.com i t'ho respon ella."
  };

  // Paraules clau per tema (valencià/castellà). El bot tria la resposta, no genera text.
  const RAMAS = [
    { tema: 'salutacio', claus: ['hola', 'bon dia', 'bona vesprada', 'bona nit', 'bones', 'hey', 'ei', 'hello', 'hi'] },
    { tema: 'qui', claus: ['qui ets', 'quien eres', 'que eres', 'que ets', 'bot', 'assistent', 'asistente'] },
    { tema: 'estudis', claus: ['estudia', 'estudies', 'estudiar', 'dam', 'simarro', 'cicle', 'ciclo', 'clase', 'classe', 'formacio', 'formacion', 'programacio', 'programacion'] },
    { tema: 'projectes', claus: ['projecte', 'proyecto', 'proyectos', 'projectes', 'fet', 'hecho', 'portfolio', 'portafoli', 'web', 'cursos', 'curso', 'ofimatica', 'multimedia', 'disseny', 'diseno', 'cli', 'busca', 'feina'] },
    { tema: 'llibres', claus: ['llibre', 'libro', 'perfum', 'perfume', 'suskind', 'lectura', 'llegir', 'novela', 'novella'] },
    { tema: 'gustos', claus: ['agrada', 'gusta', 'gustos', 'aficions', 'aficiones', 'natura', 'naturaleza', 'gimnas', 'gym', 'series', 'serie', 'familia', 'apren', 'hobby', 'musica', 'stevie', 'wonder', 'funk', 'soul', 'disco', 'pelicula', 'cine', 'reacher', 'wheel', 'anells', 'hail mary', 'journey'] },
    { tema: 'contacte', claus: ['contacte', 'contacto', 'correu', 'correo', 'email', 'mail', 'escriure', 'escribir', 'contactar', 'missatge', 'mensaje'] },
    { tema: 'practiques', claus: ['practiques', 'practicas', 'fct', 'trabajo', 'traball', 'empresa', 'contractar', 'contratar'] },
    { tema: 'historia', claus: ['historia', 'abans', 'antes', 'enginyeria', 'ingenieria', 'segona oportunitat', 'segunda oportunidad', 'fracas', 'fracaso', 'canvi', 'cambio'] }
  ];

  const normalitza = (text) =>
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const triaResposta = (pregunta) => {
    const p = normalitza(pregunta);
    if (!p) return RESPOSTES.defecte;

    const stop = new Set(['que','qui','com','ets','eres','el','la','els','les','un','una','de','del','per','a','en','i','o','em','et','li','ens','us','ho','t','me','te','se','es','lo','los','las','mi','tu','su']);
    let millorTema = null;
    let millorPuntuacio = 0;

    for (const branca of RAMAS) {
      let punts = 0;
      for (const clau of branca.claus) {
        const c = normalitza(clau);
        if (!c) continue;
        if (p === c) punts += 4;
        else if (new RegExp('\\b' + c + '\\b').test(p)) punts += 3;
        else if (c.includes(p) && p.length >= 4) punts += 2;
        else {
          // Coincidència per paraules soltes (sense paraules comunes)
          const paraulesClau = c.split(' ').filter(w => w.length > 2 && !stop.has(w));
          const paraulesPregunta = new Set(p.split(' ').filter(w => w.length > 2 && !stop.has(w)));
          for (const paraula of paraulesClau) {
            if (paraulesPregunta.has(paraula)) punts += 1;
          }
        }
      }
      if (punts > millorPuntuacio) {
        millorPuntuacio = punts;
        millorTema = branca.tema;
      }
    }

    if (millorTema && millorPuntuacio >= 2) return RESPOSTES[millorTema];
    return RESPOSTES.defecte;
  };

  const estil = document.createElement('style');
  estil.textContent = `
    .cbot{position:fixed;right:1rem;bottom:1rem;z-index:80;font-family:var(--cos,system-ui,sans-serif);color:var(--text,#1C2620)}
    .cbot__boto{width:56px;height:56px;border-radius:50%;border:1px solid var(--línia-fort,rgba(28,38,32,.85));background:var(--groc,#F2C200);color:var(--tinta,#1C2620);display:grid;place-items:center;box-shadow:0 10px 24px rgba(0,0,0,.12);cursor:pointer}
    .cbot__boto:hover{transform:translate(-2px,-2px)}
    .cbot__boto:focus-visible,.cbot__tanca:focus-visible,.cbot__enviar:focus-visible,.cbot__input:focus-visible,.cbot__rapida:focus-visible{outline:3px solid var(--groc-fort,#B8860B);outline-offset:2px}
    .cbot__panel{position:absolute;right:0;bottom:72px;width:min(360px,calc(100vw - 2rem));max-height:min(70vh,560px);background:var(--panell,#FBF8F0);border:1px solid var(--línia,rgba(28,38,32,.18));border-radius:12px;box-shadow:0 18px 40px rgba(0,0,0,.16);display:none;overflow:hidden}
    .cbot.es-obert .cbot__panel{display:flex;flex-direction:column}
    .cbot__cap{display:flex;align-items:center;justify-content:space-between;gap:.5rem;padding:.85rem 1rem;background:var(--groc,#F2C200);color:var(--tinta,#1C2620);border-bottom:1px solid var(--línia,rgba(28,38,32,.18))}
    .cbot__titol{margin:0;font:700 .95rem/1.2 var(--display,Georgia,serif)}
    .cbot__sub{margin:.15rem 0 0;font:.72rem/1.2 var(--mono,monospace);opacity:.85}
    .cbot__tanca{border:1px solid rgba(28,38,32,.25);background:transparent;color:inherit;width:32px;height:32px;border-radius:8px;cursor:pointer;font-size:1.1rem;line-height:1}
    .cbot__missatges{padding:.9rem;overflow:auto;display:flex;flex-direction:column;gap:.65rem;min-height:180px;background:var(--fons,#F4F0E4)}
    .cbot__msg{max-width:88%;padding:.7rem .8rem;border-radius:10px;font-size:.9rem;line-height:1.45;border:1px solid var(--línia,rgba(28,38,32,.18))}
    .cbot__msg--bot{align-self:flex-start;background:var(--panell,#FBF8F0)}
    .cbot__msg--tu{align-self:flex-end;background:color-mix(in srgb,var(--groc,#F2C200) 28%,var(--panell,#FBF8F0));border-color:color-mix(in srgb,var(--groc,#F2C200) 55%,var(--línia,rgba(28,38,32,.18)))}
    .cbot__rapides{display:flex;flex-wrap:wrap;gap:.4rem;padding:0 .9rem .75rem;background:var(--fons,#F4F0E4)}
    .cbot__rapida{font:500 .72rem/1 var(--mono,monospace);padding:.45rem .6rem;border-radius:999px;border:1px solid var(--línia,rgba(28,38,32,.18));background:var(--panell,#FBF8F0);cursor:pointer;color:var(--text,#1C2620)}
    .cbot__rapida:hover{background:color-mix(in srgb,var(--groc,#F2C200) 20%,var(--panell,#FBF8F0))}
    .cbot__form{display:flex;gap:.5rem;padding:.75rem;border-top:1px solid var(--línia,rgba(28,38,32,.18));background:var(--panell,#FBF8F0)}
    .cbot__input{flex:1;min-width:0;padding:.7rem .75rem;border:1px solid var(--línia,rgba(28,38,32,.18));border-radius:8px;background:var(--fons,#F4F0E4);color:var(--text,#1C2620);font:inherit;font-size:.9rem}
    .cbot__enviar{padding:.7rem .9rem;border-radius:8px;border:1px solid var(--línia-fort,rgba(28,38,32,.85));background:var(--groc,#F2C200);color:var(--tinta,#1C2620);font:600 .82rem/1 var(--mono,monospace);cursor:pointer}
    .cbot__enviar:hover{filter:brightness(.98)}
    @media (max-width:480px){.cbot__panel{width:calc(100vw - 2rem);max-height:65vh}}
    @media (prefers-reduced-motion:reduce){.cbot__boto:hover{transform:none}}
  `;
  document.head.appendChild(estil);

  const arrel = document.createElement('div');
  arrel.className = 'cbot';
  arrel.innerHTML = `
    <button class="cbot__boto" type="button" aria-label="Obrir el xat amb l'assistent de Mar" aria-expanded="false" aria-controls="cbot-panel">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H9l-4.2 3.15c-.5.38-1.2.02-1.2-.6V16A2.5 2.5 0 0 1 4 13.5v-7Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
        <path d="M8 8.5h8M8 11.5h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
      </svg>
    </button>
    <section class="cbot__panel" id="cbot-panel" role="dialog" aria-modal="true" aria-label="Xat amb l'assistent de Mar" aria-hidden="true">
      <div class="cbot__cap">
        <div>
          <p class="cbot__titol">Mosset</p>
          <p class="cbot__sub">assistent de la web de Mar</p>
        </div>
        <button class="cbot__tanca" type="button" aria-label="Tancar el xat">×</button>
      </div>
      <div class="cbot__missatges" aria-live="polite" aria-relevant="additions"></div>
      <div class="cbot__rapides" aria-label="Preguntes ràpides">
        <button type="button" class="cbot__rapida" data-pregunta="Què estudies?">Estudis</button>
        <button type="button" class="cbot__rapida" data-pregunta="Quins projectes tens?">Projectes</button>
        <button type="button" class="cbot__rapida" data-pregunta="Què t'agrada?">Gustos</button>
        <button type="button" class="cbot__rapida" data-pregunta="Quin és el teu llibre favorit?">Llibre</button>
        <button type="button" class="cbot__rapida" data-pregunta="Com et puc contactar?">Contacte</button>
      </div>
      <form class="cbot__form">
        <label class="visually-hidden" for="cbot-input">Escriu una pregunta</label>
        <input class="cbot__input" id="cbot-input" type="text" name="pregunta" autocomplete="off" placeholder="Escriu una pregunta..." maxlength="300" />
        <button class="cbot__enviar" type="submit">Enviar</button>
      </form>
    </section>
  `;
  document.body.appendChild(arrel);

  const boto = arrel.querySelector('.cbot__boto');
  const panel = arrel.querySelector('.cbot__panel');
  const tanca = arrel.querySelector('.cbot__tanca');
  const missatges = arrel.querySelector('.cbot__missatges');
  const form = arrel.querySelector('.cbot__form');
  const input = arrel.querySelector('.cbot__input');

  const afegirMissatge = (text, tipus) => {
    const p = document.createElement('p');
    p.className = `cbot__msg cbot__msg--${tipus}`;
    p.textContent = text;
    missatges.appendChild(p);
    missatges.scrollTop = missatges.scrollHeight;
  };

  const obrir = () => {
    arrel.classList.add('es-obert');
    panel.setAttribute('aria-hidden', 'false');
    boto.setAttribute('aria-expanded', 'true');
    if (!missatges.dataset.iniciat) {
      afegirMissatge(RESPOSTES.salutacio, 'bot');
      missatges.dataset.iniciat = '1';
    }
    input.focus();
  };

  const tancar = () => {
    arrel.classList.remove('es-obert');
    panel.setAttribute('aria-hidden', 'true');
    boto.setAttribute('aria-expanded', 'false');
    boto.focus();
  };

  boto.addEventListener('click', () => {
    if (arrel.classList.contains('es-obert')) tancar();
    else obrir();
  });
  tanca.addEventListener('click', tancar);

  arrel.querySelectorAll('.cbot__rapida').forEach((botoRapid) => {
    botoRapid.addEventListener('click', () => {
      const pregunta = botoRapid.getAttribute('data-pregunta') || botoRapid.textContent || '';
      input.value = pregunta;
      form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const pregunta = input.value.trim();
    if (!pregunta) return;
    afegirMissatge(pregunta, 'tu');
    const resposta = triaResposta(pregunta);
    afegirMissatge(resposta, 'bot');
    input.value = '';
    input.focus();
  });

  // Focus trap: mentre el xat és obert, Tab i Shift+Tab es queden dins del panell.
  const focusables = () => Array.from(
    panel.querySelectorAll('button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
  ).filter((el) => el.getClientRects().length > 0);

  document.addEventListener('keydown', (e) => {
    const obert = arrel.classList.contains('es-obert');
    if (e.key === 'Escape' && obert) { tancar(); return; }
    if (e.key !== 'Tab' || !obert) return;

    const els = focusables();
    if (!els.length) return;
    const primer = els[0], ultim = els[els.length - 1];

    if (!panel.contains(document.activeElement)) {
      e.preventDefault();
      (e.shiftKey ? ultim : primer).focus();
      return;
    }
    if (e.shiftKey && document.activeElement === primer) {
      e.preventDefault();
      ultim.focus();
    } else if (!e.shiftKey && document.activeElement === ultim) {
      e.preventDefault();
      primer.focus();
    }
  });
})();
