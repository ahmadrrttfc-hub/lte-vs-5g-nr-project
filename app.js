(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- language ---------- */
  var I18N = window.I18N || { lang: function () { return "ar"; }, t: function (s) { return s; }, refresh: function () {} };
  var t = function (s) { return I18N.t(s); };
  var isEN = function () { return I18N.lang() === "en"; };

  /* ---------- storage helpers ---------- */
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---------- theme ---------- */
  var root = document.documentElement;
  var saved = lsGet("theme");
  if (saved === "dark" || saved === "light") root.setAttribute("data-theme", saved);
  $("#themeBtn").addEventListener("click", function () {
    var cur = root.getAttribute("data-theme");
    if (!cur) cur = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    var next = cur === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    lsSet("theme", next);
  });

  /* ---------- data ---------- */
  var TEAM = ["Ahmed Esmail AbdelHalim ElSayed", "Ahmed Karam Ali Mohamed", "Said Ragab Baz Mohamed", "Amany Mohamed Mohamed Ail", "Martina Nabil Samy Rizq", "Mohamed Ayman Abdel Moneim", "Mariam Wael Nassim", "Abdul Rahman Mohammed Mahmoud", "Ahmed Mohamed Ragab", "Ahmed Sayed Mahmoud Ahmed", "Ahmed Shazly Halaby", "Ibrahim Mohamed Ibrahim", "Mohamed Fathy Abdel Rahman", "Osama Samy Abdel Raouf"];

  var PHOTO = { "Said Ragab Baz Mohamed": "img/me.jpg", "Ahmed Esmail AbdelHalim ElSayed": "img/team-ahmed-esmail.jpg", "Ahmed Karam Ali Mohamed": "img/team-ahmed-karam.jpg", "Mohamed Ayman Abdel Moneim": "img/team-mohamed-ayman.jpg", "Ibrahim Mohamed Ibrahim": "img/team-ibrahim-mohamed.jpg", "Ahmed Sayed Mahmoud Ahmed": "img/team-ahmed-sayed.jpg", "Abdul Rahman Mohammed Mahmoud": "img/team-abdulrahman.jpg", "Mohamed Fathy Abdel Rahman": "img/team-mohamed-fathy.jpg", "Ahmed Shazly Halaby": "img/team-ahmed-shazly.jpg", "Ahmed Mohamed Ragab": "img/team-ahmed-ragab.jpg", "Osama Samy Abdel Raouf": "img/team-osama.jpg" };

  var GLOSS = [
    ["4G", "Fourth generation", "الجيل الرابع", "The fourth generation of mobile networks."],
    ["5G", "Fifth generation", "الجيل الخامس", "The fifth generation of mobile networks."],
    ["ACP", "Automatic cell planning", "التخطيط التلقائي للخلايا", "Automatic tuning of site and antenna settings to optimise the network."],
    ["BW", "Bandwidth", "عرض النطاق الترددي", "The width of the frequency band a carrier uses."],
    ["CINR", "Carrier-to-interference-plus-noise ratio", "نسبة الحامل إلى التداخل والضوضاء", "The wanted carrier power measured against interference plus noise."],
    ["DL", "Downlink", "الاتجاه الهابط (من الشبكة إلى الجهاز)", "Transmission from the network to the device."],
    ["ENODEB", "Evolved Node B (4G Base Station)", "محطة القاعدة في 4G", "The 4G base station."],
    ["FDD", "Frequency division duplex", "ازدواج بتقسيم التردد", "Downlink and uplink on two separate frequencies at the same time."],
    ["GNODEB", "Next-Generation Node B (5G Base Station)", "محطة القاعدة في 5G", "The 5G base station."],
    ["HETNET", "Heterogeneous Network", "شبكة متباينة المكونات", "A network that mixes macrocells with small cells of several types."],
    ["KPI", "Key performance indicator", "مؤشر الأداء الرئيسي", "A metric used to judge how well the network performs."],
    ["LTE", "Long term evolution", "التطور طويل الأمد (الجيل الرابع)", "The 4G radio access technology."],
    ["MIMO", "Multiple input multiple output", "هوائيات متعددة للإرسال والاستقبال", "Several antennas used for transmission and reception."],
    ["MMWAVE", "Millimeter Wave", "موجات المليمتر", "The high-frequency bands above 24 GHz."],
    ["MU-MIMO", "Multi-user MIMO", "MIMO متعدد المستخدمين", "MIMO serving several users at once on the same resources."],
    ["NR", "New radio", "الراديو الجديد (واجهة هواء 5G)", "The 5G radio interface."],
    ["NSA", "Non-standalone", "بنية غير مستقلة", "5G anchored on the 4G core for control and signalling."],
    ["RSRP", "Reference signal received power", "قدرة إشارة المرجع المستقبلة", "The received power of the reference signal."],
    ["RSRQ", "Reference signal received quality", "جودة إشارة المرجع المستقبلة", "The received quality of the reference signal."],
    ["SA", "Standalone", "بنية مستقلة", "5G with its own 5G core network."],
    ["SINR", "Signal to interference plus noise ratio", "نسبة الإشارة إلى التداخل والضوضاء", "The wanted signal measured against interference plus noise."],
    ["SPM", "Standard propagation model", "نموذج الانتشار القياسي", "Atoll's standard propagation model."],
    ["SS-RSRP", "Synchronization signal reference signal received power", "قدرة إشارة المزامنة المستقبلة في 5G", "The received power of the 5G synchronisation signal."],
    ["SU-MIMO", "Single-user MIMO", "MIMO لمستخدم واحد", "MIMO serving one user at a time."],
    ["TDD", "Time division duplex", "ازدواج بتقسيم الزمن", "Downlink and uplink on one frequency at different times."],
    ["UL", "Uplink", "الاتجاه الصاعد (من الجهاز إلى الشبكة)", "Transmission from the device to the network."],
    ["URLLC", "Ultra-reliable low latency communication", "اتصال فائق الموثوقية ومنخفض التأخير", "The 5G service class for critical, low-latency links."]
  ];

  // Table 3.3 (5G): site, height, az[3], etilt[3], mtilt[3], total
  var A5 = [
    [0, [0, 120, 240], [4, 4, 4], [3, 1, 1], 7], [1, [0, 120, 240], [3, 3, 2], [2, 2, 1], 5],
    [2, [15, 120, 255], [0, 2, 2], [1, 1, 1], 3], [3, [0, 140, 240], [4, 4, 4], [2, 2, 2], 6],
    [4, [345, 100, 225], [4, 2, 2], [2, 1, 1], 5], [5, [20, 140, 260], [0, 2, 0], [1, 1, 0], 2],
    [6, [340, 120, 240], [4, 4, 4], [2, 2, 2], 6], [7, [340, 135, 215], [0, 2, 4], [1, 1, 2], 4],
    [8, [10, 130, 250], [3, 3, 3], [2, 1, 1], 5], [9, [355, 115, 235], [4, 3, 2], [2, 2, 1], 6],
    [10, [5, 125, 245], [0, 2, 1], [1, 1, 1], 2], [11, [350, 110, 230], [4, 4, 3], [2, 2, 2], 6],
    [12, [0, 130, 250], [3, 2, 2], [2, 1, 1], 4], [13, [15, 135, 255], [0, 3, 0], [1, 1, 0], 3],
    [14, [345, 120, 240], [4, 4, 4], [2, 2, 2], 6], [15, [335, 130, 210], [0, 2, 5], [1, 1, 2], 4]
  ];
  // Table 3.4 (4G): site, az[3], tilt[3]
  var A4 = [
    [0, [0, 140, 240], [5, 1, 1]], [1, [0, 120, 240], [5, 5, 2]], [2, [15, 120, 255], [0, 1, 1]], [3, [0, 140, 240], [4, 5, 4]],
    [4, [345, 100, 225], [5, 2, 1]], [5, [20, 140, 260], [0, 1, 0]], [6, [340, 120, 240], [5, 5, 5]], [7, [340, 135, 215], [0, 2, 5]]
  ];

  // Table 4.4: area -> service -> [peakDL, peakUL, appDL, appUL] each [4G, 5G]
  var AREAS = ["Baby Blue", "Blue Area", "Dark Blue"];
  var SVCS = ["High Speed Internet", "Mobile Internet", "Video Call", "Voice Call"];
  var METRICS = ["Peak RLC DL", "Peak RLC UL", "App. DL", "App. UL"];
  var T44 = {
    "Baby Blue": [
      [["6.24", "285"], ["1.16", "53"], ["5.97", "272"], ["1.1", "50"]],
      [["4.46", "203"], ["0.880", "40"], ["1.45", "197"], ["0.68", "33"]],
      [["1.58", "72"], ["0.755", "34"], ["1.45", "66"], ["0.68", "31"]],
      [["0.10", "4.5"], ["0.05", "2.3"], ["0.065", "3.0"], ["0.052", "2.4"]]],
    "Blue Area": [
      [["3.65", "190"], ["0.69", "62"], ["3.43", "157"], ["0.67", "31"]],
      [["3.3", "151"], ["0.682", "31"], ["3.04", "139"], ["0.627", "29"]],
      [["0.64", "29"], ["0.64", "29"], ["0.608", "28"], ["0.573", "26"]],
      [["0.051", "2.3"], ["0.034", "1.6"], ["0.014", "0.6"], ["0.012", "0.6"]]],
    "Dark Blue": [
      [["1.68", "158"], ["0.242", "31"], ["1.6", "73"], ["0.220", "10"]],
      [["2.25", "103"], ["0.280", "13"], ["2.1", "96"], ["0.255", "12"]],
      [["0.40", "18"], ["0.10", "4.6"], ["0.25", "11"], ["0.02", "0.9"]],
      [["0.034", "1.6"], ["0.0207", "0.95"], ["0.012", "0.55"], ["0.010", "0.46"]]]
  };

  /* ---------- helpers ---------- */
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ---------- router ---------- */
  var PAGES = $$("main > .page");
  var ids = PAGES.map(function (p) { return p.id.replace("p-", ""); });
  var current = null;
  var spy = null;
  var railBuilt = {};

  function alignNav() {
    var active = $("#nav a[aria-current]");
    var navEl = $("#nav");
    if (!active || !navEl) return;
    var nr = navEl.getBoundingClientRect(), ar = active.getBoundingClientRect(), pad = 16, d = 0;
    if (ar.left < nr.left + pad) d = ar.left - (nr.left + pad);
    else if (ar.right > nr.right - pad) d = ar.right - (nr.right - pad);
    if (!d) return;
    try { navEl.scrollBy({ left: d }); } catch (e) { navEl.scrollLeft += d; }
  }

  /* ---------- nav strip: gentle continuous auto-scroll ---------- */
  /* The strip of page buttons is wider than the screen, so instead of sitting
     still with a scrollbar it drifts slowly and turns back at each end. It
     stops whenever the visitor is reading or steering it: on hover, on focus,
     on touch or wheel, and while the tab is hidden. Motion is off entirely for
     prefers-reduced-motion. */
  var navAuto = (function () {
    var navEl = $("#nav");
    if (!navEl || !window.requestAnimationFrame) return { hold: function () {}, refresh: function () {} };
    var SPEED = 26;    /* px per second - slow enough to read the labels */
    var HOLD = 3200;   /* ms of quiet after the visitor touches the strip */
    var EDGE = 1100;   /* ms of quiet at each end before turning back */
    var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    var dir = window.getComputedStyle && getComputedStyle(navEl).direction === "rtl" ? -1 : 1;
    var acc = 0, last = 0, raf = 0, holdUntil = 0, edgeUntil = 0, hovering = false, moved = false;
    var focused = false, softFocus = false;

    function now() { return window.performance && performance.now ? performance.now() : Date.now(); }
    function overflow() { return navEl.scrollWidth - navEl.clientWidth; }
    function still() { return !!document.hidden || hovering || focused || overflow() < 8; }

    function tick(stamp) {
      raf = requestAnimationFrame(tick);
      if (!last) { last = stamp; return; }
      var dt = Math.min(80, stamp - last);
      last = stamp;
      if (still() || stamp < holdUntil || stamp < edgeUntil) return;
      acc += SPEED * dt / 1000;
      var step = Math.floor(acc);
      if (step < 1) return;
      acc -= step;
      var first = navEl.firstElementChild;
      if (!first) return;
      /* Move by physical pixels and watch whether the strip really moved, so the
         same code turns the right way in Arabic (rtl) and English (ltr) whatever
         the browser's rtl scroll model: no movement means an end, so turn back. */
      var before = first.getBoundingClientRect().left;
      try { navEl.scrollBy(dir * step, 0); } catch (e) { navEl.scrollLeft += dir * step; }
      if (Math.abs(first.getBoundingClientRect().left - before) < 0.5) {
        dir = -dir;
        if (moved) { edgeUntil = stamp + EDGE; moved = false; }
      } else { moved = true; }
    }
    function start() { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    function hold(ms) { holdUntil = now() + (ms || HOLD); }
    function refresh() {
      if ((reduce && reduce.matches) || overflow() < 8) { stop(); return; }
      start();
    }

    /* A mouse resting on the strip pauses it; a finger does not (it gets the
       short hold below instead, so the strip never sticks after a tap). */
    navEl.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") hovering = true; });
    navEl.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { hovering = false; hold(600); } });
    ["pointerdown", "touchstart", "wheel"].forEach(function (ev) {
      navEl.addEventListener(ev, function () { hold(HOLD); }, { passive: true });
    });
    /* A tap or a click puts focus on the link it hit; that is not someone reading
       with the keyboard, so it only earns the short hold. Keyboard focus holds
       the strip still for as long as the focus stays on it. */
    navEl.addEventListener("pointerdown", function () {
      softFocus = true;
      setTimeout(function () { softFocus = false; }, 1200);
    }, { passive: true });
    navEl.addEventListener("focusin", function () { if (!softFocus) focused = true; hold(HOLD); });
    navEl.addEventListener("focusout", function () {
      setTimeout(function () { focused = navEl.contains(document.activeElement); }, 0);
    });
    document.addEventListener("visibilitychange", function () { if (!document.hidden) hold(400); });
    window.addEventListener("resize", refresh);
    document.addEventListener("langchange", function () { hold(900); refresh(); });
    if (reduce && reduce.addEventListener) reduce.addEventListener("change", refresh);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    return { hold: hold, refresh: refresh };
  })();

  function route(hash, opts) {
    var name = (hash || "").replace("#", "");
    if (ids.indexOf(name) < 0) name = "home";
    PAGES.forEach(function (p) { p.hidden = p.id !== "p-" + name; });
    var shown = document.getElementById("p-" + name);
    if (shown) $$("iframe[data-src]", shown).forEach(function (f) {
      if (f.src || f.offsetParent === null) return;
      f.src = f.getAttribute("data-src");
    });
    $$("#nav a").forEach(function (a) {
      if (a.getAttribute("data-page") === name) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    var page = $("#p-" + name);
    document.title = (name === "home" ? t("مشروع 4G LTE مقابل 5G NR") : page.getAttribute("data-title") + " · " + t("4G مقابل 5G"));
    if (page.querySelector("[data-rail]") && !railBuilt[name]) { buildRail(page); railBuilt[name] = true; }
    startSpy(page);
    current = name;
    if (!(opts && opts.keepScroll)) window.scrollTo(0, 0);
    alignNav();
    requestAnimationFrame(alignNav);
    setTimeout(alignNav, 250);
    navAuto.hold(3000);   /* let the visitor see where the active page sits */
  }
  window.addEventListener("hashchange", function () { route(location.hash); });

  /* ---------- chapter rail ---------- */
  function headingInfo(h) {
    var no, title;
    if (h.classList.contains("step")) {
      var t = h.querySelector("h4");
      title = t ? t.textContent.trim() : "";
      no = h.id.replace("s", "").replace(/-/g, ".");
      return { no: no, title: title, l3: true };
    }
    var c = h.cloneNode(true);
    var n = c.querySelector(".no");
    no = n ? n.textContent.trim() : "";
    if (n) n.remove();
    $$("span[style*='font-size']", c).forEach(function (s) { s.remove(); });
    title = c.textContent.replace(/\s+/g, " ").trim();
    return { no: no, title: title, l3: h.tagName === "H3" };
  }
  function buildRail(page) {
    var content = $("[data-content]", page);
    var rail = $("[data-rail]", page);
    $$(".rail-mobile", content).forEach(function (d) { d.remove(); });
    var hs = $$("h2[id], h3[id], .step[id]", content);
    var links = hs.map(function (h) {
      var i = headingInfo(h);
      return '<a href="#' + page.id.replace("p-", "") + '" data-target="' + h.id + '" class="' + (i.l3 ? "l3" : "") + '"><span class="no">' + i.no + '</span><span>' + i.title + '</span></a>';
    }).join("");
    rail.innerHTML = '<div class="rail-title">CONTENTS</div>' + links;
    var d = el("details", { "class": "rail-mobile" }, '<summary>' + t("محتويات الفصل") + '</summary><div class="rail-links">' + links + "</div>");
    content.insertBefore(d, content.firstChild);
    $$("a[data-target]", page).forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        var t = document.getElementById(a.getAttribute("data-target"));
        if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
        if (a.closest("details")) a.closest("details").open = false;
      });
    });
  }
  function startSpy(page) {
    if (spy) { spy.disconnect(); spy = null; }
    if (!page.querySelector("[data-rail]") || !("IntersectionObserver" in window)) return;
    var hs = $$("h2[id], h3[id], .step[id]", page);
    var rail = $("[data-rail]", page);
    spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          $$("a.on", rail).forEach(function (a) { a.classList.remove("on"); });
          var a = $('a[data-target="' + e.target.id + '"]', rail);
          if (a) { a.classList.add("on"); }
        }
      });
    }, { rootMargin: "-80px 0px -70% 0px", threshold: 0 });
    hs.forEach(function (h) { spy.observe(h); });
  }

  /* data-goto links: "ch2:s2-6" */
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[data-goto]");
    if (!a) return;
    ev.preventDefault();
    var p = a.getAttribute("data-goto").split(":");
    if (location.hash !== "#" + p[0]) { location.hash = p[0]; }
    else route("#" + p[0]);
    setTimeout(function () { var t = document.getElementById(p[1]); if (t) t.scrollIntoView({ behavior: "auto", block: "start" }); }, 60);
  });

  /* ---------- before/after sliders ---------- */
  $$(".cmp").forEach(function (c) {
    var r = $("input", c);
    function set() { c.style.setProperty("--pos", r.value + "%"); }
    r.addEventListener("input", set); set();
  });

  /* ---------- lightbox ---------- */
  var lb = $("#lb"), lbImg = $("#lbImg");
  document.addEventListener("click", function (ev) {
    var z = ev.target.closest && ev.target.closest("[data-zoom]");
    if (z) { lbImg.src = z.getAttribute("data-zoom"); lbImg.alt = ($("img", z) || {}).alt || ""; lb.hidden = false; return; }
    if (!lb.hidden && ev.target.closest("#lb")) lb.hidden = true;
  });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") lb.hidden = true; });

  /* ---------- glossary ---------- */
  var gBody = $("#gBody"), gEmpty = $("#gEmpty");
  function renderGloss(q) {
    q = (q || "").trim().toLowerCase();
    var en = isEN();
    var rows = GLOSS.filter(function (g) { return !q || (g[0] + " " + g[1] + " " + g[2] + " " + g[3]).toLowerCase().indexOf(q) >= 0; });
    gBody.innerHTML = rows.map(function (g) {
      return '<tr><td class="n"><b>' + g[0] + '</b></td><td class="latin">' + g[1] + '</td><td>' + (en ? g[3] : g[2]) + '</td></tr>';
    }).join("");
    gEmpty.hidden = rows.length > 0;
  }
  $("#gSearch").addEventListener("input", function (e) { renderGloss(e.target.value); });

  /* ---------- team ---------- */
  var ME = "Said Ragab Baz Mohamed";
  var ME_LINK = "https://www.linkedin.com/in/said-bazoo-1b0592357";
  var AHMED_KARAM_LINK = "https://www.linkedin.com/in/ahmed-karam711";
  var AHMED_ESMAIL_LINK = "https://www.linkedin.com/in/ahmed-esmail-4b1102398";

  function buildTeam() {
    $("#teamGrid").innerHTML = TEAM.map(function (n) {
    var w = n.split(" "); var ini = (w[0][0] + (w[w.length - 1][0] || "")).toUpperCase();
    var pic = PHOTO[n];
    var av = pic
      ? '<img class="avatar" src="' + pic + '" alt="' + n + '" width="40" height="40" loading="lazy">'
      : '<span class="avatar" aria-hidden="true">' + ini + '</span>';
      var nmLink = n === ME ? ME_LINK
        : n === "Ahmed Karam Ali Mohamed" ? AHMED_KARAM_LINK
        : n === "Ahmed Esmail AbdelHalim ElSayed" ? AHMED_ESMAIL_LINK
        : "";
      var nm = nmLink
        ? '<a class="nm nm-link" href="' + nmLink + '" target="_blank" rel="noopener noreferrer">' + n + '</a>'
        : '<span class="nm">' + n + '</span>';
      return '<div class="member' + (pic ? ' member-me' : '') + '">' + av + nm + '</div>';
    }).join("");
  }

  /* ---------- antenna tables + polar tool ---------- */
  function build33() {
    var h = '<table><thead><tr><th>Site</th><th class="n">Height</th><th class="n">Az S1°</th><th class="n">Az S2°</th><th class="n">Az S3°</th><th class="n">ETilt S1</th><th class="n">ETilt S2</th><th class="n">ETilt S3</th><th class="n">MTilt S1</th><th class="n">MTilt S2</th><th class="n">MTilt S3</th><th class="n">Total Tilt</th></tr></thead><tbody>';
    A5.forEach(function (r) {
      h += '<tr><th scope="row">Site ' + r[0] + '</th><td class="n">45 m</td>' + r[1].map(function (v) { return '<td class="n">' + v + '</td>'; }).join("") +
        r[2].map(function (v) { return '<td class="n v5">' + v + '°</td>'; }).join("") + r[3].map(function (v) { return '<td class="n v5">' + v + '°</td>'; }).join("") + '<td class="n">' + r[4] + '°</td></tr>';
    });
    $("#t33").innerHTML = h + "</tbody></table>";
  }
  function build34() {
    var h = '<table><thead><tr><th>Site</th><th class="n">Height</th><th class="n">Sector 1 Azimuth</th><th class="n">Sector 2 Azimuth</th><th class="n">Sector 3 Azimuth</th><th class="n">Sector 1 Tilt</th><th class="n">Sector 2 Tilt</th><th class="n">Sector 3 Tilt</th></tr></thead><tbody>';
    A4.forEach(function (r) {
      h += '<tr><th scope="row">Site ' + r[0] + '</th><td class="n">45 m</td>' + r[1].map(function (v) { return '<td class="n">' + v + '</td>'; }).join("") + r[2].map(function (v) { return '<td class="n v4">' + v + '°</td>'; }).join("") + '</tr>';
    });
    $("#t34").innerHTML = h + "</tbody></table>";
  }

  var tech = "5g", site = 0;
  var sel = $("#antSite");
  function fillSites() {
    var n = tech === "5g" ? A5.length : A4.length;
    sel.innerHTML = "";
    for (var i = 0; i < n; i++) sel.appendChild(el("option", { value: i }, "Site " + i));
    if (site >= n) site = 0;
    sel.value = site;
  }
  function pt(r, az) { var a = az * Math.PI / 180; return [(r * Math.sin(a)).toFixed(1), (-r * Math.cos(a)).toFixed(1)]; }
  function drawPolar() {
    var color = tech === "5g" ? "var(--g5)" : "var(--g4)";
    var row = tech === "5g" ? A5[site] : A4[site];
    var az = row[1];
    var s = '<circle r="100" fill="var(--surface)" stroke="var(--line)"/><circle r="66" fill="none" stroke="var(--line)" stroke-dasharray="2 4"/><circle r="33" fill="none" stroke="var(--line)" stroke-dasharray="2 4"/>';
    s += '<line x1="0" y1="-100" x2="0" y2="100" stroke="var(--line)"/><line x1="-100" y1="0" x2="100" y2="0" stroke="var(--line)"/>';
    s += '<text x="0" y="-108" text-anchor="middle">N 0°</text><text x="112" y="4" text-anchor="middle">90°</text><text x="0" y="118" text-anchor="middle">180°</text><text x="-112" y="4" text-anchor="middle">270°</text>';
    az.forEach(function (a, i) {
      var p1 = pt(92, a - 30), p2 = pt(92, a + 30), tip = pt(92, a), lab = pt(78, a);
      s += '<path d="M0 0 L' + p1[0] + ' ' + p1[1] + ' A92 92 0 0 1 ' + p2[0] + ' ' + p2[1] + ' Z" fill="' + color + '" opacity=".16"/>';
      s += '<line x1="0" y1="0" x2="' + tip[0] + '" y2="' + tip[1] + '" stroke="' + color + '" stroke-width="2.4" stroke-linecap="round"/><circle cx="' + tip[0] + '" cy="' + tip[1] + '" r="4" fill="' + color + '"/>';
      s += '<text x="' + lab[0] + '" y="' + (+lab[1] + 4) + '" text-anchor="middle" style="fill:var(--ink);font-weight:600">S' + (i + 1) + '</text>';
    });
    s += '<circle r="4" fill="var(--ink)"/>';
    $("#polar").innerHTML = s;
    var list = az.map(function (a, i) {
      var t = tech === "5g" ? "E-Tilt <b class=\"num\">" + row[2][i] + "°</b> · M-Tilt <b class=\"num\">" + row[3][i] + "°</b>" : "Tilt <b class=\"num\">" + row[2][i] + "°</b>";
      return '<div><i style="background:' + color + '"></i><span>Sector ' + (i + 1) + ' · Azimuth <b class="num">' + a + '°</b> · ' + t + '</span></div>';
    }).join("");
    $("#sectorList").innerHTML = list;
    var tilt = tech === "5g" ? row[4] : null;
    $("#antMeta").innerHTML = isEN()
      ? '<span class="latin">Site ' + site + '</span>, antenna height <span class="num">45 m</span>.' + (tilt !== null ? ' The Total Tilt value in the table: <span class="num">' + tilt + '°</span>.' : '') + ' The faded sector fan (±30°) is for visual illustration only and is not a beam pattern from the book.'
      : '<span class="latin">Site ' + site + '</span>، ارتفاع الهوائي <span class="num">45 m</span>.' + (tilt !== null ? ' قيمة Total Tilt في الجدول: <span class="num">' + tilt + '°</span>.' : '') + ' المروحة الباهتة (±30°) للتوضيح البصري فقط وليست عرض حزمة من الكتاب.';
  }
  $$("#antTool [data-tech]").forEach(function (b) {
    b.addEventListener("click", function () {
      tech = b.getAttribute("data-tech");
      $$("#antTool [data-tech]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      fillSites(); drawPolar();
    });
  });
  sel.addEventListener("change", function () { site = +sel.value; drawPolar(); });

  /* ---------- field tests (Table 4.4) ---------- */
  var fa = 0, fs = 0;
  function segBtns(host, arr, cur, cb) {
    host.innerHTML = "";
    arr.forEach(function (name, i) {
      var b = el("button", { type: "button", "aria-pressed": i === cur ? "true" : "false" }, name);
      b.addEventListener("click", function () { cb(i); });
      host.appendChild(b);
    });
  }
  function drawField() {
    segBtns($("#fArea"), AREAS, fa, function (i) { fa = i; drawField(); });
    segBtns($("#fSvc"), SVCS, fs, function (i) { fs = i; drawField(); });
    var data = T44[AREAS[fa]][fs];
    var html = "";
    data.forEach(function (m, i) {
      var v4 = parseFloat(m[0]), v5 = parseFloat(m[1]);
      var max = Math.max(v4, v5);
      var w4 = Math.max(1.5, v4 / max * 100), w5 = Math.max(1.5, v5 / max * 100);
      var ratio = v4 > 0 ? (v5 / v4) : 0;
      var rt = ratio >= 10 ? Math.round(ratio) : ratio.toFixed(1);
      html += '<div class="brow"><span class="lbl">' + METRICS[i] + '</span><div class="track"><div class="fill" style="width:' + w4 + '%"></div></div><span class="val g4">' + m[0] + '</span></div>';
      html += '<div class="brow" style="margin-bottom:8px"><span class="lbl num" style="font-size:13px">×' + rt + '</span><div class="track"><div class="fill g5" style="width:' + w5 + '%"></div></div><span class="val g5">' + m[1] + '</span></div>';
    });
    $("#fBars").innerHTML = html;
  }
  function build44() {
    var h = '<table><thead><tr><th>' + t("المنطقة") + '</th><th>' + t("الخدمة") + '</th>' + METRICS.map(function (m) { return '<th class="n">' + m + ' <span class="g4">4G</span>/<span class="g5">5G</span></th>'; }).join("") + '</tr></thead><tbody>';
    AREAS.forEach(function (a) {
      SVCS.forEach(function (s, si) {
        h += '<tr>' + (si === 0 ? '<th scope="row" rowspan="4">' + a + '</th>' : '') + '<td>' + s + '</td>' + T44[a][si].map(function (m) { return '<td class="n"><span class="g4">' + m[0] + '</span> / <span class="g5">' + m[1] + '</span></td>'; }).join("") + '</tr>';
      });
    });
    $("#t44").innerHTML = h + "</tbody></table>";
  }

  /* ---------- render everything (also after a language switch) ---------- */
  function renderAll() {
    I18N.refresh();
    renderGloss($("#gSearch").value);
    buildTeam();
    build33(); build34();
    fillSites(); drawPolar();
    drawField(); build44();
    if (current) {
      railBuilt = {};
      route("#" + current, { keepScroll: true });
    }
    I18N.refresh();
  }
  document.addEventListener("langchange", function () { renderAll(); });

  /* ---------- go ---------- */
  renderAll();
  route(location.hash, { keepScroll: true });
  navAuto.refresh();
})();
