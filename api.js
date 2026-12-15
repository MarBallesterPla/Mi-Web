(() => {
  "use strict";

  // Widget GitHub (API pública, sin clave). Recarga automática desactivada (0) para evitar rate limit.
  const USUARI = "MarBallesterPla";
  const URL = `https://api.github.com/users/${USUARI}`;
  const REFRESC_MS = 0; // 0 = sin recarga automática

  const el = document.getElementById("github-widget");
  if (!el) return;

  const render = (html) => { el.innerHTML = html; };

  const carrega = async () => {
    render(`<p class="gw-estat">Carregant dades de GitHub…</p>`);
    try {
      const res = await fetch(URL, {
        headers: { "Accept": "application/vnd.github+json" }
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();

      const repos = Number(data.public_repos ?? 0);
      const followers = Number(data.followers ?? 0);

      render(`
        <div class="gw-dades">
          <p class="gw-num"><strong>${repos}</strong> <span>repos públics</span></p>
          <p class="gw-num"><strong>${followers}</strong> <span>seguidors</span></p>
        </div>
        <p class="gw-link"><a href="https://github.com/${USUARI}" target="_blank" rel="noopener noreferrer">github.com/${USUARI} <span aria-hidden="true">↗</span></a></p>
      `);
    } catch (err) {
      render(`
        <p class="gw-estat gw-estat--error">No s'han pogut carregar les dades ara mateix.</p>
        <p class="gw-link"><a href="https://github.com/${USUARI}" target="_blank" rel="noopener noreferrer">Vore perfil en GitHub <span aria-hidden="true">↗</span></a></p>
      `);
    }
  };

  carrega();
  if (REFRESC_MS > 0) setInterval(carrega, REFRESC_MS);
})();
