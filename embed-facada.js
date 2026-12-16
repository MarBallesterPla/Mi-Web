(() => {
  "use strict";

  // Click-to-load: no se crea el iframe (ni se cargan cookies de terceros) hasta que el usuario lo pide.
  const creaIframe = (btn) => {
    const src = btn.dataset.src;
    const tipo = btn.dataset.tipo || "youtube";
    const titol = btn.dataset.titol || "Contingut incrustat";

    if (!src) return;

    const wrap = document.createElement("div");
    wrap.className = "embed-marc embed-marc--" + tipo;

    const iframe = document.createElement("iframe");
    iframe.src = src;
    iframe.title = titol;
    iframe.loading = "lazy";
    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    if (tipo === "spotify") {
      iframe.setAttribute("allow", "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture");
      iframe.style.height = "152px";
    } else {
      iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
    }

    wrap.appendChild(iframe);
    btn.replaceWith(wrap);
  };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".embed-facada");
    if (!btn) return;
    e.preventDefault();
    creaIframe(btn);
  });

  // Accesible con teclado: el botón ya es <button>, Enter/Space funcionan por defecto.
})();
