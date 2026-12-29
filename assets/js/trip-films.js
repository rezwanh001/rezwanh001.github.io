/*
 * Films of a trip on the Exploring page (_includes/trip_films.liquid).
 * Any [data-film] link inside a trip plays on its big screen, and the next film follows by itself.
 * Only one trip plays at a time.
 * Nothing is loaded from the player host until somebody presses play. Without JavaScript the links open YouTube.
 */
(() => {
  "use strict";
  const HOST = "https://www.youtube-nocookie.com";
  const stops = [];

  document.querySelectorAll("[data-films]").forEach((box) => {
    const trip = box.closest("details") || document;
    const films = [...box.querySelectorAll(".film-list a")];
    const screen = box.querySelector(".film-screen");
    const poster = screen.querySelector(".film-poster");
    const glow = box.querySelector(".film-glow");
    const part = box.querySelector('[data-now="part"]'); // not there when the trip has a single film
    let player = null;
    let index = 0;

    const mark = (i) => {
      index = i;
      const film = films[i];
      films.forEach((f) => (f === film ? f.setAttribute("aria-current", "true") : f.removeAttribute("aria-current")));
      if (part) part.textContent = i + 1;
      ["name", "date", "text"].forEach((key) => (box.querySelector(`[data-now="${key}"]`).textContent = film.dataset[key]));
      glow.src = film.querySelector("img").src;
      poster.href = film.href;
      poster.dataset.film = i;
      poster.setAttribute("aria-label", `Play ${part ? `part ${i + 1}` : "the film"}: ${film.dataset.name}`);
    };

    const stop = () => {
      if (!player) return;
      player = null;
      poster.querySelector("img").src = `https://i.ytimg.com/vi_webp/${films[index].dataset.id}/maxresdefault.webp`;
      screen.replaceChildren(poster);
    };
    stops.push(stop);

    const play = (i) => {
      stops.forEach((other) => other === stop || other());
      mark(i);
      player = document.createElement("iframe");
      player.src = `${HOST}/embed/${films[i].dataset.id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
      player.title = films[i].dataset.name;
      player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      player.referrerPolicy = "strict-origin-when-cross-origin";
      player.allowFullscreen = true;
      const current = player;
      // Ask the player to report its state, so the next film can start when this one ends
      player.addEventListener("load", () => {
        if (current.contentWindow) current.contentWindow.postMessage('{"event":"listening","id":1,"channel":"widget"}', HOST);
      });
      screen.replaceChildren(player);
    };

    window.addEventListener("message", (e) => {
      if (e.origin !== HOST || !player || e.source !== player.contentWindow) return;
      let data;
      try {
        data = JSON.parse(e.data);
      } catch (err) {
        return;
      }
      const state = data.event === "onStateChange" ? data.info : data.info && data.info.playerState;
      if (state !== 0) return;
      if (films[index + 1]) play(index + 1);
      else {
        mark(0);
        stop();
      }
    });

    trip.addEventListener("click", (e) => {
      const link = e.target.closest("a[data-film]");
      if (!link || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      play(Number(link.dataset.film));
      if (link === poster) player.focus();
      const seen = screen.getBoundingClientRect();
      if (seen.top < 70 || seen.bottom > innerHeight) {
        const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
        screen.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
      }
    });
    // Folding the trip away also stops the film
    if (trip !== document) trip.addEventListener("toggle", () => trip.open || stop());
  });
})();
