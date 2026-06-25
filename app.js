/* Fario menu — render from menu-data.js + interactions (bilingual).
   Depends on globals: RESTAURANT, ALLERGENS, CATEGORIES, NAV_GROUPS, I18N, LANGUAGES. */
(function () {
  "use strict";

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const byId = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

  /* ---------- LANGUAGE STATE ---------- */
  const STORE_KEY = "fario-lang";
  const urlLang = new URLSearchParams(location.search).get("lang");
  let lang =
    (urlLang && I18N[urlLang] && urlLang) ||
    localStorage.getItem(STORE_KEY) ||
    "ro"; // Romanian is the default for first-time visitors
  if (!I18N[lang]) lang = "ro";
  const t = () => I18N[lang];
  const pick = (v) => (v && typeof v === "object" ? v[lang] ?? v.ro : v);
  const ALG = Object.fromEntries(ALLERGENS.map((a) => [a.code, a]));

  /* ---------- ORDERED CATEGORY IDS ---------- */
  const orderedIds = NAV_GROUPS.flatMap((g) => g.ids).filter((id) => byId[id]);
  CATEGORIES.forEach((c) => { if (!orderedIds.includes(c.id)) orderedIds.push(c.id); });

  /* ---------- LANGUAGE TOGGLE (build once) ---------- */
  const langWrap = $("#langtoggle");
  LANGUAGES.forEach((l) => {
    const b = el("button", "langtoggle__btn", `<span class="flag">${l.flag}</span><span>${l.label}</span>`);
    b.type = "button";
    b.dataset.lang = l.code;
    b.setAttribute("aria-label", l.name);
    b.addEventListener("click", () => setLang(l.code));
    langWrap.appendChild(b);
  });

  /* ---------- STATIC NAV BUTTONS (build once) ---------- */
  const track = $("#catnav-track");
  orderedIds.forEach((id) => {
    const btn = el("button", "catnav__btn");
    btn.type = "button";
    btn.dataset.target = id;
    btn.addEventListener("click", () => {
      if (dragMoved) return; // ignore click that ended a drag
      document.getElementById(id).scrollIntoView({ behavior: "smooth", block: "start" });
    });
    track.appendChild(btn);
  });
  const buttons = Array.from(track.querySelectorAll(".catnav__btn"));
  const btnById = Object.fromEntries(buttons.map((b) => [b.dataset.target, b]));

  /* ---------- MENU SECTIONS (build once) ---------- */
  const menu = $("#menu");
  orderedIds.forEach((id) => {
    const c = byId[id];
    const sec = el("section", "cat");
    sec.id = id;

    const head = el("div", "cat__head");
    head.appendChild(el("h2", "cat__name js-cat-name"));
    head.appendChild(el("span", "cat__en js-cat-en"));
    sec.appendChild(head);
    sec.appendChild(el("div", "cat__rule"));

    c.items.forEach((it) => {
      const item = el("div", "item");
      const top = el("div", "item__top");
      top.appendChild(el("span", "item__name js-i-name"));
      top.appendChild(el("span", "item__dots"));
      top.appendChild(el("span", "item__price", escapeHtml(it.price)));
      item.appendChild(top);

      item.appendChild(el("p", "item__desc js-i-desc"));

      const codes = it.allergens || [];
      if (codes.length || it.note) {
        const meta = el("div", "item__meta");

        // tap-to-reveal panel: lists this item's allergens by full name
        let panel = null;
        if (codes.length) {
          panel = el("div", "item__alg-names js-alg-names");
          panel.hidden = true;
          panel._codes = codes;
          const toggle = () => {
            const show = panel.hidden;
            panel.hidden = !show;
            meta.querySelectorAll(".alg--btn").forEach((b) =>
              b.setAttribute("aria-expanded", String(show))
            );
          };
          codes.forEach((code) => {
            const b = el("button", "alg alg--btn", code.toUpperCase());
            b.type = "button";
            b.setAttribute("aria-expanded", "false");
            b.title = t().tapAllergen;
            b.addEventListener("click", toggle);
            meta.appendChild(b);
          });
        }

        if (it.note) meta.appendChild(el("span", "item__note js-i-note"));
        item.appendChild(meta);
        if (panel) item.appendChild(panel);
      }
      // stash the data ref for language updates
      item._data = it;
      sec.appendChild(item);
    });
    sec._data = c;
    menu.appendChild(sec);
  });

  /* ---------- ALLERGEN LEGEND (build once) ---------- */
  const legend = $("#legend-list");
  ALLERGENS.forEach((a) => {
    const li = el("li");
    li.appendChild(el("span", "alg", a.code.toUpperCase()));
    const txt = el("span", "js-alg-text");
    txt._data = a;
    li.appendChild(txt);
    legend.appendChild(li);
  });

  /* ---------- FOOTER (rebuilt on language change) ---------- */
  const footerGrid = $("#footer-grid");
  function renderFooter() {
    footerGrid.innerHTML = "";
    footerGrid.appendChild(block(t().hours,
      RESTAURANT.hours.map((h) => `${pick(h.days)}: ${h.time}`).join("<br>")));
    footerGrid.appendChild(block(t().contact,
      `<a href="${RESTAURANT.maps.directions}" target="_blank" rel="noopener">${escapeHtml(RESTAURANT.address)}</a><br>` +
      RESTAURANT.phones.map((p) => `<a href="tel:${p.replace(/\s/g, "")}">${p}</a>`).join(" · ")));
    footerGrid.appendChild(block(t().online,
      `<a href="${RESTAURANT.webUrl}" target="_blank" rel="noopener">${RESTAURANT.web}</a><br>` +
      `<a href="${RESTAURANT.facebook}" target="_blank" rel="noopener">Facebook</a>`));
  }
  function block(title, html) { return el("div", null, `<b>${escapeHtml(title)}</b>${html}`); }

  /* ---------- RATING (stars + review count, no numeric note) ---------- */
  const ICON = {
    pin: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M6.62 10.79a15.5 15.5 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.24 1.02l-2.21 2.2z"/></svg>'
  };
  function renderRating() {
    const el2 = $("#hero-rating");
    const r = RESTAURANT.rating;
    if (!r) { el2.hidden = true; return; }
    const pct = Math.max(0, Math.min(100, (r.value / 5) * 100)).toFixed(1) + "%";
    const count = r.count.toLocaleString(lang === "en" ? "en-US" : "ro-RO");
    el2.href = RESTAURANT.maps.place;
    el2.setAttribute("aria-label", `${t().reviewsAria} — ${count} ${t().reviews}`);
    el2.innerHTML =
      `<span class="stars" aria-hidden="true">` +
      `<span class="stars__bg">★★★★★</span>` +
      `<span class="stars__fill" style="width:${pct}">★★★★★</span></span>` +
      `<span class="hero__reviews">${count} ${escapeHtml(t().reviews)}</span>`;
  }

  /* ---------- ACTION BUTTONS (Directions + Call) ---------- */
  function renderActions() {
    const wrap = $("#hero-actions");
    wrap.innerHTML = "";
    const dir = el("a", "act act--primary",
      `${ICON.pin}<span>${escapeHtml(t().directions)}</span>`);
    dir.href = RESTAURANT.maps.directions;
    dir.target = "_blank"; dir.rel = "noopener";
    const tel = RESTAURANT.reservePhone.replace(/\s/g, "");
    const call = el("a", "act",
      `${ICON.phone}<span>${escapeHtml(t().call)} · ${escapeHtml(RESTAURANT.reservePhone)}</span>`);
    call.href = `tel:${tel}`;
    wrap.appendChild(dir);
    wrap.appendChild(call);
  }

  /* ---------- APPLY LANGUAGE ---------- */
  function applyLang() {
    document.documentElement.lang = lang;

    // hero
    $("#hero-eyebrow").textContent = t().eyebrow;
    $("#hero-tagline").textContent = pick(RESTAURANT.tagline);
    const hoursWrap = $("#hero-hours");
    hoursWrap.innerHTML = "";
    RESTAURANT.hours.forEach((h) =>
      hoursWrap.appendChild(el("div", null, `<b>${escapeHtml(pick(h.days))}</b> · ${h.time}`))
    );
    hoursWrap.appendChild(el("div", null, escapeHtml(pick(RESTAURANT.lastOrder))));
    $("#hero-scroll").textContent = t().viewMenu;
    renderRating();
    renderActions();

    // nav buttons + aria
    $("#catnav").setAttribute("aria-label", t().navAria);
    buttons.forEach((b) => {
      const c = byId[b.dataset.target];
      b.textContent = lang === "en" ? c.nameEn : c.name;
    });

    // category sections
    document.querySelectorAll(".cat").forEach((sec) => {
      const c = sec._data;
      $(".js-cat-name", sec).textContent = lang === "en" ? c.nameEn : c.name;
      $(".js-cat-en", sec).textContent = lang === "en" ? c.name : c.nameEn; // show the "other" language as the subtitle
    });

    // items
    document.querySelectorAll(".item").forEach((item) => {
      const it = item._data;
      $(".js-i-name", item).textContent = lang === "en" ? it.nameEn || it.name : it.name;
      const desc = lang === "en" ? (it.descEn ?? it.desc) : it.desc;
      const descEl = $(".js-i-desc", item);
      descEl.textContent = desc || "";
      descEl.style.display = desc ? "" : "none";
      const noteEl = $(".js-i-note", item);
      if (noteEl) noteEl.textContent = lang === "en" ? it.noteEn || it.note : it.note;
      // tap-to-reveal allergen names panel + chip tooltips
      const panel = $(".js-alg-names", item);
      if (panel) {
        panel.innerHTML = panel._codes
          .map((c) => `<span class="alg-name"><b>${c.toUpperCase()}</b> ${escapeHtml(ALG[c] ? ALG[c][lang] : c)}</span>`)
          .join("");
      }
      item.querySelectorAll(".alg--btn").forEach((b) => (b.title = t().tapAllergen));
    });

    // legend
    const lt = $("#legend .legend__title");
    const li = $("#legend .legend__intro");
    if (lt) lt.textContent = t().allergens;
    if (li) li.textContent = t().allergensIntro;
    document.querySelectorAll(".js-alg-text").forEach((s) => {
      s.textContent = lang === "en" ? s._data.en : s._data.ro;
    });

    // footer + misc
    renderFooter();
    $("#totop").setAttribute("aria-label", t().toTop);

    // toggle active state
    langWrap.querySelectorAll(".langtoggle__btn").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.lang === lang)
    );
  }

  function setLang(next) {
    if (next === lang || !I18N[next]) return;
    lang = next;
    localStorage.setItem(STORE_KEY, lang);
    applyLang();
  }

  applyLang();

  /* ---------- NAV SLIDER: drag-to-scroll + arrow buttons ---------- */
  const prevBtn = $("#nav-prev");
  const nextBtn = $("#nav-next");
  let dragMoved = false;

  // Pointer drag-to-scroll. Only engage "drag mode" once the finger/mouse has
  // actually moved past a threshold — otherwise a plain tap stays a tap and the
  // pill's click fires (engaging on pointerdown would disable the click).
  let down = false, startX = 0, startScroll = 0;
  track.addEventListener("pointerdown", (e) => {
    if (e.button != null && e.button !== 0) return; // left/touch only
    down = true; dragMoved = false;
    startX = e.clientX; startScroll = track.scrollLeft;
  });
  track.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (!dragMoved && Math.abs(dx) > 5) {
      dragMoved = true;
      track.classList.add("is-dragging"); // now suppress pill clicks
    }
    if (dragMoved) track.scrollLeft = startScroll - dx;
  });
  const endDrag = () => {
    if (!down) return;
    down = false;
    track.classList.remove("is-dragging");
    // dragMoved stays set so the trailing click is ignored; it resets on next pointerdown
  };
  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);
  track.addEventListener("pointerleave", endDrag);
  // vertical wheel scrolls the nav horizontally when hovering it
  track.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      track.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  }, { passive: false });

  // Arrow buttons (shown on wider screens / when content overflows)
  const pageStep = () => Math.max(track.clientWidth * 0.8, 160);
  prevBtn.addEventListener("click", () => track.scrollBy({ left: -pageStep(), behavior: "smooth" }));
  nextBtn.addEventListener("click", () => track.scrollBy({ left: pageStep(), behavior: "smooth" }));

  function updateArrows() {
    const overflow = track.scrollWidth - track.clientWidth > 4;
    const max = track.scrollWidth - track.clientWidth;
    prevBtn.hidden = !overflow || track.scrollLeft <= 2;
    nextBtn.hidden = !overflow || track.scrollLeft >= max - 2;
  }
  track.addEventListener("scroll", updateArrows, { passive: true });
  window.addEventListener("resize", updateArrows);
  updateArrows();

  /* ---------- SCROLL SPY (highlight active nav) ---------- */
  let activeId = null;
  const navH = () =>
    parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 54;

  const spy = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) setActive(visible[0].target.id);
    },
    { rootMargin: `-${navH() + 8}px 0px -65% 0px`, threshold: 0 }
  );
  orderedIds.forEach((id) => spy.observe(document.getElementById(id)));

  function setActive(id) {
    if (id === activeId || !btnById[id]) return;
    activeId = id;
    buttons.forEach((b) => b.classList.toggle("is-active", b.dataset.target === id));
    const b = btnById[id];
    const left = b.offsetLeft - track.clientWidth / 2 + b.clientWidth / 2;
    track.scrollTo({ left, behavior: "smooth" });
  }

  /* ---------- TO TOP ---------- */
  const toTop = $("#totop");
  toTop.hidden = false;
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      toTop.classList.toggle("is-visible", window.scrollY > 600);
      ticking = false;
    });
  }, { passive: true });

  /* ---------- util ---------- */
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (m) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])
    );
  }
})();
