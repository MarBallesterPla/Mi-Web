/* ═══════════════════════════════════════════════════════════════
   Carrusel de fitxes apilades. Genèric: qualsevol element amb
   data-carrusel funciona. Clic a la fitxa o botons ‹ › per avançar.
   ═══════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  document.querySelectorAll('[data-carrusel]').forEach((c) => {
    const fulls = Array.from(c.querySelectorAll('.carrusel__fulla'));
    if (!fulls.length) return;

    const indicadors = Array.from(c.querySelectorAll('.carrusel__indicadors i'));
    const comptador = c.querySelector('.carrusel__comptador');
    const pila = c.querySelector('.carrusel__pila');
    let actiu = 0;

    const mostrar = (n) => {
      actiu = (n + fulls.length) % fulls.length;
      fulls.forEach((f, i) => {
        f.classList.toggle('is-activa', i === actiu);
        f.setAttribute('aria-hidden', i === actiu ? 'false' : 'true');
      });
      indicadors.forEach((d, i) => d.classList.toggle('is-activa', i === actiu));
      if (comptador) comptador.textContent = `${actiu + 1} / ${fulls.length}`;
    };

    const seguent = () => mostrar(actiu + 1);
    const anterior = () => mostrar(actiu - 1);

    c.querySelector('[data-carrusel-next]')?.addEventListener('click', seguent);
    c.querySelector('[data-carrusel-prev]')?.addEventListener('click', anterior);

    fulls.forEach((f) => f.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      seguent();
    }));

    pila?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); seguent(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); anterior(); }
    });

    mostrar(0);
  });
})();
