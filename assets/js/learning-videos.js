/*
 * In-page player for [data-video] links. Without JavaScript the links simply open YouTube.
 * Nothing is loaded from the player host until a video is opened. ?v=<id> opens one directly.
 */
(() => {
  "use strict";
  const links = [...document.querySelectorAll("a[data-video]")];
  if (!links.length || !window.HTMLDialogElement) return;

  const dialog = document.createElement("dialog");
  dialog.className = "vp";
  dialog.setAttribute("aria-label", "Video player");
  dialog.innerHTML = `
    <div class="vp-frame"></div>
    <div class="vp-bar">
      <button type="button" data-step="-1" aria-label="Previous video"><i class="fa-solid fa-chevron-left"></i></button>
      <button type="button" data-step="1" aria-label="Next video"><i class="fa-solid fa-chevron-right"></i></button>
      <span class="vp-title"></span>
      <a target="_blank" rel="noopener" aria-label="Open on YouTube"><i class="fa-brands fa-youtube"></i></a>
      <button type="button" data-close autofocus aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
    </div>`;
  document.body.appendChild(dialog);
  const frame = dialog.querySelector(".vp-frame");
  const title = dialog.querySelector(".vp-title");
  const out = dialog.querySelector("a");
  const steps = [...dialog.querySelectorAll("[data-step]")];
  let index = 0;

  const show = (i) => {
    index = i;
    const link = links[i];
    const name = (link.querySelector(".lp-name") || link).textContent.replace(/\s+/g, " ").trim();
    const player = document.createElement("iframe");
    player.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(link.dataset.video)}?autoplay=1&rel=0&playsinline=1`;
    player.title = name;
    player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    player.referrerPolicy = "strict-origin-when-cross-origin";
    player.allowFullscreen = true;
    frame.replaceChildren(player);
    title.textContent = name;
    out.href = link.href;
    steps[0].disabled = i === 0;
    steps[1].disabled = i === links.length - 1;
    if (!dialog.open) dialog.showModal();
    dialog.querySelector("[data-close]").focus(); // not the player, which would swallow Escape and the arrow keys
  };

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-video]");
    if (!link || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    show(links.indexOf(link));
  });
  dialog.addEventListener("click", (e) => {
    const step = e.target.closest("[data-step]");
    if (step) show(index + Number(step.dataset.step));
    else if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
  });
  dialog.addEventListener("keydown", (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (step && links[index + step]) show(index + step);
  });
  dialog.addEventListener("close", () => {
    frame.replaceChildren();
    links[index].scrollIntoView({ block: "center" });
    links[index].focus({ preventScroll: true });
  });

  const wanted = links.findIndex((l) => l.dataset.video === new URLSearchParams(location.search).get("v"));
  if (wanted >= 0) {
    links[wanted].scrollIntoView({ block: "center" });
    show(wanted);
  }
})();
