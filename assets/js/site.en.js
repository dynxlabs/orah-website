/* Interacciones de la landing de Orah (portadas de OrahLanding.tsx). ES. */
(function () {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  /* Aria siempre en negrita y con su color (.aria-name) en todo texto que dibuja este archivo */
  const ariaHL = (s) => String(s).replace(/\bAria\b/g, '<b class="aria-name">Aria</b>');

  /* ───────── Tema (claro/oscuro) ───────── */
  (function theme() {
    const root = document.documentElement;
    try {
      const t = localStorage.getItem("orah-theme");
      if (t === "light" || t === "dark") root.setAttribute("data-theme", t);
    } catch (e) {}
    const btn = $("#mm-theme");
    if (btn) btn.addEventListener("click", () => {
      const cur = root.getAttribute("data-theme");
      const dark = cur === "dark" || (!cur && matchMedia("(prefers-color-scheme: dark)").matches);
      const next = dark ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("orah-theme", next); } catch (e) {}
    });
    // Interruptor: aria-checked = modo oscuro (sigue también los cambios del sistema)
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      if (!btn) return;
      const t = root.getAttribute("data-theme");
      btn.setAttribute("aria-checked", t === "dark" || (!t && mq.matches) ? "true" : "false");
    };
    new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    mq.addEventListener("change", sync);
    sync();
  })();

  /* ───────── Idioma: toggle ES · PT · EN (la perilla se desliza y luego navega) ───────── */
  (function langSwitch() {
    const sw = $("#mm-langsw");
    if (!sw) return;
    const links = $$("a", sw);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    links.forEach((a, i) => a.addEventListener("click", (e) => {
      e.preventDefault();
      if (a.getAttribute("aria-current") === "true") return;
      links.forEach((x) => x.removeAttribute("aria-current"));
      a.setAttribute("aria-current", "true");
      sw.dataset.i = String(i);
      setTimeout(() => { location.href = a.href; }, reduce ? 0 : 220);
    }));
  })();

  /* ───────── Carrusel del hero ───────── */
  (function hero() {
    const SLIDES = [
      { eyebrow: "Scheduling, in motion",
        lines: [{ t: "Bookings" }, { t: "that fill", st: true }, { t: "themselves,", st: true }, { t: "with ", ac: "Orah" }],
        desc: "Orah turns your availability into confirmed bookings: no calls, no spreadsheets, no wasted slots." },
      { eyebrow: "Your schedule, always open",
        lines: [{ t: "Your clients" }, { t: "book", st: true }, { t: "whenever", st: true }, { t: "they want" }],
        desc: "A public page to book anytime, from the phone and in seconds." },
      { eyebrow: "Fewer no-shows",
        lines: [{ t: "Fewer" }, { t: "no-shows,", st: true }, { t: "more", st: true }, { t: "occupancy" }],
        desc: "WhatsApp reminders and automatic confirmations that fill your week." },
      { eyebrow: "For any industry",
        lines: [{ t: "A booking" }, { t: "engine", st: true }, { t: "for your whole", st: true }, { t: "tu ", ac: "business" }],
        desc: "Clinics, salons, lodging and more. One platform, with your brand's face." },
    ];
    const copy = $("#lp-copy");
    const dots = $$("#lp-dots button");
    if (!copy) return;
    let i = 0, timer = null;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    function render(n) {
      const s = SLIDES[n];
      const h1 = s.lines.map((l) =>
        '<span class="l' + (l.st ? " st" : "") + '">' + l.t + (l.ac ? '<span class="ac">' + l.ac + "</span>" : "") + "</span>"
      ).join("");
      $(".lp-eyebrow", copy).textContent = s.eyebrow;
      $(".lp-h1", copy).innerHTML = h1;
      $(".lp-desc", copy).textContent = s.desc;
      dots.forEach((d, k) => d.setAttribute("aria-current", k === n ? "true" : "false"));
    }
    function go(n, animate) {
      if (n === i) return;
      if (animate && !reduce) {
        copy.classList.add("changing");
        setTimeout(() => { i = n; render(i); copy.classList.remove("changing"); }, 550);
      } else { i = n; render(i); }
    }
    function start() {
      if (timer) clearInterval(timer);
      if (reduce) return;
      timer = setInterval(() => go((i + 1) % SLIDES.length, true), 7000);
    }
    dots.forEach((d, k) => d.addEventListener("click", () => { go(k, true); start(); }));
    start();
  })();

  /* ───────── Mega-menú / buscador / drawer ───────── */
  const MENU = [
    { id: "producto", label: "Product", pk: "The platform",
      primary: [
        { t: "Multichannel booking with Aria", href: "/en/producto/#aria" },
        { t: "What's included today", href: "/en/producto/#capacidades" },
        { t: "Coming soon", href: "/en/producto/#roadmap" }],
      sk: "Get started", secondary: [{ t: "See how it works", href: "/en/producto/", arrow: true }] },
    { id: "rubros", label: "Industries", pk: "Who it's for",
      primary: [{ t: "Dental clinics and offices", href: "/en/rubros/clinicas-dentales/" }, { t: "Beauty and aesthetics", href: "/en/rubros/belleza-estetica/" }],
      sk: "Industry not listed?", secondary: [{ t: "Let's talk", href: "/en/#contacto", arrow: true }] },
    { id: "precios", label: "Pricing", pk: "Plans",
      primary: [{ t: "See plans", href: "/en/#precios" }, { t: "Compare plans", href: "/en/#comparar" }],
      sk: "", secondary: [] },
    { id: "recursos", label: "Resources", pk: "Learn",
      primary: [{ t: "Guides", href: "/en/guias/" }, { t: "Help center", href: "/en/ayuda/" }, { t: "Success stories", href: "/en/#contacto" }],
      sk: "Support", secondary: [{ t: "Contact", href: "/en/#contacto", arrow: true }] },
  ];
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" class="mm-ic"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  (function mega() {
    const header = $("#mm"), mega = $("#mm-mega"), inner = $("#mm-mega-inner"), backdrop = $("#mm-backdrop");
    const btns = $$(".mm-navbtn");
    let open = null;
    function render(id) {
      const m = MENU.find((x) => x.id === id); if (!m) return;
      const prim = m.primary.map((l) => '<a href="' + l.href + '" class="mm-p-link">' + ariaHL(l.t) + (l.arrow ? ARROW : "") + "</a>").join("");
      const sec = m.secondary.map((l) => '<a href="' + l.href + '" class="mm-s-link' + (l.arrow ? "" : " mm-s-sub") + '">' + ariaHL(l.t) + (l.arrow ? ARROW : "") + "</a>").join("");
      inner.innerHTML =
        '<div class="mm-col-p"><div class="mm-kick">' + m.pk + '</div><div class="mm-plinks">' + prim + "</div></div>" +
        (m.secondary.length ? '<div class="mm-col-s"><div class="mm-kick">' + m.sk + '</div><div class="mm-slinks">' + sec + "</div></div>" : "");
    }
    function show(id) {
      open = id; render(id);
      header.classList.add("mm-open"); mega.classList.add("show"); backdrop.hidden = false;
      btns.forEach((b) => b.classList.toggle("active", b.dataset.menu === id));
      btns.forEach((b) => b.setAttribute("aria-expanded", b.dataset.menu === id ? "true" : "false"));
    }
    function hide() {
      open = null; header.classList.remove("mm-open"); mega.classList.remove("show"); backdrop.hidden = true;
      btns.forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-expanded", "false"); });
    }
    btns.forEach((b) => {
      b.addEventListener("mouseenter", () => show(b.dataset.menu));
      b.addEventListener("focus", () => show(b.dataset.menu));
      b.addEventListener("click", () => (open === b.dataset.menu ? hide() : show(b.dataset.menu)));
    });
    header.addEventListener("mouseleave", hide);
    backdrop.addEventListener("click", hide);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") hide(); });
  })();

  (function search() {
    const open = $("#mm-search-open"), modal = $("#mm-search"), input = $("#mm-search-input"),
      close = $("#mm-search-close"), results = $("#mm-results");
    if (!open) return;
    const items = MENU.flatMap((m) => [...m.primary, ...m.secondary].map((l) => ({ l, section: m.label })));
    const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    function paint() {
      const q = norm(input.value.trim());
      const list = q ? items.filter((x) => norm(x.l.t).includes(q) || norm(x.section).includes(q)) : items;
      results.innerHTML = list.length
        ? list.map((x) => '<a href="' + x.l.href + '" class="mm-res"><span class="mm-res-t">' + ariaHL(x.l.t) + '</span><span class="mm-res-sec">' + x.section + "</span></a>").join("")
        : '<div class="mm-empty">No results</div>';
    }
    function openM() { modal.hidden = false; input.value = ""; paint(); setTimeout(() => input.focus(), 30); }
    function closeM() { modal.hidden = true; }
    open.addEventListener("click", openM);
    close.addEventListener("click", closeM);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeM(); });
    input.addEventListener("input", paint);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeM(); });
  })();

  (function drawer() {
    const burger = $("#mm-burger"), drawer = $("#mm-drawer");
    if (!burger) return;
    drawer.innerHTML = MENU.map((m) =>
      '<div class="mm-dsec"><button type="button" class="mm-dbtn" data-d="' + m.id + '" aria-expanded="false">' + m.label +
      '<svg viewBox="0 0 24 24" fill="none"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '<div class="mm-dlinks" hidden>' + m.primary.map((l) => '<a href="' + l.href + '">' + ariaHL(l.t) + "</a>").join("") +
      (m.secondary.length ? '<div class="mm-dsub"><span class="mm-dkick">' + m.sk + '</span>' + m.secondary.map((l) => '<a href="' + l.href + '" class="mm-darrow">' + ariaHL(l.t) + ARROW + "</a>").join("") + "</div>" : "") + "</div></div>"
    ).join("");
    const setOpen = (o) => {
      drawer.classList.toggle("open", o);
      burger.setAttribute("aria-expanded", o ? "true" : "false");
      document.documentElement.classList.toggle("mm-lock", o);
    };
    burger.addEventListener("click", () => setOpen(!drawer.classList.contains("open")));
    $$("a", drawer).forEach((a) => a.addEventListener("click", () => setOpen(false)));
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => { if (wide.matches) setOpen(false); };
    if (wide.addEventListener) wide.addEventListener("change", onWide); else wide.addListener(onWide);
    $$(".mm-dbtn", drawer).forEach((b) => b.addEventListener("click", () => {
      const links = b.nextElementSibling, o = b.classList.toggle("open");
      b.setAttribute("aria-expanded", o ? "true" : "false");
      links.hidden = !o;
    }));
  })();

  /* ───────── Pestañas del producto ───────── */
  (function product() {
    const __bpairs = (document.documentElement.dataset.demo === "belleza") ? [["<span>Deposit to book</span><b>$30</b></div><div class=\"sub\"><span>Balance at the visit</span><b>$60</b>", "<span>Deposit to book</span><b>$15</b></div><div class=\"sub\"><span>Balance at the visit</span><b>$30</b>"], ["Anticipo · $10.000", "Anticipo · $5.000"], ["<span>Professional</span><b>Dr. Ana Rivas</b>", "<span>Professional</span><b>Valentina Mora</b>"], ["<span class=\"wa-ava\">CS</span><span><b>Sonrisa Clinic</b>", "<span class=\"wa-ava\">CB</span><span><b>Your beauty studio</b>"], ["Hola Ana 👋", "Hola Fernanda 👋"], ["mañana a las <b>10:00</b> con la Dra. Ana Rivas.", "mañana a las <b>10:00</b> con Valentina Mora."], ["Te esperamos 🦷", "Te esperamos ✨"], ["<i class=\"c-con\">Consult</i><i class=\"c-lim\">Cleaning</i><i class=\"c-bla\">Whitening</i>", "<i class=\"c-con\">Cut</i><i class=\"c-con\">Styling</i><i class=\"c-endo\">Color</i>"], ["<i class=\"c-con\">Consult</i><i class=\"c-lim\">Cleaning</i><i class=\"c-endo\">Endodontics</i>", "<i class=\"c-lim\">Manicure</i><i class=\"c-lim\">Pedicure</i><i class=\"c-lim\">Nail art</i>"], ["<i class=\"c-orto\">Orthodontics</i><i class=\"c-orto\">Ortho check-up</i>", "<i class=\"c-bla\">Lash lift</i><i class=\"c-orto\">Brow design</i>"], ["Clínica Dental Sonrisa", "Tu centro de belleza"], ["<span>Sonrisa Clinic</span>", "<span>Your beauty studio</span>"], ["<span class=\"prd-bk-logo\">CS</span>", "<span class=\"prd-bk-logo\">CB</span>"], ["Consulta general", "Corte y peinado"], ["Limpieza dental", "Manicure"], ["Blanqueamiento", "Lifting de pestañas"], ["<small>Exam and diagnosis</small>", "<small>Wash, cut and blow-dry</small>"], ["<small>Prophylaxis and scaling</small>", "<small>Gel polish</small>"], ["<small>In-clinic session</small>", "<small>Includes color</small>"], ["<span class=\"on\">All</span><span>Consultations</span><span>Cleaning</span><span>Aesthetics</span>", "<span class=\"on\">All</span><span>Hair</span><span>Nails</span><span>Lashes and brows</span>"], ["$25.000", "$18.000"], ["$35.000", "$15.000"], ["$120.000", "$25.000"], ["$805.000", "$283.000"], ["<i class=\"av\">AR</i>Dra. Ana Rivas", "<i class=\"av\">CR</i>Camila Reyes"], ["<i class=\"av alt\">LF</i>Dr. Luis Fuentes", "<i class=\"av alt\">VM</i>Valentina Mora"], ["<span class=\"prd-avatar\">AR</span>", "<span class=\"prd-avatar\">CR</span>"], ["<span class=\"prd-avatar alt\">LF</span>", "<span class=\"prd-avatar alt\">VM</span>"], ["<span class=\"prd-avatar alt2\">PS</span>", "<span class=\"prd-avatar alt2\">JP</span>"], ["<b>Dr. Ana Rivas</b><small>General dentistry · Room 1</small>", "<b>Camila Reyes</b><small>Stylist · Station 1</small>"], ["<b>Dr. Luis Fuentes</b><small>Endodontist · Room 2</small>", "<b>Valentina Mora</b><small>Nail tech · Station 2</small>"], ["<b>Dr. Paula Soto</b><small>Orthodontist · Room 3</small>", "<b>Josefa Paz</b><small>Lash artist · Station 3</small>"], ["3 profesionales · 3 boxes", "3 profesionales · 3 estaciones"]] : null;
    const __bz = (s) => { if (!__bpairs || s == null) return s; for (var i=0;i<__bpairs.length;i++) s = s.split(__bpairs[i][0]).join(__bpairs[i][1]); return s; };
    const VIEWS = {
      agenda: { title: "Schedule", copy: "Your week, at a glance", detail: "Bookings organized by day and professional.",
        body: '<div class="prd-ag" aria-hidden="true"><aside class="prd-ag-side"><div class="prd-ag-month">November<small>2026</small></div><div class="prd-ag-grp"><h5>Services<span>This week</span></h5><div class="prd-ag-row"><i class="sq c-con"></i>General consultation<b>6</b></div><div class="prd-ag-row"><i class="sq c-lim"></i>Dental cleaning<b>5</b></div><div class="prd-ag-row"><i class="sq c-bla"></i>Whitening<b>4</b></div></div><div class="prd-ag-grp"><h5>Professionals</h5><div class="prd-ag-row"><i class="av">AR</i>Dr. Ana Rivas<b>10</b></div><div class="prd-ag-row"><i class="av alt">LF</i>Dr. Luis Fuentes<b>5</b></div></div></aside><div class="prd-ag-cal"><div class="prd-ag-wkh"><span></span><span>Mon 23</span><span>Tue 24</span><span>Wed 25</span><span class="on">Thu 26</span><span>Fri 27</span></div><div class="prd-ag-grid"><span class="todaycol" style="grid-column:5;grid-row:1/4"></span><span class="hr" style="grid-row:1">09</span><span class="hr" style="grid-row:2">11</span><span class="hr" style="grid-row:3">13</span><span class="ev c-lim" style="grid-column:2;grid-row:1">09:00</span><span class="ev c-con" style="grid-column:2;grid-row:2">11:00</span><span class="ev c-con" style="grid-column:3;grid-row:1">08:30</span><span class="ev c-lim" style="grid-column:3;grid-row:2">10:00</span><span class="ev c-bla" style="grid-column:4;grid-row:2">09:30</span><span class="ev c-bla" style="grid-column:5;grid-row:1">08:00</span><span class="ev c-con" style="grid-column:5;grid-row:3">12:00</span><span class="ev c-lim" style="grid-column:6;grid-row:1">10:00</span><span class="ev c-bla" style="grid-column:6;grid-row:2">11:00</span></div></div></div>' },
      reservas: { title: "Online bookings", copy: "A page to book", detail: "Your clients pick a service and an available time.",
        body: '<div class="prd-bk" aria-hidden="true"><div class="prd-bk-head"><span class="prd-bk-logo">CS</span><span class="prd-bk-biz"><b>Sonrisa Clinic</b><small>Open today · closes at 5:00 PM</small></span></div><div class="prd-bk-prog"><i class="on"></i><i></i><i></i></div><div class="prd-bk-step">Step 1 of 3</div><strong class="prd-bk-q">What do you need?</strong><div class="prd-bk-chips"><span class="on">All</span><span>Consultations</span><span>Cleaning</span><span>Aesthetics</span></div><div class="prd-bk-svc"><span class="prd-bk-dur">30<small>min</small></span><span class="prd-bk-nm"><b>General consultation</b><small>Exam and diagnosis</small></span><span class="prd-bk-pr">$60</span></div><div class="prd-bk-svc sel"><span class="prd-bk-dur">45<small>min</small></span><span class="prd-bk-nm"><b>Dental cleaning</b><small>Prophylaxis and scaling</small></span><span class="prd-bk-pr">$90</span><em class="prd-bk-ck">✓</em></div><div class="prd-bk-svc"><span class="prd-bk-dur">60<small>min</small></span><span class="prd-bk-nm"><b>Whitening</b><small>In-clinic session</small></span><span class="prd-bk-pr">$180</span></div><div class="prd-bk-bar"><span class="prd-bk-sel"><b>Dental cleaning</b><small>45 min · $35.000</small></span><button type="button" tabindex="-1">Continue</button></div></div>' },
      gestion: { title: "Management", copy: "Services and team connected", detail: "See who works and what your business offers.",
        body: '<div class="prd-tm" aria-hidden="true"><div class="prd-tm-head"><b>Team</b><small>3 professionals · 3 rooms</small></div><div class="prd-tm-card"><span class="prd-avatar">AR</span><span class="prd-tm-info"><b>Dr. Ana Rivas</b><small>General dentistry · Room 1</small><span class="prd-tm-chips"><i class="c-con">Consult</i><i class="c-lim">Cleaning</i><i class="c-bla">Whitening</i></span></span><span class="prd-tm-n"><b>9</b><small>this week</small></span></div><div class="prd-tm-card"><span class="prd-avatar alt">LF</span><span class="prd-tm-info"><b>Dr. Luis Fuentes</b><small>Endodontist · Room 2</small><span class="prd-tm-chips"><i class="c-con">Consult</i><i class="c-lim">Cleaning</i><i class="c-endo">Endodontics</i></span></span><span class="prd-tm-n"><b>5</b><small>this week</small></span></div><div class="prd-tm-card"><span class="prd-avatar alt2">PS</span><span class="prd-tm-info"><b>Dr. Paula Soto</b><small>Orthodontist · Room 3</small><span class="prd-tm-chips"><i class="c-orto">Orthodontics</i><i class="c-orto">Ortho check-up</i></span></span><span class="prd-tm-n"><b>3</b><small>this week</small></span></div></div>' },
      reportes: { title: "Reports", copy: "A clear read on activity", detail: "Explore indicators from the demo schedule.",
        body: '<div class="prd-rp" aria-hidden="true"><div class="prd-rp-kpis"><div><small>Bookings this week</small><b>15</b></div><div><small>Est. revenue</small><b>$5,400</b></div><div><small>New · Nov</small><b>2</b></div><div><small>Occupancy</small><b>59%</b></div></div><div class="prd-rp-box"><h6>Bookings per day<span>15 this week</span></h6><div class="prd-rp-days"><span class="prd-rp-day"><b>3</b><s class="tr"><s class="fl" style="height:100%"></s></s><em>L</em></span><span class="prd-rp-day"><b>3</b><s class="tr"><s class="fl" style="height:100%"></s></s><em>M</em></span><span class="prd-rp-day"><b>2</b><s class="tr"><s class="fl" style="height:67%"></s></s><em>M</em></span><span class="prd-rp-day on"><b>3</b><s class="tr"><s class="fl" style="height:100%"></s></s><em>J</em></span><span class="prd-rp-day"><b>3</b><s class="tr"><s class="fl" style="height:100%"></s></s><em>V</em></span><span class="prd-rp-day"><b>1</b><s class="tr"><s class="fl" style="height:33%"></s></s><em>S</em></span><span class="prd-rp-day"><b>0</b><s class="tr"><s class="fl" style="height:5%"></s></s><em>D</em></span></div></div><div class="prd-rp-box"><h6>Bookings per service<span>3 services</span></h6><div class="prd-rp-row c-con"><span class="rl"><i></i>General consultation</span><span class="rt"><s style="width:100%"></s></span><b>6</b></div><div class="prd-rp-row c-lim"><span class="rl"><i></i>Dental cleaning</span><span class="rt"><s style="width:83%"></s></span><b>5</b></div><div class="prd-rp-row c-bla"><span class="rl"><i></i>Whitening</span><span class="rt"><s style="width:67%"></s></span><b>4</b></div></div></div>' },
      recordatorios: { title: "Reminders", copy: "Fewer no-shows, without calling one by one", detail: "Aria sends the reminder on WhatsApp and confirms or reschedules in the chat.", note: "Illustrative view · coming soon", device: true,
        body: '<div class="ip" aria-hidden="true"><span class="ip-b l b1"></span><span class="ip-b l b2"></span><span class="ip-b l b3"></span><span class="ip-b r b4"></span><div class="ip-screen"><div class="ip-di"><span class="ip-cam"></span></div><div class="ip-fade" aria-hidden="true"></div><div class="ip-status"><span>{T}</span><span class="ip-sys"><svg width="17" height="11" viewBox="0 0 17 11" aria-label="Signal"><rect x="0" y="7" width="3" height="4" rx=".9"/><rect x="4.65" y="5" width="3" height="6" rx=".9"/><rect x="9.3" y="2.5" width="3" height="8.5" rx=".9"/><rect x="13.95" y="0" width="3" height="11" rx=".9"/></svg><svg width="15" height="11" viewBox="0 0 15 11" aria-label="Wi-Fi" stroke="currentColor" stroke-width=".5" stroke-linejoin="round"><path d="M7.5 10.8 5.167 8.467A3.3 3.3 0 0 1 9.833 8.467Z"/><path d="M2.48 5.78A7.1 7.1 0 0 1 12.52 5.78L10.965 7.335A4.9 4.9 0 0 0 4.035 7.335Z"/><path d="M.146 3.446A10.4 10.4 0 0 1 14.854 3.446L13.581 4.719A8.6 8.6 0 0 0 1.419 4.719Z"/></svg><span class="ip-bat" aria-label="Battery 79%"><span class="ip-bat-body"><span class="ip-bat-lvl"></span><span class="ip-bat-n">79</span></span><span class="ip-bat-cap"></span></span></span></div><div class="wa-nav"><span class="wa-btn wa-lg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></span><span class="wa-who wa-lg"><span class="wa-ava">CS</span><span><b>Sonrisa Clinic</b><small>Business account</small></span></span><span class="wa-calls wa-lg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="13" height="12" rx="3"/><path d="m15 10 6-3.5v11L15 14"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg></span></div><div class="wa-body"><span class="wa-date wa-lg">Today</span><div class="wa-card"><div class="wa-bub in">Hi Carolina 👋 A reminder for your appointment:<br><b>Dental cleaning</b>· tomorrow at<b>10:00</b>with Dr. Ana Rivas.<span class="wa-meta">{T1}</span></div><button type="button" tabindex="-1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>Confirm</button><button type="button" tabindex="-1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>Reschedule</button></div><div class="wa-bub out">Confirm<span class="wa-meta">{T2} <span class="wa-tick">✓✓</span></span></div><div class="wa-bub in">Done! Your appointment is confirmed. See you soon 🦷<span class="wa-meta">{T2}</span></div></div><div class="wa-compose"><span class="wa-btn wa-lg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span><span class="wa-field wa-lg"><span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.5V7a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h5.5z"/><path d="M21 12.5 12.5 21v-4.5a4 4 0 0 1 4-4z"/></svg></span><span class="wa-btn wa-cam wa-lg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/></svg></span><span class="wa-mic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/></svg></span></div></div></div>' },
      pagos: { title: "Payments and deposits", copy: "Secure the slot with a deposit", detail: "The client pays a deposit when booking; it's deducted from the service total.", note: "Illustrative view · coming soon",
        body: '<div class="prd-bk prd-pay-wrap" aria-hidden="true"><div class="prd-bk-head"><span class="prd-bk-logo">CS</span><span class="prd-bk-biz"><b>Sonrisa Clinic</b><small>Confirm and book</small></span></div><div class="prd-bk-prog"><i class="on"></i><i class="on"></i><i class="on"></i></div><div class="prd-bk-step">Step 3 of 3 · Deposit</div><div class="pay-ticket"><div class="pay-trow"><span>Service</span><b>Dental cleaning</b></div><div class="pay-trow"><span>Professional</span><b>Dr. Ana Rivas</b></div><div class="pay-trow"><span>Date and time</span><b>Tomorrow · 10:00 AM</b></div></div><div class="pay-amt"><div><span>Service total</span><b>$90</b></div><div class="main"><span>Deposit to book</span><b>$30</b></div><div class="sub"><span>Balance at the visit</span><b>$60</b></div></div><span class="pay-lbl">Pay with</span><div class="pay-methods"><span class="pay-m on"><img src="/assets/brands/visa.svg" alt="Visa"></span><span class="pay-m"><img src="/assets/brands/mastercard.svg" alt="Mastercard"></span><span class="pay-m"><img src="/assets/brands/amex.svg" alt="American Express"></span></div><div class="prd-bk-bar"><span class="prd-bk-sel"><b>Deposit · $30</b><small>Deducted from the total</small></span><button type="button" tabindex="-1">Pay deposit</button></div></div>' },
    };
    const tabs = $$("#prd-tabs button"), screen = $("#prd-screen"), title = $("#prd-screen-title"),
      body = $("#prd-screen-body"), ctitle = $("#prd-copy-title"), cdetail = $("#prd-copy-detail");
    if (!tabs.length) return;
    // Cada pestaña resalta su tarjeta en la lista de la derecha.
    const FEAT = { agenda: "agenda", reservas: "reservas", gestion: "equipo", reportes: "reportes", recordatorios: "automatizaciones", pagos: "pagos" };
    const feats = $$(".prd-feature-list .prd-feature");
    const markFeature = (id) => feats.forEach((f) => f.classList.toggle("on", f.id === FEAT[id]));
    markFeature("agenda");
    const win = screen.closest(".prd-window");
    const note = $(".prd-demo-note", screen.closest(".prd-preview"));
    const baseNote = note ? note.textContent : "";
    // Hora real del visitante en el teléfono: barra de estado y mensajes (8 y 7 min antes).
    const hhmm = (d) => String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    const withTime = (html) => {
      const now = new Date();
      const ago = (min) => hhmm(new Date(now.getTime() - min * 60000));
      return html.split("{T}").join(hhmm(now)).split("{T1}").join(ago(8)).split("{T2}").join(ago(7));
    };
    tabs.forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.view, v = VIEWS[id];
      if (!v) return;
      tabs.forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
      screen.className = "prd-screen prd-screen-" + id;
      if (win) win.classList.toggle("is-device", !!v.device);
      title.textContent = __bz(v.title); body.innerHTML = withTime(__bz(v.body));
      ctitle.innerHTML = ariaHL(v.copy); cdetail.innerHTML = ariaHL(v.detail);
      if (note) note.textContent = v.note || baseNote;
      markFeature(id);
    }));
  })();
})();

