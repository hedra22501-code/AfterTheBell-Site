(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var box = $("#lightbox"), big = $("#lb-img"), shots = $$(".shots a"), current = 0;

  /* ---------- language ---------- */
  var KEY = "afterthebell.lang", lang = "en";
  try { lang = localStorage.getItem(KEY) || "en"; } catch (e) { /* storage blocked: English */ }
  if (!I18N[lang]) lang = "en";

  function t(key) { return I18N[lang][key] || I18N.en[key]; }

  function setLang(next) {
    lang = next;
    try { localStorage.setItem(KEY, lang); } catch (e) { /* works without remembering */ }
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-alt]").forEach(function (el) { el.alt = t(el.dataset.i18nAlt); });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    $$("#lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.value === lang)); });
    $$("[data-member]").forEach(function (el) {
      var m = SITE.team[+el.dataset.member];
      $("h3", el).textContent = m.name;
    });
    swapMedia();
    if (box.open) show(current);
    if (lines) drawLines();
  }

  /* Game captures exist per language: an element with data-ko-src (or -srcset, -href, -poster)
     shows that file in Korean and its own attribute in every other language. */
  function swapMedia() {
    var reload = [];
    ["src", "srcset", "href", "poster"].forEach(function (attr) {
      $$("[data-ko-" + attr + "]").forEach(function (el) {
        var keep = "en" + attr;
        if (el.dataset[keep] === undefined) el.dataset[keep] = el.getAttribute(attr);
        var want = lang === "ko" ? el.getAttribute("data-ko-" + attr) : el.dataset[keep];
        if (el.getAttribute(attr) === want) return;
        el.setAttribute(attr, want);
        var v = el.closest("video");
        if (v && reload.indexOf(v) < 0) reload.push(v);
      });
    });
    reload.forEach(function (v) {
      var playing = !v.paused;
      v.load(); // a <source> change needs a reload
      if (playing) v.play().catch(function () {});
    });
  }

  Object.keys(I18N).forEach(function (code) {
    var b = document.createElement("button");
    b.type = "button"; b.value = code; b.textContent = I18N[code].label;
    b.addEventListener("click", function () { setLang(code); });
    $("#lang").appendChild(b);
  });

  /* ---------- section titles: a stepped pixel line exactly as wide as the title text ---------- */
  // Not one shape stretched to fit: the same rhythm (a rise or fall every 5-10 blocks, flats of 2-3 blocks)
  // repeated until the title's width is filled, so long titles get more bends instead of longer ones.
  // Each stair step is at most 2 blocks wide, so no level run (flat + the stair blocks beside it) passes 6 blocks.
  // Red = rising, blue = falling; a flat takes the colour of the move before it (the first flat: the move after it).
  var ROWS = 8, MOVE = [5, 10], FLAT = [2, 3], NS = "http://www.w3.org/2000/svg", phone = window.matchMedia("(max-width: 560px)");

  function seeded(seed) { // small fixed random sequence: the same title always gets the same line
    return function () { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  }
  function pick(rnd, range) { return range[0] + Math.floor(rnd() * (range[1] - range[0] + 1)); }

  function plan(cols, seed) { // the line as segments [dx, dy] across columns 0 .. cols-1, rows 0 .. ROWS-1
    var rnd = seeded(seed * 7919 + 17), y0 = 2 + Math.floor(rnd() * 4), y = y0, dir = rnd() < 0.5 ? -1 : 1, x = 0, segs = [];
    if (rnd() < 0.5 && cols > 14) { var f0 = pick(rnd, FLAT); segs.push([f0, 0]); x += f0; }
    while (x < cols - 1) {
      if ((dir < 0 ? y : ROWS - 1 - y) < 2) dir = -dir;    // no room this way: turn
      var room = dir < 0 ? y : ROWS - 1 - y, left = cols - 1 - x;
      var dy = Math.min(room, pick(rnd, [2, 5]));
      var dx = Math.min(pick(rnd, MOVE), 2 * (dy + 1));    // steps of at most 2 blocks
      if (left - dx < 3) dx = left;                        // a short tail joins this move
      if (dx > 2 * (dy + 1)) dy = Math.min(room, Math.ceil(dx / 2) - 1);
      segs.push([dx, dir * Math.max(1, dy)]); x += dx; y += dir * Math.max(1, dy);
      left = cols - 1 - x;
      if (left > MOVE[0] + FLAT[1] && rnd() < 0.45) { var f = pick(rnd, FLAT); segs.push([f, 0]); x += f; }
      if (rnd() < 0.75) dir = -dir;                        // mostly zig-zag, sometimes two the same way
    }
    return { y0: y0, segs: segs };
  }

  function drawLine(svg) {
    var title = svg.nextElementSibling.querySelector(".title");
    var block = phone.matches ? 3 : 4, width = Math.round(title.getBoundingClientRect().width);
    var cols = Math.max(2, Math.floor(width / block)), spare = width - cols * block, cells = {}, order = [];
    var line = plan(cols, +svg.dataset.line + 1), segs = line.segs;
    // colours: a move by its direction (screen y up = rising = red); a flat copies the move before it, or after it if first
    var cls = segs.map(function (s) { return s[1] < 0 ? "up" : s[1] > 0 ? "dn" : null; });
    for (var k = 0; k < cls.length; k++) if (!cls[k]) cls[k] = k > 0 ? cls[k - 1] : (cls.filter(Boolean)[0] || "up");
    var x = 0, y = line.y0;
    segs.forEach(function (s, n) {
      var x1 = x + s[0], y1 = y + s[1], dx = s[0], dy = -Math.abs(s[1]), sy = s[1] > 0 ? 1 : -1, err = dx + dy, cx = x, cy = y;
      for (;;) { // Bresenham: one block per step, so slopes come out as stairs
        var key = cx + "," + cy;
        if (!cells[key]) { cells[key] = cls[n]; order.push([cx, cy]); }
        if (cx === x1 && cy === y1) break;
        var e2 = 2 * err;
        if (e2 >= dy) { err += dy; cx += 1; }
        if (e2 <= dx) { err += dx; cy += sy; }
      }
      x = x1; y = y1;
    });
    // the right end lands on the title's last pixel: the leftover (< 1 block) widens the flat run nearest the middle
    var stretchAt = -1, stretchRow = 0, best = Infinity;
    order.forEach(function (c) {
      if (cells[(c[0] + 1) + "," + c[1]] && Math.abs(c[0] - cols / 2) < best) { best = Math.abs(c[0] - cols / 2); stretchAt = c[0]; stretchRow = c[1]; }
    });
    svg.replaceChildren(); // redraw from scratch, never on top of the old blocks
    svg.setAttribute("viewBox", "0 0 " + width + " " + ROWS * block);
    svg.setAttribute("width", width);
    svg.setAttribute("height", ROWS * block);
    order.forEach(function (c) {
      var r = document.createElementNS(NS, "rect"), shift = stretchAt >= 0 && c[0] > stretchAt ? spare : 0;
      r.setAttribute("class", cells[c[0] + "," + c[1]]);
      r.setAttribute("x", c[0] * block + shift); r.setAttribute("y", c[1] * block);
      r.setAttribute("width", c[0] === stretchAt && c[1] === stretchRow ? block + spare : block); r.setAttribute("height", block);
      svg.appendChild(r);
    });
  }
  var lines = $$(".sec-head svg[data-line]");
  function drawLines() { lines.forEach(drawLine); }
  if (window.ResizeObserver) { // the title's width changes with the language, the font load and the window
    var titleSize = new ResizeObserver(drawLines);
    lines.forEach(function (svg) { titleSize.observe(svg.nextElementSibling.querySelector(".title")); });
  }
  if (phone.addEventListener) phone.addEventListener("change", drawLines);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawLines);

  /* ---------- ticker: a second copy makes the loop seamless ---------- */
  var list = $(".ticker ul"), copy = list.cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  list.parentNode.appendChild(copy);

  /* ---------- trailer ---------- */
  if (/^[\w-]{11}$/.test(SITE.trailerId)) {
    var frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + SITE.trailerId + "?rel=0";
    frame.title = "After the Bell trailer";
    frame.loading = "lazy";
    frame.allow = "encrypted-media; picture-in-picture; fullscreen";
    frame.referrerPolicy = "strict-origin-when-cross-origin"; // YouTube refuses to play without it
    $("#trailer-slot").replaceChildren(frame);
  }

  /* ---------- contact ---------- */
  var mail = $("#email"), address = [].concat(SITE.email).join("@");
  mail.textContent = address;
  if (/^\S+@\S+$/.test(address)) mail.href = "mailto:" + address;

  /* ---------- looping clips: play only while on screen, never with reduced motion ---------- */
  var clips = $$("video.loop");
  if (reduced || !window.IntersectionObserver) {
    clips.forEach(function (v) { v.controls = true; });
  } else {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (!e.isIntersecting) { v.pause(); return; }
        v.play().catch(function (err) { if (err.name === "NotAllowedError") v.controls = true; });
      });
    }, { threshold: 0.25 });
    clips.forEach(function (v) { seen.observe(v); });
  }

  /* ---------- screenshot viewer ---------- */
  function show(i) {
    current = (i + shots.length) % shots.length;
    var text = t(shots[current].dataset.caption);
    big.src = shots[current].href;
    big.alt = text;
    $("#lb-caption").textContent = text;
    $("#lb-count").textContent = (current + 1) + " / " + shots.length;
  }
  shots.forEach(function (a, i) {
    a.addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return; // open in a new tab still works
      e.preventDefault(); show(i); box.showModal();
    });
  });
  $("#lb-prev").addEventListener("click", function () { show(current - 1); });
  $("#lb-next").addEventListener("click", function () { show(current + 1); });
  $("#lb-close").addEventListener("click", function () { box.close(); });
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
  box.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
  box.addEventListener("close", function () { shots[current].focus(); });

  setLang(lang);
})();
