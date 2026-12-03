 (function () {
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var uid = 0;

  // ---------- Fictional movie catalogue (edit freely) ----------
  var MOVIES = [
    { id: 1, title: "Orbit Zero", year: 2025, g: ["Sci-Fi", "Thriller"], rating: 8.4, runtime: 128, c: ["#2a1a6e", "#ff5fa2"], feat: true,
      syn: "When a lone station engineer hears a message from a ship that vanished ten years ago, she has 48 hours to decide who to trust and how far to fly.",
      dir: "Selene Marquand", cast: ["Mara Velloso", "Idris Kwarteng", "Tomas Brandt"] },
    { id: 2, title: "Midnight Run 9", year: 2024, g: ["Action"], rating: 7.6, runtime: 112, c: ["#7a1020", "#ff8a1f"],
      syn: "A retired courier takes one last delivery across the city. By midnight, everyone wants what is in the bag.",
      dir: "Dario Okafor", cast: ["Jonas Falk", "Priya Anand-Reyes", "Luca Marchetti"] },
    { id: 3, title: "Letters to August", year: 2023, g: ["Romance"], rating: 8.1, runtime: 117, c: ["#c2185b", "#ffb199"],
      syn: "A shy archivist finds a box of unsent love letters and sets out to deliver them, one by one, to the people they were written for.",
      dir: "Inge Valdez", cast: ["Nora Whitlock", "Kofi Mensah-Lund", "Elise Tran"] },
    { id: 4, title: "The Hollow Pines", year: 2024, g: ["Horror"], rating: 7.2, runtime: 101, c: ["#12203a", "#4b3a8f"],
      syn: "Four friends rent a cabin at the edge of a forest where the trees are always a little closer in the morning.",
      dir: "Rurik Seabrook", cast: ["Ines Calloway", "Marek Doyle", "Tavi Brightwater"] },
    { id: 5, title: "Party of Five Hundred", year: 2022, g: ["Comedy"], rating: 6.9, runtime: 96, c: ["#ff9a1f", "#ff4f9a"],
      syn: "One group chat, one typo, and five hundred guests arrive for a birthday party that nobody planned.",
      dir: "Benedikt Osei", cast: ["Hana Lindqvist", "Rafael Duarte-Boyd", "Gwen Abara"] },
    { id: 6, title: "Bubbles & Beyond", year: 2025, g: ["Animation", "Comedy"], rating: 8.0, runtime: 94, c: ["#12b5a6", "#3b82f6"], feat: true,
      syn: "A curious little blob floats out of the bath and into a world of giant sponges, rubber ducks and one very dramatic drain.",
      dir: "Mireille Sato-Brandt", cast: ["Voices of Tilda Rowe", "Anselm Njoku", "Pia Karlsen"] },
    { id: 7, title: "Crown of Embers", year: 2023, g: ["Fantasy", "Action"], rating: 8.6, runtime: 142, c: ["#3a1c71", "#d76d77"], feat: true,
      syn: "A stable girl inherits a crown that burns everyone but her. Now three kingdoms march on her castle at dawn.",
      dir: "Aurelio Thackeray", cast: ["Zainab Ferreira", "Oskar Lindgren-Hale", "Mei-Ling Archer"] },
    { id: 8, title: "Neon Alibi", year: 2024, g: ["Thriller"], rating: 7.8, runtime: 119, c: ["#0b1d3a", "#ff3d81"],
      syn: "A night-shift detective has a perfect alibi for a crime she cannot remember. The city lights are no help at all.",
      dir: "Yara Castellanos", cast: ["Dalia Winterbourne", "Emeka Solberg", "Cato Ibarra"] },
    { id: 9, title: "Cosmic Cadets", year: 2021, g: ["Animation", "Sci-Fi"], rating: 7.5, runtime: 98, c: ["#1d4ed8", "#a855f7"],
      syn: "Five clumsy trainees accidentally launch the academy’s only starship. Saving the galaxy was never in the syllabus.",
      dir: "Pello Anderssen", cast: ["Voices of Jory Kamara", "Sunniva Obi", "Bartek Ellison"] },
    { id: 10, title: "Heartbeat Avenue", year: 2022, g: ["Romance", "Comedy"], rating: 7.4, runtime: 104, c: ["#e11d74", "#fbbf24"],
      syn: "Two rival food-truck owners share one street corner, one broken fridge and a very slow-burning feud.",
      dir: "Odalys Brennan", cast: ["Camilo Reyes-Ward", "Aiko Lindholm", "Dominic Achebe"] },
    { id: 11, title: "Iron Dawn", year: 2023, g: ["Action", "Sci-Fi"], rating: 7.7, runtime: 126, c: ["#1f2937", "#f97316"],
      syn: "In a flooded future city, a salvage crew finds a sleeping machine that is not as sleepy as it looks.",
      dir: "Kasimir Oyelaran", cast: ["Rhea Montague", "Tobias Nakamura-Cole", "Ife Lundgren"] },
    { id: 12, title: "The Lantern Keeper", year: 2022, g: ["Fantasy"], rating: 7.9, runtime: 123, c: ["#0f766e", "#fbbf24"],
      syn: "Every night an old keeper lights the lanterns that hold back the dark. This winter, one of them goes out.",
      dir: "Bronwyn Adeyemi", cast: ["Alder Quinnell", "Soraya Whitfield", "Joaquim Strand"] }
  ];
  var GENRES = ["Action", "Sci-Fi", "Romance", "Horror", "Comedy", "Animation", "Fantasy", "Thriller"];
  var GCOL = { "Action": ["#7a1020", "#ff8a1f"], "Sci-Fi": ["#2a1a6e", "#ff5fa2"], "Romance": ["#c2185b", "#ffb199"], "Horror": ["#12203a", "#4b3a8f"],
               "Comedy": ["#ff9a1f", "#ff4f9a"], "Animation": ["#12b5a6", "#3b82f6"], "Fantasy": ["#3a1c71", "#d76d77"], "Thriller": ["#0b1d3a", "#ff3d81"] };

  // ---------- Artwork: motifs drawn in a 300 x 300 box ----------
  function star(cx, cy, r1, r2, n) {
    var p = [];
    for (var i = 0; i < n * 2; i++) { var r = i % 2 ? r2 : r1, a = Math.PI * i / n - Math.PI / 2; p.push((cx + r * Math.cos(a)).toFixed(1) + "," + (cy + r * Math.sin(a)).toFixed(1)); }
    return p.join(" ");
  }
  var HEART = "M0 -18C-36 -58 -88 -8 0 62C88 -8 36 -58 0 -18z";
  var MOTIF = {
    "Sci-Fi": function () {
      return '<g fill="#fff" opacity=".9"><circle cx="40" cy="50" r="3"/><circle cx="250" cy="40" r="2.5"/><circle cx="272" cy="176" r="3"/><circle cx="30" cy="214" r="2.5"/><circle cx="92" cy="22" r="2"/><circle cx="216" cy="266" r="3"/></g>' +
        '<circle cx="150" cy="150" r="74" fill="#ffd9a0"/><path d="M82 128c40 12 96 10 136-8M78 162c46 12 102 10 144-6" stroke="#ff9f5a" stroke-width="10" fill="none" opacity=".55"/>' +
        '<ellipse cx="150" cy="156" rx="132" ry="28" fill="none" stroke="#fff" stroke-width="9" opacity=".9" transform="rotate(-18 150 156)"/><circle cx="244" cy="72" r="18" fill="#fff" opacity=".9"/>';
    },
    "Action": function () {
      return '<polygon points="' + star(150, 150, 138, 72, 12) + '" fill="#ffd23d"/><polygon points="' + star(150, 150, 100, 54, 12) + '" fill="#ff7a1a"/><path d="M168 66L108 168h40l-16 66 64-104h-42z" fill="#fff"/>';
    },
    "Romance": function () {
      return '<g transform="translate(112 150) rotate(-12)"><path d="' + HEART + '" fill="#ff3d7f"/></g><g transform="translate(196 172) rotate(14) scale(.78)"><path d="' + HEART + '" fill="#ffd1e1"/></g>' +
        '<polygon points="' + star(60, 60, 14, 5, 4) + '" fill="#fff"/><polygon points="' + star(250, 70, 10, 4, 4) + '" fill="#fff"/><polygon points="' + star(236, 252, 12, 4, 4) + '" fill="#fff"/>';
    },
    "Horror": function () {
      return '<circle cx="150" cy="120" r="90" fill="#f4f1de"/><g fill="#ded9c0"><circle cx="118" cy="92" r="16"/><circle cx="176" cy="140" r="12"/><circle cx="130" cy="150" r="8"/></g>' +
        '<g fill="#0b0b1e"><path d="M60 64q12-16 24 0q12-16 24 0l-12 8h-24z"/><path d="M200 40q10-14 20 0q10-14 20 0l-10 6h-20z"/><rect x="0" y="262" width="300" height="38"/></g>' +
        '<g stroke="#0b0b1e" stroke-width="10" stroke-linecap="round" fill="none"><path d="M62 270V190M62 215l-34-32M62 200l38-38"/><path d="M242 270V180M242 210l36-38M242 196l-38-36"/></g>';
    },
    "Comedy": function () {
      return '<polygon points="150,22 108,98 192,98" fill="#ff4f9a"/><circle cx="150" cy="22" r="9" fill="#fff"/><circle cx="150" cy="172" r="92" fill="#ffd23d"/><circle cx="116" cy="150" r="12" fill="#2b1a00"/><circle cx="184" cy="150" r="12" fill="#2b1a00"/><path d="M98 192q52 64 104 0z" fill="#2b1a00"/><path d="M122 220q28 18 56 0" fill="#ff6b8b"/>' +
        '<rect x="36" y="72" width="16" height="7" fill="#19d3ff" transform="rotate(30 36 72)"/><rect x="246" y="96" width="16" height="7" fill="#fff" transform="rotate(-25 246 96)"/><rect x="250" y="214" width="16" height="7" fill="#ff4f9a" transform="rotate(40 250 214)"/><rect x="32" y="224" width="16" height="7" fill="#fff" transform="rotate(-35 32 224)"/>';
    },
    "Animation": function () {
      return '<polygon points="' + star(48, 56, 12, 5, 5) + '" fill="#fff"/><polygon points="' + star(256, 84, 10, 4, 5) + '" fill="#fff"/><polygon points="' + star(240, 250, 12, 5, 5) + '" fill="#fff"/>' +
        '<path d="M150 70v-34" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="30" r="12" fill="#ffd23d"/>' +
        '<ellipse cx="150" cy="172" rx="84" ry="92" fill="#7cf2c9"/><ellipse cx="150" cy="198" rx="52" ry="52" fill="#c9fbe9"/>' +
        '<circle cx="118" cy="146" r="25" fill="#fff"/><circle cx="182" cy="146" r="25" fill="#fff"/><circle cx="124" cy="150" r="12" fill="#1b1740"/><circle cx="176" cy="150" r="12" fill="#1b1740"/>' +
        '<path d="M126 192q24 26 48 0" stroke="#1b1740" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="62" cy="186" rx="20" ry="30" fill="#7cf2c9" transform="rotate(24 62 186)"/><ellipse cx="238" cy="186" rx="20" ry="30" fill="#7cf2c9" transform="rotate(-24 238 186)"/>';
    },
    "Fantasy": function () {
      return '<circle cx="224" cy="62" r="28" fill="#fff6c8"/><g fill="#fff" opacity=".9"><circle cx="50" cy="50" r="3"/><circle cx="120" cy="30" r="2.5"/><circle cx="270" cy="130" r="3"/><circle cx="30" cy="150" r="2.5"/></g>' +
        '<g fill="#150c3a" opacity=".92"><rect x="94" y="150" width="112" height="140"/><rect x="58" y="116" width="44" height="174"/><rect x="198" y="116" width="44" height="174"/><rect x="132" y="96" width="36" height="60"/></g>' +
        '<g fill="#ff4f6d"><polygon points="52,116 80,60 108,116"/><polygon points="192,116 220,60 248,116"/><polygon points="126,96 150,40 174,96"/></g>' +
        '<g fill="#ffd23d"><rect x="72" y="150" width="14" height="22" rx="7"/><rect x="214" y="150" width="14" height="22" rx="7"/><rect x="143" y="112" width="14" height="22" rx="7"/></g><path d="M130 290v-50a20 20 0 0 1 40 0v50z" fill="#ffd23d" opacity=".9"/>';
    },
    "Thriller": function () {
      var b = [[10, 150, 44], [56, 100, 50], [110, 170, 40], [152, 70, 52], [206, 130, 44], [252, 160, 40]], s = "";
      b.forEach(function (x) {
        s += '<rect x="' + x[0] + '" y="' + x[1] + '" width="' + x[2] + '" height="' + (300 - x[1]) + '" fill="#07101f" opacity=".92"/>';
        for (var wy = x[1] + 14; wy < 280; wy += 28) for (var wx = x[0] + 8; wx < x[0] + x[2] - 8; wx += 16) if ((wx + wy) % 3) s += '<rect x="' + wx + '" y="' + wy + '" width="7" height="10" fill="#ffd23d" opacity=".85"/>';
      });
      return '<polygon points="150,10 70,300 230,300" fill="#fff" opacity=".12"/><circle cx="236" cy="62" r="32" fill="#fff" opacity=".92"/><circle cx="224" cy="54" r="30" fill="#0b1d3a" opacity=".0"/>' + s +
        '<circle cx="104" cy="70" r="30" fill="none" stroke="#fff" stroke-width="8"/><path d="M126 92l32 32" stroke="#fff" stroke-width="10" stroke-linecap="round"/>';
    }
  };

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }
  function splitTitle(t) {
    var w = t.split(" "), lines = [], cur = "";
    w.forEach(function (x) { if ((cur + " " + x).trim().length > 13 && cur) { lines.push(cur); cur = x; } else cur = (cur + " " + x).trim(); });
    if (cur) lines.push(cur);
    return lines.slice(0, 3);
  }
  function grad(id, c) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient>';
  }
  function poster(m) {
    var id = "p" + (++uid), lines = splitTitle(m.title), y0 = 392 - (lines.length - 1) * 18, t = "";
    lines.forEach(function (ln, i) { t += '<text x="150" y="' + (y0 + i * 36) + '" text-anchor="middle" font-family="system-ui,Segoe UI,Arial,sans-serif" font-weight="900" font-size="31" fill="#fff">' + esc(ln) + "</text>"; });
    return '<svg viewBox="0 0 300 450" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Poster for ' + esc(m.title) + '"><defs>' + grad(id, m.c) +
      '<linearGradient id="' + id + 's" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".88"/></linearGradient></defs>' +
      '<rect width="300" height="450" fill="url(#' + id + ')"/><g transform="translate(0 40)">' + MOTIF[m.g[0]]() + '</g><rect width="300" height="450" fill="url(#' + id + 's)"/>' + t +
      '<text x="150" y="432" text-anchor="middle" font-family="system-ui,Segoe UI,Arial,sans-serif" font-weight="700" font-size="13" fill="#fff" opacity=".8">' + m.year + " · " + esc(m.g.join(" / ")) + "</text></svg>";
  }
  function wide(colors, genre, label) {
    var id = "w" + (++uid);
    return '<svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(label) + '"><defs>' + grad(id, colors) + "</defs>" +
      '<rect width="1200" height="520" fill="url(#' + id + ')"/><circle cx="880" cy="260" r="300" fill="#fff" opacity=".07"/><g transform="translate(700 -10) scale(1.75)">' + MOTIF[genre]() + "</g></svg>";
  }
  function tileArt(g) {
    var id = "t" + (++uid);
    return '<svg viewBox="0 0 300 225" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + g + ' movies"><defs>' + grad(id, GCOL[g]) + '</defs><rect width="300" height="225" fill="url(#' + id + ')"/><g transform="translate(0 -38)">' + MOTIF[g]() + "</g></svg>";
  }

  // ---------- State ----------
  var genre = "All", query = "", sort = "pop", list = [], current = null, slideIdx = 0, timer = null, trailerTimer = null;
  try { list = JSON.parse(localStorage.getItem("cm-list") || "[]"); } catch (e) { list = []; }
  function saveList() { try { localStorage.setItem("cm-list", JSON.stringify(list)); } catch (e) {} }
  function byId(id) { return MOVIES.filter(function (m) { return m.id === +id; })[0]; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function toast(t) { var n = $("toast"); n.textContent = t; n.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(function () { n.classList.remove("show"); }, 1800); }
  function hours(min) { return Math.floor(min / 60) + "h " + (min % 60) + "m"; }

  // ---------- Hero carousel ----------
  var feats = MOVIES.filter(function (m) { return m.feat; });
  function buildHero() {
    var box = $("slides"), dots = $("dots");
    feats.forEach(function (m, i) {
      var s = el("div", "slide" + (i === 0 ? " on" : ""));
      s.setAttribute("role", "group"); s.setAttribute("aria-roledescription", "slide"); s.setAttribute("aria-label", (i + 1) + " of " + feats.length);
      s.innerHTML = '<div class="bg">' + wide(m.c, m.g[0], "Artwork for " + m.title) + '</div><div class="slide-in"><span class="kicker">Featured</span><h1>' + esc(m.title) +
        '</h1><p class="meta"><b>★ ' + m.rating.toFixed(1) + "</b> · " + m.year + " · " + hours(m.runtime) + " · " + esc(m.g.join(", ")) + '</p><p class="syn">' + esc(m.syn) + '</p><div class="row"></div></div>';
      var det = el("button", "btn", "▶ Watch trailer"), add = el("button", "btn ghost", ""); det.type = add.type = "button";
      det.onclick = function () { openDetails(m.id, true); };
      add.dataset.id = m.id; add.className = "btn ghost addbtn"; add.onclick = function () { toggleList(m.id); };
      s.querySelector(".row").appendChild(det); s.querySelector(".row").appendChild(add);
      box.appendChild(s);
      var d = el("button", ""); d.type = "button"; d.setAttribute("aria-label", "Show " + m.title); d.onclick = function () { goSlide(i, true); };
      dots.appendChild(d);
    });
    goSlide(0);
  }
  function goSlide(i, user) {
    slideIdx = (i + feats.length) % feats.length;
    Array.prototype.forEach.call($("slides").children, function (s, k) { s.classList.toggle("on", k === slideIdx); s.setAttribute("aria-hidden", k !== slideIdx); });
    Array.prototype.forEach.call($("dots").children, function (d, k) { if (k === slideIdx) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
    if (user) restart();
  }
  function restart() { clearInterval(timer); if (!reduce) timer = setInterval(function () { goSlide(slideIdx + 1); }, 7000); }
  $("prev").onclick = function () { goSlide(slideIdx - 1, true); };
  $("next").onclick = function () { goSlide(slideIdx + 1, true); };
  var heroEl = document.querySelector(".hero");
  heroEl.addEventListener("mouseenter", function () { clearInterval(timer); });
  heroEl.addEventListener("mouseleave", restart);
  heroEl.addEventListener("focusin", function () { clearInterval(timer); });

  // ---------- Genre tiles, chips ----------
  function buildTiles() {
    GENRES.forEach(function (g) {
      var b = el("button", "tile", '<div class="a">' + tileArt(g) + "</div><span>" + g + "</span>"); b.type = "button";
      b.onclick = function () { genre = g; renderChips(); renderGrid(); $("browse").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); };
      $("tiles").appendChild(b);
    });
  }
  function renderChips() {
    var box = $("chips"); box.innerHTML = "";
    ["All"].concat(GENRES).forEach(function (g) {
      var b = el("button", "", g); b.type = "button"; b.setAttribute("aria-pressed", g === genre);
      b.onclick = function () { genre = g; renderChips(); renderGrid(); };
      box.appendChild(b);
    });
  }

  // ---------- Grids ----------
  function card(m) {
    var b = el("button", "mv", '<div class="p">' + poster(m) + '</div><span class="rt">★ ' + m.rating.toFixed(1) + '</span><div class="t">' + esc(m.title) + '</div><div class="s">' + m.year + " · " + esc(m.g[0]) + "</div>");
    b.type = "button"; b.setAttribute("aria-label", m.title + ", " + m.year + ", rated " + m.rating.toFixed(1));
    b.onclick = function () { openDetails(m.id); };
    return b;
  }
  function renderGrid() {
    var q = query.toLowerCase();
    var res = MOVIES.filter(function (m) {
      var hay = (m.title + " " + m.dir + " " + m.cast.join(" ")).toLowerCase();
      return (genre === "All" || m.g.indexOf(genre) > -1) && hay.indexOf(q) > -1;
    });
    if (sort === "rating") res.sort(function (a, b) { return b.rating - a.rating; });
    if (sort === "new") res.sort(function (a, b) { return b.year - a.year; });
    if (sort === "az") res.sort(function (a, b) { return a.title.localeCompare(b.title); });
    var g = $("grid"); g.innerHTML = "";
    res.forEach(function (m) { g.appendChild(card(m)); });
    $("none").hidden = res.length > 0;
    $("resultCount").textContent = res.length + (res.length === 1 ? " movie" : " movies") + (genre !== "All" ? " in " + genre : "");
  }
  function renderList() {
    var g = $("listGrid"); g.innerHTML = "";
    list.map(byId).filter(Boolean).forEach(function (m) { g.appendChild(card(m)); });
    $("listEmpty").hidden = list.length > 0;
    $("listCount").textContent = list.length;
    Array.prototype.forEach.call(document.querySelectorAll(".addbtn"), function (b) { b.textContent = list.indexOf(+b.dataset.id) > -1 ? "✓ In my list" : "+ My list"; });
    if (current) $("dList").textContent = list.indexOf(current) > -1 ? "✓ In my list" : "+ My list";
  }
  function toggleList(id) {
    var i = list.indexOf(+id), m = byId(id);
    if (i > -1) { list.splice(i, 1); toast("Removed " + m.title + " from your list"); } else { list.push(+id); toast("Added " + m.title + " to your list"); }
    saveList(); renderList();
  }

  // ---------- Details dialog ----------
  var dlg = $("dlg");
  function resetTrailer() { clearTimeout(trailerTimer); $("trailer").classList.remove("playing"); $("tLabel").textContent = "Demo trailer"; $("play").textContent = "▶"; var p = $("tProg"); p.style.animation = "none"; void p.offsetWidth; p.style.animation = ""; }
  function openDetails(id, autoplay) {
    var m = byId(id); current = m.id;
    $("dTitle").textContent = m.title;
    $("dMeta").innerHTML = "<b>★ " + m.rating.toFixed(1) + "</b> · " + m.year + " · " + hours(m.runtime);
    $("dTags").innerHTML = m.g.map(function (g) { return "<span>" + g + "</span>"; }).join("");
    $("dSyn").textContent = m.syn; $("dDir").textContent = m.dir; $("dCast").textContent = m.cast.join(", ");
    $("dPoster").innerHTML = poster(m); $("tArt").innerHTML = wide(m.c, m.g[0], "Backdrop for " + m.title);
    resetTrailer(); renderList();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    if (autoplay) playTrailer();
  }
  function closeDetails() { resetTrailer(); if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); current = null; }
  function playTrailer() {
    var t = $("trailer");
    if (t.classList.contains("playing")) { resetTrailer(); return; }
    t.classList.add("playing"); $("tLabel").textContent = "Now playing (demo, no video)"; $("play").textContent = "❚❚";
    trailerTimer = setTimeout(function () { resetTrailer(); $("tLabel").textContent = "Demo ended"; }, reduce ? 300 : 8000);
  }
  $("play").onclick = playTrailer;
  $("dClose").onclick = $("dDone").onclick = closeDetails;
  $("dList").onclick = function () { if (current) toggleList(current); };
  dlg.addEventListener("click", function (e) { if (e.target === dlg) closeDetails(); });
  dlg.addEventListener("close", function () { resetTrailer(); current = null; });

  // ---------- Controls & setup ----------
  $("q").addEventListener("input", function (e) { query = e.target.value.trim(); renderGrid(); });
  $("sort").addEventListener("change", function (e) { sort = e.target.value; renderGrid(); });
  window.addEventListener("scroll", function () { $("nav").classList.toggle("solid", window.scrollY > 40); }, { passive: true });

  $("soonArt").innerHTML = wide(["#3a1c71", "#ff4f6d"], "Fantasy", "Cinematic castle artwork");
  $("emptyArt").innerHTML = poster({ title: "Your list", year: "", g: ["Romance"], c: ["#6d28d9", "#ff4f6d"] }).replace(/ · /g, "").replace(">  <", "><");
  buildHero(); buildTiles(); renderChips(); renderGrid(); renderList(); restart();
  $("nav").classList.toggle("solid", window.scrollY > 40);
})();