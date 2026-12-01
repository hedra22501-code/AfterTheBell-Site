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
      $("p", el).textContent = m.role[lang] || m.role.en;
    });
  }

  Object.keys(I18N).forEach(function (code) {
    var b = document.createElement("button");
    b.type = "button"; b.value = code; b.textContent = I18N[code].label;
    b.addEventListener("click", function () { setLang(code); });
    $("#lang").appendChild(b);
  });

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
  var mail = $("#email");
  mail.textContent = SITE.email;
  if (/^\S+@\S+$/.test(SITE.email)) mail.href = "mailto:" + SITE.email;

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
