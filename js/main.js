/* Kushal's Kitchen — script del sito */
(function () {
  "use strict";

  var ICONS = {
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
  };

  var ricette = (window.RICETTE || []).slice().sort(function (a, b) {
    return a.data < b.data ? 1 : -1;
  });

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function cardHTML(r) {
    return (
      '<article class="recipe-card reveal">' +
      '<a href="ricetta.html?r=' + encodeURIComponent(r.slug) + '">' +
      '<img src="img/' + r.slug + '-sm.jpg" alt="' + esc(r.alt) + '" loading="lazy" width="720" height="720">' +
      '<div class="meta-top"><span>Kushal\'s Kitchen</span><span class="tag">' + esc(r.categoria) + "</span></div>" +
      '<div class="card-body"><h3>' + esc(r.titolo) + "</h3>" +
      '<div class="card-foot">' + ICONS.clock + "<span>" + esc(r.tempo) + "</span></div></div>" +
      "</a></article>"
    );
  }

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Apri il menu" : "Chiudi il menu");
      nav.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  /* ---------- Striscia foto (home) ---------- */
  var track = document.querySelector(".strip-track");
  if (track) {
    document.querySelectorAll(".strip-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = track.querySelector(".strip-item");
        var step = item ? item.getBoundingClientRect().width + 32 : track.clientWidth / 2;
        track.scrollBy({ left: btn.dataset.dir === "prev" ? -step : step, behavior: "smooth" });
      });
    });
    // parte centrata sulla seconda foto, come nel sito di riferimento
    var second = track.querySelectorAll(".strip-item")[1];
    if (second) track.scrollLeft = second.offsetLeft - (track.clientWidth - second.offsetWidth) / 2;
  }

  /* ---------- Ultime ricette (home) ---------- */
  var latest = document.querySelector("[data-latest-recipes]");
  if (latest) {
    var n = parseInt(latest.getAttribute("data-latest-recipes"), 10) || 6;
    latest.innerHTML = ricette.slice(0, n).map(cardHTML).join("");
  }

  /* ---------- Tutte le ricette con filtri ---------- */
  var all = document.querySelector("[data-all-recipes]");
  if (all) {
    var filters = document.querySelector(".filters");
    var count = document.querySelector(".results-count");
    var categorie = ["Tutte"].concat(
      ricette.map(function (r) { return r.categoria; }).filter(function (c, i, arr) { return arr.indexOf(c) === i; })
    );
    var params = new URLSearchParams(location.search);
    var current = categorie.indexOf(params.get("categoria")) > -1 ? params.get("categoria") : "Tutte";

    function render() {
      var list = current === "Tutte" ? ricette : ricette.filter(function (r) { return r.categoria === current; });
      all.innerHTML = list.map(cardHTML).join("");
      count.textContent = list.length + (list.length === 1 ? " ricetta" : " ricette") +
        (current === "Tutte" ? "" : " in " + current);
      filters.querySelectorAll(".chip").forEach(function (c) {
        c.setAttribute("aria-pressed", String(c.dataset.cat === current));
      });
      observeReveals();
    }

    filters.innerHTML = categorie.map(function (c) {
      return '<button type="button" class="chip" data-cat="' + esc(c) + '" aria-pressed="false">' + esc(c) + "</button>";
    }).join("");
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest(".chip");
      if (!btn) return;
      current = btn.dataset.cat;
      var url = new URL(location.href);
      if (current === "Tutte") url.searchParams.delete("categoria"); else url.searchParams.set("categoria", current);
      history.replaceState(null, "", url);
      render();
    });
    render();
  }

  /* ---------- Pagina singola ricetta ---------- */
  var page = document.querySelector("[data-recipe-page]");
  if (page) {
    var slug = new URLSearchParams(location.search).get("r");
    var r = ricette.filter(function (x) { return x.slug === slug; })[0];

    if (!r) {
      page.innerHTML =
        '<div class="container not-found"><h1>Ricetta non trovata</h1>' +
        '<p>Forse il link è cambiato. Dai un\'occhiata a tutte le ricette.</p>' +
        '<a class="btn" href="ricette.html">Tutte le ricette</a></div>';
    } else {
      document.title = r.titolo + " — Kushal's Kitchen";
      var desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute("content", r.intro);

      var dataIt = new Date(r.data + "T12:00:00").toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
      var altre = ricette.filter(function (x) { return x.slug !== r.slug; }).slice(0, 3);

      page.innerHTML =
        '<div class="container">' +
        '<nav class="breadcrumb" aria-label="Percorso"><ol>' +
        '<li><a href="index.html">Home</a></li>' +
        '<li><a href="ricette.html?categoria=' + encodeURIComponent(r.categoria) + '">' + esc(r.categoria) + "</a></li>" +
        '<li aria-current="page">' + esc(r.titolo) + "</li></ol></nav>" +

        '<header class="recipe-hero">' +
        '<img src="img/' + r.slug + '.jpg" alt="' + esc(r.alt) + '">' +
        "<div>" +
        '<span class="eyebrow">' + esc(r.categoria) + " · " + esc(dataIt) + "</span>" +
        "<h1>" + esc(r.titolo) + "</h1>" +
        '<p class="intro">' + esc(r.intro) + "</p>" +
        '<dl class="recipe-facts">' +
        "<div><dt>Tempo</dt><dd>" + esc(r.tempo) + "</dd></div>" +
        "<div><dt>Porzioni</dt><dd>" + esc(r.porzioni) + "</dd></div>" +
        "<div><dt>Difficoltà</dt><dd>" + esc(r.difficolta) + "</dd></div>" +
        "</dl></div></header>" +

        '<div class="recipe-body">' +
        '<section class="ingredients" aria-labelledby="ing-title">' +
        '<h2 id="ing-title">Ingredienti</h2>' +
        '<p class="visually-hidden">Puoi spuntare gli ingredienti man mano che li prepari.</p><ul>' +
        r.ingredienti.map(function (ing, i) {
          return '<li><label><input type="checkbox" id="ing-' + i + '"><span>' + esc(ing) + "</span></label></li>";
        }).join("") +
        "</ul></section>" +

        '<section aria-labelledby="proc-title">' +
        '<h2 id="proc-title">Procedimento</h2><ol class="steps">' +
        r.procedimento.map(function (p) { return "<li><p>" + esc(p) + "</p></li>"; }).join("") +
        "</ol>" +
        '<aside class="tip"><strong>Il consiglio di Kushal</strong>' + esc(r.consiglio) + "</aside>" +
        "</section></div></div>" +

        '<section class="section" style="background:var(--blush);border-top:1px solid var(--pink)" aria-labelledby="altre-title">' +
        '<div class="container"><div class="section-head"><h2 id="altre-title">Altre ricette</h2></div>' +
        '<div class="recipe-grid">' + altre.map(cardHTML).join("") + "</div></div></section>";
    }
  }

  /* ---------- Anno nel footer ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Comparsa allo scorrimento ---------- */
  var io = "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px" })
    : null;

  function observeReveals() {
    document.querySelectorAll(".reveal:not(.is-visible)").forEach(function (el, i) {
      if (io) { el.style.transitionDelay = (i % 6) * 40 + "ms"; io.observe(el); }
      else el.classList.add("is-visible");
    });
  }
  observeReveals();
})();