/* ───────────── Cookie banner (consent) ───────────── */
(function () {
  var KEY = 'orah-cookie-consent';
  var TXT = 'We use essential cookies and, with your permission, analytics cookies to improve your experience. Read our <a href="/en/privacidad/">Privacy Policy</a>.';
  var ACC = 'Accept', DEC = 'Decline', ARIA = 'Cookie consent';
  var banner;
  function consent(ok) { try { localStorage.setItem(KEY, ok ? 'accepted' : 'declined'); } catch (e) {} if (typeof window.orahSetAnalyticsConsent === 'function') window.orahSetAnalyticsConsent(ok); if (banner) banner.classList.remove('visible'); }
  function reopen() { if (banner) banner.classList.add('visible'); }
  function init() {
    banner = document.createElement('div');
    banner.id = 'cookie-banner'; banner.className = 'cookie-banner';
    banner.setAttribute('role', 'region'); banner.setAttribute('aria-label', ARIA);
    banner.innerHTML = '<p class="cookie-text">' + TXT + '</p><div class="cookie-actions"><button type="button" class="cookie-btn cookie-btn-decline" id="cookie-decline">' + DEC + '</button><button type="button" class="cookie-btn cookie-btn-accept" id="cookie-accept">' + ACC + '</button></div>';
    document.body.appendChild(banner);
    banner.querySelector('#cookie-accept').addEventListener('click', function () { consent(true); });
    banner.querySelector('#cookie-decline').addEventListener('click', function () { consent(false); });
    document.querySelectorAll('[data-cookie-settings]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); reopen(); }); });
    var c = null; try { c = localStorage.getItem(KEY); } catch (e) {}
    if (!c) setTimeout(function () { banner.classList.add('visible'); }, 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ===== Contacto por pais: Instagram y correo segun el pais del visitante ===== */
(function () {
  var C = {'CL': ['orah.chile', 'chile'], 'AR': ['orah.argentina', 'argentina'], 'CO': ['orah.colombia', 'colombia'], 'VE': ['orah.venezuela', 'venezuela'], 'PA': ['orah.panama', 'panama'], 'MX': ['orah.mexico', 'mexico'], 'US': ['orah.estadosunidos', 'usa'], 'BR': ['orah.brasil', 'brasil'], 'PE': ['orah.peru', 'peru'], 'UY': ['orah.uruguay', 'uruguay'], 'DO': ['orah.republicadominicana', 'dominicana']};
  var DEF = { 'es': 'CL', 'en': 'US', 'pt-BR': 'BR' };
  function apply(code) {
    var c = C[code] || C[DEF[document.documentElement.lang] || 'CL'];
    var ig = 'https://www.instagram.com/' + c[0] + '/';
    var mail = c[1] + '@useorah.com';
    document.querySelectorAll('[data-orah-ig]').forEach(function (a) { a.href = ig; });
    document.querySelectorAll('[data-orah-mail]').forEach(function (a) { a.href = 'mailto:' + mail; });
  }
  window.orahApplyCountry = apply;
  if (!document.querySelector('[data-orah-ig],[data-orah-mail]')) return;
  if (typeof fetch !== 'function') return;
  fetch('/cdn-cgi/trace', { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
    var m = /(?:^|\n)loc=([A-Z]{2})/.exec(t || '');
    if (m && C[m[1]]) apply(m[1]);
  }).catch(function () {});
})();

/* ===== Sugerencia de idioma: segun el idioma del navegador; nunca redirige ===== */
(function () {
  var KEY = 'orah-lang-choice';
  var T = {
    'es': { t: 'Este sitio también está en español.', b: 'Ver en español', x: 'Cerrar' },
    'en': { t: 'This site is also available in English.', b: 'View in English', x: 'Close' },
    'pt-br': { t: 'Este site também está em português.', b: 'Ver em português', x: 'Fechar' }
  };
  var page = (document.documentElement.lang || 'es').toLowerCase();
  function choose(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  // Elegir idioma en el selector cuenta como decision.
  document.querySelectorAll('#mm-langsw a[hreflang]').forEach(function (a) {
    a.addEventListener('click', function () { choose(a.getAttribute('hreflang')); });
  });
  var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) return;
  if (/\/404(\.html)?$/.test(location.pathname)) return;
  var forced = window.__orahNavLang;
  var langs = forced ? [forced] : (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']);
  var want = null;
  for (var i = 0; i < langs.length; i++) {
    var l = String(langs[i]).toLowerCase();
    var k = l.indexOf('pt') === 0 ? 'pt-br' : l.indexOf('en') === 0 ? 'en' : l.indexOf('es') === 0 ? 'es' : null;
    if (k) { want = k; break; }
  }
  if (!want || want === page) return;
  var alt = document.querySelector('link[rel="alternate"][hreflang="' + want + '"]');
  if (!alt) return;
  var href = new URL(alt.getAttribute('href'), location.href); href = href.pathname + location.hash;
  var tx = T[want];
  var el = document.createElement('div');
  el.className = 'lang-hint'; el.setAttribute('role', 'region'); el.setAttribute('aria-label', tx.t); el.lang = want === 'pt-br' ? 'pt-BR' : want;
  el.innerHTML = '<svg class="lang-hint-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.8 3.9 6 3.9 9.5S14.6 18.7 12 21.5C9.4 18.7 8.1 15.5 8.1 12S9.4 5.3 12 2.5z"/></svg>'
    + '<p class="lang-hint-t">' + tx.t + '</p>'
    + '<a class="lang-hint-go" href="' + href + '" hreflang="' + want + '">' + tx.b + '</a>'
    + '<button type="button" class="lang-hint-x" aria-label="' + tx.x + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
  function hide() { el.classList.remove('visible'); setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 320); }
  el.querySelector('.lang-hint-go').addEventListener('click', function () { choose(want); });
  el.querySelector('.lang-hint-x').addEventListener('click', function () { choose(page); hide(); });
  document.body.appendChild(el);
  // Alinear la tarjeta a pixeles fisicos (pantallas escaladas 125/150 %): evita texto borroso.
  function snap() {
    el.style.right = ''; el.style.top = ''; el.style.width = '';
    var d = window.devicePixelRatio || 1, cs = getComputedStyle(el);
    el.style.width = Math.ceil(el.getBoundingClientRect().width) + 'px';
    var t = el.querySelector('.lang-hint-t').getBoundingClientRect();
    var fx = t.left * d - Math.round(t.left * d), fy = t.top * d - Math.round(t.top * d);
    el.style.right = (parseFloat(cs.right) + fx / d) + 'px';
    el.style.top = (parseFloat(cs.top) - fy / d) + 'px';
  }
  snap();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(snap);
  window.addEventListener('resize', snap);
  setTimeout(function () { el.classList.add('visible'); }, 700);
})();
