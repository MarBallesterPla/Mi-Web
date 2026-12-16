(() => {

  "use strict";



  // Widget GitHub (API pública, sense clau). Recàrrega automàtica desactivada (0) per evitar el límit de peticions.

  const USUARI = "MarBallesterPla";

  const URL = `https://api.github.com/users/${USUARI}`;

  const REFRESC_MS = 0; // 0 = sense recàrrega automàtica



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



      const repos = Number(data.public_repos || 0);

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





// Formulari de contacte (Web3Forms) amb validació i missatge d'èxit/error.

(() => {

  const form = document.getElementById("formulari-contacte");

  const estat = document.getElementById("form-estat");

  if (!form || !estat) return;



  form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const key = form.querySelector('[name="access_key"]')?.value?.trim();

    if (!key || key === "POSA_ACI_LA_TEUA_CLAU_WEB3FORMS") {

      estat.textContent = "El formulari encara no està activat. Escriu-me a mar_ballester@hotmail.com";

      estat.className = "formulari__estat formulari__estat--error";

      return;

    }

    estat.textContent = "Enviant...";

    estat.className = "formulari__estat";

    const btn = form.querySelector('button[type="submit"]');

    if (btn) btn.disabled = true;

    try {

      const res = await fetch(form.action, { method: "POST", body: new FormData(form) });

      const data = await res.json();

      if (data.success) {

        estat.textContent = "Missatge enviat! Gràcies per escriure'm.";

        estat.className = "formulari__estat formulari__estat--ok";

        form.reset();

      } else {

        throw new Error(data.message || "Error");

      }

    } catch (err) {

      estat.textContent = "No s'ha pogut enviar. Prova amb el correu: mar_ballester@hotmail.com";

      estat.className = "formulari__estat formulari__estat--error";

    } finally {

      if (btn) btn.disabled = false;

    }

  });

})();

