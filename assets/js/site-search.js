/*
 * Site-wide search. Opens with Ctrl/Cmd+K, "/" or the button in the navigation bar and
 * filters as you type: pages, books, publications, articles, videos, news, teaching and code.
 * The data (/search-index.json) is fetched once, when the search is first opened.
 */
(() => {
  "use strict";
  const INDEX = document.currentScript.dataset.index;
  const KINDS = {
    page: ["Pages", "fa-file-lines"],
    book: ["Books", "fa-book"],
    paper: ["Publications", "fa-graduation-cap"],
    article: ["Articles", "fa-pen-nib"],
    video: ["Videos", "fa-circle-play"],
    news: ["News", "fa-bullhorn"],
    teaching: ["Teaching", "fa-chalkboard-user"],
    code: ["Code", "fa-code-branch"],
    link: ["Profiles", "fa-link"],
    theme: ["Appearance", "fa-circle-half-stroke"],
  };
  const PREVIEW = 5;
  const PAGE = 60;

  /* ── Matching ── */
  const plain = (s) => String(s || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "").toLowerCase();
  const words = (s) => plain(s).match(/[\p{L}\p{N}\p{M}]+/gu) || [];

  /* True if a and b differ by at most `max` single-letter edits (a swap of neighbours counts as one). */
  const near = (a, b, max) => {
    if (Math.abs(a.length - b.length) > max) return false;
    let before = [], prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      for (let j = 1; j <= b.length; j++) {
        row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1);
      }
      before = prev;
      prev = row;
    }
    return prev[b.length] <= max;
  };

  const rateWord = (q, item) => {
    const at = item.tw.findIndex((w) => w.startsWith(q));
    if (at >= 0) return (item.tw[at] === q ? 12 : 10) - Math.min(at, 4) * 0.5;
    if (item.xw.some((w) => w.startsWith(q))) return 5;
    if (q.length > 2 && item.tp.includes(q)) return 4;
    if (q.length > 3) {
      const max = q.length > 7 ? 2 : 1;
      const close = (w) => near(q, w, max) || (w.length > q.length && near(q, w.slice(0, q.length), 1));
      if (item.tw.some(close)) return 3;
      if (item.xw.some(close)) return 1.5;
    }
    return 0;
  };

  /* Returns 0 for no match; a negative score means some word matched only as a typo. */
  const rate = (query, item) => {
    let score = 0;
    let typo = false;
    for (const q of query) {
      const s = rateWord(q, item);
      if (!s) return 0;
      if (s < 4) typo = true;
      score += s;
    }
    if (query.length > 1 && item.tp.includes(query.join(" "))) score += 6;
    if (item.tp.startsWith(query.join(" "))) score += 5;
    score += (item.k === "page" ? 2 : 0) - Math.min(item.tw.length, 20) * 0.05;
    return typo ? score - 1000 : score;
  };

  /* Typo matches are offered only when nothing matches as typed. */
  const search = (query) => {
    const hits = items.map((item) => [rate(query, item), item]).filter((h) => h[0]);
    const exact = hits.filter((h) => h[0] > 0);
    return (exact.length ? exact : hits).sort((a, b) => b[0] - a[0]).map((h) => h[1]);
  };

  /* ── Data ── */
  let items = null;
  let loading = null;
  const load = () =>
    (loading ||= fetch(INDEX)
      .then((r) => {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
      .then((data) => {
        items = data.map((e) => ({ ...e, tw: words(e.t), tp: words(e.t).join(" "), xw: words(`${e.x || ""} ${e.d || ""}`) }));
      })
      .catch((err) => {
        loading = null;
        throw err;
      }));

  /* ── Interface ── */
  let dialog, input, chips, list;
  let kind = "all";
  let limit = PAGE;
  let active = -1;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  const build = () => {
    dialog = el("dialog", "ss");
    dialog.setAttribute("aria-label", "Search this site");
    dialog.innerHTML = `
      <div class="ss-top">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input class="ss-input" type="search" placeholder="Search books, papers, videos, pages…" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"
          role="combobox" aria-expanded="true" aria-controls="ss-list" aria-autocomplete="list" aria-label="Search this site">
        <button type="button" class="ss-close" aria-label="Close search">Esc</button>
      </div>
      <div class="ss-chips" role="group" aria-label="Show only"></div>
      <div class="ss-list" id="ss-list" role="listbox" aria-label="Results"></div>`;
    document.body.appendChild(dialog);
    input = dialog.querySelector(".ss-input");
    chips = dialog.querySelector(".ss-chips");
    list = dialog.querySelector(".ss-list");

    input.addEventListener("input", () => {
      limit = PAGE;
      render();
    });
    dialog.addEventListener("keydown", (e) => {
      if (e.target !== input) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        mark(active + (e.key === "ArrowDown" ? 1 : -1), true);
      } else if (e.key === "Enter" && !e.isComposing) {
        e.preventDefault();
        const row = rows()[active];
        if (row) row.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey: e.ctrlKey, metaKey: e.metaKey }));
      }
    });
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog || e.target.closest(".ss-close")) return dialog.close();
      const pick = e.target.closest("[data-kind]");
      if (pick) return choose(pick.dataset.kind);
      if (e.target.closest(".ss-next")) {
        limit += PAGE;
        const keep = active;
        render();
        return mark(keep, false);
      }
      const row = e.target.closest(".ss-item");
      if (!row) return;
      if (row.dataset.theme) {
        e.preventDefault();
        setThemeSetting(row.dataset.theme);
        dialog.close();
      } else if (!e.ctrlKey && !e.metaKey && row.target !== "_blank") dialog.close();
    });
    list.addEventListener("pointermove", (e) => {
      const row = e.target.closest(".ss-item");
      if (row) mark(rows().indexOf(row), false);
    });
  };

  const rows = () => [...list.querySelectorAll(".ss-item")];
  const mark = (i, scroll) => {
    const all = rows();
    if (!all.length) {
      active = -1;
      input.removeAttribute("aria-activedescendant");
      return;
    }
    if (all[active]) all[active].setAttribute("aria-selected", "false");
    active = (i + all.length) % all.length;
    all[active].setAttribute("aria-selected", "true");
    input.setAttribute("aria-activedescendant", all[active].id);
    if (scroll) all[active].scrollIntoView({ block: "nearest" });
  };

  const choose = (k) => {
    kind = k;
    limit = PAGE;
    render();
    list.scrollTop = 0;
    input.focus();
  };

  /* Title with the typed words marked; built from text nodes, so titles are never parsed as HTML. */
  const title = (item, query) => {
    const b = el("b");
    item.t.split(/([\p{L}\p{N}\p{M}’']+)/u).forEach((part) => {
      const w = plain(part);
      const q = w && query.filter((s) => w.startsWith(s)).sort((x, y) => y.length - x.length)[0];
      if (q && w.length === part.length) b.append(el("mark", "", part.slice(0, q.length)), part.slice(q.length));
      else b.append(part);
    });
    return b;
  };

  const row = (item, query, id) => {
    const a = el("a", "ss-item");
    a.id = `ss-${id}`;
    a.setAttribute("role", "option");
    a.setAttribute("aria-selected", "false");
    a.tabIndex = -1;
    if (item.k === "theme") a.dataset.theme = item.u;
    else a.href = item.u;
    const external = /^https?:/.test(item.u);
    if (external) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    if (item.i) {
      const img = el("img", "ss-pic");
      img.src = item.i;
      img.alt = "";
      img.loading = "lazy";
      a.append(img);
    } else a.append(el("i", `ss-icon fa-solid ${KINDS[item.k][1]}`));
    const text = el("div", "ss-text");
    text.append(title(item, query));
    if (item.d) text.append(el("span", "", item.d));
    a.append(text);
    if (external) a.append(el("i", "ss-out fa-solid fa-arrow-up-right-from-square"));
    return a;
  };

  const chip = (k, label, count) => {
    const b = el("button", "", `${label} `);
    b.type = "button";
    b.dataset.kind = k;
    b.setAttribute("aria-pressed", String(kind === k));
    b.append(el("small", "", count));
    return b;
  };

  const render = () => {
    if (!items) return;
    const query = words(input.value);
    const hits = query.length
      ? search(query)
      : items;
    const groups = new Map();
    hits.forEach((item) => groups.set(item.k, [...(groups.get(item.k) || []), item]));

    chips.replaceChildren(chip("all", "All", hits.length));
    Object.entries(KINDS).forEach(([k, [label]]) => {
      const n = (groups.get(k) || []).length;
      if (n || kind === k) chips.append(chip(k, label, n));
    });

    list.replaceChildren();
    let id = 0;
    const order = query.length ? [...groups.keys()] : Object.keys(KINDS).filter((k) => groups.has(k));
    order.filter((k) => kind === "all" || k === kind).forEach((k) => {
      const all = groups.get(k);
      const top = kind !== "all" ? limit : query.length ? PREVIEW : { page: 12, book: 3, article: 3 }[k] || 0;
      if (!top) return;
      const box = el("div");
      box.setAttribute("role", "group");
      box.setAttribute("aria-label", KINDS[k][0]);
      box.append(el("div", "ss-head", KINDS[k][0]));
      all.slice(0, top).forEach((item) => box.append(row(item, query, id++)));
      if (all.length > top) {
        const more = el("button", "ss-more", kind === "all" ? `Show all ${all.length} in ${KINDS[k][0]}` : `Show more (${all.length - top} left)`);
        more.type = "button";
        if (kind === "all") more.dataset.kind = k;
        else more.classList.add("ss-next");
        box.append(more);
      }
      list.append(box);
    });
    if (!id) {
      const none = el("p", "ss-none", query.length ? `Nothing found for “${input.value.trim()}”. ` : "Nothing here yet.");
      if (kind !== "all") {
        const all = el("button", "ss-more", "Search everything");
        all.type = "button";
        all.dataset.kind = "all";
        none.append(all);
      }
      list.append(none);
    }
    active = -1;
    if (id) mark(0, false);
    else mark(0);
  };

  /* Global: used by the navigation button; pass a kind such as "video" to start inside it. */
  window.openSearchModal = (start) => {
    if (!dialog) build();
    const menu = document.getElementById("navbarNav");
    if (menu && menu.classList.contains("show") && window.jQuery) window.jQuery(menu).collapse("hide");
    kind = KINDS[start] ? start : "all";
    limit = PAGE;
    input.value = "";
    if (!dialog.open) dialog.showModal();
    input.focus();
    if (!items) list.replaceChildren(el("p", "ss-none", "Loading…"));
    load().then(render, () => list.replaceChildren(el("p", "ss-none", "The search could not be loaded. Check your connection and open it again.")));
  };

  document.addEventListener("keydown", (e) => {
    const typing = e.target.closest && e.target.closest("input, textarea, select, [contenteditable]");
    const k = (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k";
    if (k || (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey)) {
      e.preventDefault();
      if (dialog && dialog.open) dialog.close();
      else window.openSearchModal();
    }
  });
})();