/* ---------- Musica di sottofondo ----------
   Note per i telefoni:
   - iPhone e Android bloccano l'audio finché la persona non tocca la pagina:
     la musica parte al primo tocco/click se era accesa nella pagina precedente.
   - Su iPhone "beforeunload" non scatta: la posizione si salva con "pagehide".
   - Su iPhone il volume via codice è ignorato: decide il tasto volume del telefono.
   - Il file si scarica solo quando serve (preload="none"), per non consumare dati. */
(function () {
  "use strict";
  var KEY_ON = "siteMusicPlaying", KEY_T = "siteMusicTime";

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var audio = document.createElement("audio");
  audio.src = "audio/soundtrack.mp3";
  audio.loop = true;
  audio.preload = "none";
  audio.setAttribute("playsinline", "");
  try { audio.volume = 0.3; } catch (e) {}
  document.body.appendChild(audio);

  var ICON_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
  var ICON_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "music-btn";
  btn.setAttribute("aria-label", "Musica di sottofondo");
  document.body.appendChild(btn);

  function updateUI() {
    var playing = !audio.paused;
    btn.innerHTML = playing ? ICON_ON : ICON_OFF;
    btn.setAttribute("aria-pressed", String(playing));
    btn.classList.toggle("playing", playing);
  }
  audio.addEventListener("play", updateUI);
  audio.addEventListener("pause", updateUI);
  updateUI();

  // riprende dal punto salvato, ma solo quando i metadati sono pronti
  // (impostare currentTime prima va in errore su alcuni iPhone)
  var savedTime = parseFloat(get(KEY_T)) || 0;
  audio.addEventListener("loadedmetadata", function () {
    if (savedTime > 0 && savedTime < audio.duration) {
      try { audio.currentTime = savedTime; } catch (e) {}
    }
  }, { once: true });

  function start() {
    var p = audio.play();
    if (p && p.catch) p.catch(function () { updateUI(); });
    return p;
  }

  // se l'utente aveva acceso la musica, ripartiamo al primo gesto sulla pagina
  var GESTI = ["click", "touchend", "keydown"];
  function onFirstGesture(e) {
    if (e.target && e.target.closest && e.target.closest(".music-btn")) return;
    GESTI.forEach(function (t) { document.removeEventListener(t, onFirstGesture, true); });
    if (audio.paused) start();
  }
  if (get(KEY_ON) === "true") {
    var p = start(); // su PC spesso parte subito
    if (p && p.catch) p.catch(function () {
      GESTI.forEach(function (t) { document.addEventListener(t, onFirstGesture, true); });
    });
  }

  btn.addEventListener("click", function () {
    GESTI.forEach(function (t) { document.removeEventListener(t, onFirstGesture, true); });
    if (audio.paused) { set(KEY_ON, "true"); start(); }
    else { set(KEY_ON, "false"); audio.pause(); }
  });

  function saveTime() { if (!isNaN(audio.currentTime) && audio.currentTime > 0) set(KEY_T, String(audio.currentTime)); }
  window.addEventListener("pagehide", saveTime);
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") saveTime(); });
})();
