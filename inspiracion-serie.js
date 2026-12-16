(() => {
  "use strict";
  const KEY = "vl_inspiracion_2521_no_mostrar_v1";
  const guide = document.getElementById("welcomeGuide");
  const guideButton = document.getElementById("guideReopen");
  if (!guideButton) return;

  const style = document.createElement("style");
  style.textContent = `
    .inspo-overlay{position:fixed;inset:0;z-index:1200;display:grid;place-items:center;padding:14px;background:rgba(7,5,15,.88);backdrop-filter:blur(9px)}
    .inspo-overlay[hidden]{display:none}
    .inspo-card{position:relative;width:min(620px,100%);max-height:min(90dvh,820px);overflow:auto;padding:clamp(23px,4vw,36px);border:1px solid rgba(225,197,255,.38);border-radius:26px;background:radial-gradient(circle at 90% 0%,rgba(145,100,190,.22),transparent 38%),linear-gradient(145deg,#281a40,#100a1e);color:#f8efff;box-shadow:0 24px 90px #000b}
    .inspo-close{position:absolute;right:15px;top:12px;border:0;background:transparent;color:#e8d8f5;font-size:27px;cursor:pointer}
    .inspo-kicker{margin:0 0 9px;color:#e6c99d;font-size:10px;letter-spacing:.2em;font-weight:700}
    .inspo-card h2{margin:0 35px 13px 0;font:600 clamp(27px,5.5vw,39px)/1.15 'Playfair Display',Georgia,serif;color:#fff1ff}
    .inspo-intro{color:#dfd1ec;font:400 16px/1.65 'Cormorant Garamond',Georgia,serif}
    .inspo-feature{margin:20px 0 14px;padding:16px 18px;border:1px solid #e4c8ff55;border-radius:17px;background:linear-gradient(120deg,#8b62aa30,#21172f99)}
    .inspo-feature strong{display:block;color:#f2dcae;font-size:12px;letter-spacing:.06em;text-transform:uppercase}
    .inspo-feature span{display:block;margin-top:7px;color:#fff;font:600 21px 'Playfair Display',Georgia,serif}
    .inspo-list-title{margin:18px 0 9px;color:#f1e3ff;font:600 18px 'Playfair Display',Georgia,serif}
    .inspo-moments{display:grid;gap:8px;margin:0;padding:0;list-style:none}
    .inspo-moments li{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 13px;border:1px solid #ffffff1c;border-radius:12px;background:#ffffff08;color:#e4d8ef;font-size:13px}
    .inspo-moments b{color:#f3dcae;font-variant-numeric:tabular-nums;white-space:nowrap}
    .inspo-foot{margin:17px 0 0;color:#bdaaca;font-size:12px;line-height:1.5}
    .inspo-actions{display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;margin-top:23px}
    .inspo-secondary,.inspo-primary{border-radius:999px;padding:11px 16px;font-weight:650;cursor:pointer}
    .inspo-secondary{border:1px solid #e0cbff55;background:transparent;color:#eadbff}
    .inspo-primary{border:0;background:linear-gradient(120deg,#d7baff,#a979e7);color:#211333}
    .inspo-reopen{margin-top:.65rem}
    @media(max-width:560px){.inspo-overlay{padding:8px}.inspo-card{max-height:94dvh;padding:23px 18px;border-radius:20px}.inspo-intro{font-size:15px}.inspo-moments li{font-size:12px}}
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.className = "inspo-overlay";
  overlay.id = "inspiracion2521";
  overlay.hidden = true;
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = `
    <section class="inspo-card" role="dialog" aria-modal="true" aria-labelledby="inspoTitle">
      <button type="button" class="inspo-close" aria-label="Cerrar">×</button>
      <p class="inspo-kicker">UNA NUEVA INSPIRACIÓN · ✦</p>
      <h2 id="inspoTitle">Al final encontré otra inspiración más para seguir con el calendario</h2>
      <p class="inspo-intro">La razón fue la serie que estábamos viendo: <em>Twenty-Five Twenty-One</em>. De ella saqué algunas partes a las que me gustaría que les prestaras atención. La primera es la que más me inspiró; después te dejo los demás momentos.</p>
      <div class="inspo-feature"><strong>La primera parte que quiero que mires</strong><span>Capítulo 15 · 1:01:19</span></div>
      <h3 class="inspo-list-title">Los otros momentos que quiero compartir contigo</h3>
      <ul class="inspo-moments">
        <li><span>Capítulo 15</span><b>1:12:56</b></li>
        <li><span>Capítulo 15</span><b>30:00</b></li>
        <li><span>Capítulo 15</span><b>57:14</b></li>
        <li><span>Capítulo 15</span><b>1:05:13</b></li>
        <li><span>Capítulo 16</span><b>22:50</b></li>
      </ul>
      <p class="inspo-foot">Eso es todo. Espero que lo disfrutes tanto como yo disfruté encontrar esta nueva inspiración para nuestro calendario. ♡</p>
      <div class="inspo-actions">
        <button type="button" class="inspo-secondary inspo-never">No volver a mostrar</button>
        <button type="button" class="inspo-primary inspo-done">Cerrar</button>
      </div>
    </section>`;
  document.body.appendChild(overlay);

  const reopen = document.createElement("button");
  reopen.type = "button";
  reopen.className = guideButton.className + " inspo-reopen";
  reopen.textContent = "✧ Ver inspiración de la serie";
  reopen.setAttribute("aria-haspopup", "dialog");
  guideButton.insertAdjacentElement("afterend", reopen);

  const card = overlay.querySelector(".inspo-card");
  const closeButton = overlay.querySelector(".inspo-close");
  const doneButton = overlay.querySelector(".inspo-done");
  const neverButton = overlay.querySelector(".inspo-never");
  let shownAutomatically = false;

  function open() {
    overlay.hidden = false;
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeButton.focus({ preventScroll: true });
  }
  function close() {
    overlay.hidden = true;
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    reopen.focus({ preventScroll: true });
  }
  function maybeShowAutomatically() {
    if (shownAutomatically) return;
    let disabled = false;
    try { disabled = localStorage.getItem(KEY) === "1"; } catch (_) {}
    if (disabled) return;
    shownAutomatically = true;
    open();
  }

  reopen.addEventListener("click", open);
  closeButton.addEventListener("click", close);
  doneButton.addEventListener("click", close);
  neverButton.addEventListener("click", () => {
    try { localStorage.setItem(KEY, "1"); } catch (_) {}
    close();
  });
  overlay.addEventListener("click", event => { if (event.target === overlay) close(); });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !overlay.hidden) close();
  });

  if (guide && !guide.hidden) {
    const observer = new MutationObserver(() => {
      if (guide.hidden) {
        observer.disconnect();
        window.setTimeout(maybeShowAutomatically, 350);
      }
    });
    observer.observe(guide, { attributes: true, attributeFilter: ["hidden"] });
  } else {
    window.setTimeout(maybeShowAutomatically, 500);
  }
})();