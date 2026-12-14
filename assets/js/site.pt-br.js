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
      { eyebrow: "Agendamento, em movimento",
        lines: [{ t: "Reservas" }, { t: "que se preenchem", st: true }, { t: "sozinhas,", st: true }, { t: "com ", ac: "Orah" }],
        desc: "A Orah transforma sua disponibilidade em reservas confirmadas: sem ligações, sem planilhas, sem horários perdidos." },
      { eyebrow: "Sua agenda, sempre aberta",
        lines: [{ t: "Seus clientes" }, { t: "reservam", st: true }, { t: "quando", st: true }, { t: "quiserem" }],
        desc: "Uma página pública para reservar a qualquer hora, pelo celular e em segundos." },
      { eyebrow: "Menos faltas",
        lines: [{ t: "Menos" }, { t: "faltas,", st: true }, { t: "mais", st: true }, { t: "ocupação" }],
        desc: "Lembretes pelo WhatsApp e confirmações automáticas que preenchem sua semana." },
      { eyebrow: "Para qualquer segmento",
        lines: [{ t: "Um motor" }, { t: "de reservas", st: true }, { t: "para todo o", st: true }, { t: "tu ", ac: "negócio" }],
        desc: "Clínicas, estética, hospedagens e mais. Uma só plataforma, com a cara da sua marca." },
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
    { id: "producto", label: "Produto", pk: "A plataforma",
      primary: [
        { t: "Reserva multicanal com Aria", href: "/pt-br/producto/#aria" },
        { t: "O que inclui hoje", href: "/pt-br/producto/#capacidades" },
        { t: "Em breve", href: "/pt-br/producto/#roadmap" }],
      sk: "Comece", secondary: [{ t: "Ver como funciona", href: "/pt-br/producto/", arrow: true }] },
    { id: "rubros", label: "Segmentos", pk: "Para quem",
      primary: [{ t: "Clínicas e consultórios odontológicos", href: "/pt-br/rubros/clinicas-dentales/" }, { t: "Beleza e estética", href: "/pt-br/rubros/belleza-estetica/" }],
      sk: "Seu segmento não está aqui?", secondary: [{ t: "Vamos conversar", href: "/pt-br/#contacto", arrow: true }] },
    { id: "precios", label: "Preços", pk: "Planos",
      primary: [{ t: "Ver planos", href: "/pt-br/#precios" }, { t: "Comparar planos", href: "/pt-br/#comparar" }],
      sk: "", secondary: [] },
    { id: "recursos", label: "Recursos", pk: "Aprenda",
      primary: [{ t: "Guias", href: "/pt-br/guias/" }, { t: "Central de ajuda", href: "/pt-br/ayuda/" }, { t: "Casos de sucesso", href: "/pt-br/#contacto" }],
      sk: "Suporte", secondary: [{ t: "Contato", href: "/pt-br/#contacto", arrow: true }] },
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
        : '<div class="mm-empty">Sem resultados</div>';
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
    const __bpairs = (document.documentElement.dataset.demo === "belleza") ? [["<span>Sinal para reservar</span><b>R$ 50</b></div><div class=\"sub\"><span>Saldo no atendimento</span><b>R$ 120</b>", "<span>Sinal para reservar</span><b>R$ 25</b></div><div class=\"sub\"><span>Saldo no atendimento</span><b>R$ 50</b>"], ["Anticipo · $10.000", "Anticipo · $5.000"], ["<span>Profissional</span><b>Dra. Ana Rivas</b>", "<span>Profissional</span><b>Valentina Mora</b>"], ["<span class=\"wa-ava\">CS</span><span><b>Clínica Sorriso</b>", "<span class=\"wa-ava\">CB</span><span><b>Seu centro de beleza</b>"], ["Hola Ana 👋", "Hola Fernanda 👋"], ["mañana a las <b>10:00</b> con la Dra. Ana Rivas.", "mañana a las <b>10:00</b> con Valentina Mora."], ["Te esperamos 🦷", "Te esperamos ✨"], ["<i class=\"c-con\">Consulta</i><i class=\"c-lim\">Limpeza</i><i class=\"c-bla\">Clareamento</i>", "<i class=\"c-con\">Corte</i><i class=\"c-con\">Escova</i><i class=\"c-endo\">Cor</i>"], ["<i class=\"c-con\">Consulta</i><i class=\"c-lim\">Limpeza</i><i class=\"c-endo\">Endodontia</i>", "<i class=\"c-lim\">Manicure</i><i class=\"c-lim\">Pedicure</i><i class=\"c-lim\">Nail art</i>"], ["<i class=\"c-orto\">Ortodontia</i><i class=\"c-orto\">Controle ortodôntico</i>", "<i class=\"c-bla\">Lifting de cílios</i><i class=\"c-orto\">Design de sobrancelhas</i>"], ["Clínica Dental Sonrisa", "Tu centro de belleza"], ["<span>Clínica Sorriso</span>", "<span>Seu centro de beleza</span>"], ["<span class=\"prd-bk-logo\">CS</span>", "<span class=\"prd-bk-logo\">CB</span>"], ["Consulta general", "Corte y peinado"], ["Limpieza dental", "Manicure"], ["Blanqueamiento", "Lifting de pestañas"], ["<small>Avaliação e diagnóstico</small>", "<small>Lavagem, corte e escova</small>"], ["<small>Profilaxia e raspagem</small>", "<small>Esmaltação em gel</small>"], ["<small>Sessão na clínica</small>", "<small>Inclui coloração</small>"], ["<span class=\"on\">Todos</span><span>Consultas</span><span>Limpeza</span><span>Estética</span>", "<span class=\"on\">Todos</span><span>Cabelo</span><span>Unhas</span><span>Cílios e sobrancelhas</span>"], ["$25.000", "$18.000"], ["$35.000", "$15.000"], ["$120.000", "$25.000"], ["$805.000", "$283.000"], ["<i class=\"av\">AR</i>Dra. Ana Rivas", "<i class=\"av\">CR</i>Camila Reyes"], ["<i class=\"av alt\">LF</i>Dr. Luis Fuentes", "<i class=\"av alt\">VM</i>Valentina Mora"], ["<span class=\"prd-avatar\">AR</span>", "<span class=\"prd-avatar\">CR</span>"], ["<span class=\"prd-avatar alt\">LF</span>", "<span class=\"prd-avatar alt\">VM</span>"], ["<span class=\"prd-avatar alt2\">PS</span>", "<span class=\"prd-avatar alt2\">JP</span>"], ["<b>Dra. Ana Rivas</b><small>Odontologia geral · Sala 1</small>", "<b>Camila Reyes</b><small>Cabeleireira · Estação 1</small>"], ["<b>Dr. Luis Fuentes</b><small>Endodontista · Sala 2</small>", "<b>Valentina Mora</b><small>Manicure · Estação 2</small>"], ["<b>Dra. Paula Soto</b><small>Ortodontista · Sala 3</small>", "<b>Josefa Paz</b><small>Lash designer · Estação 3</small>"], ["3 profesionales · 3 boxes", "3 profesionales · 3 estaciones"]] : null;
    const __bz = (s) => { if (!__bpairs || s == null) return s; for (var i=0;i<__bpairs.length;i++) s = s.split(__bpairs[i][0]).join(__bpairs[i][1]); return s; };
    const VIEWS = {
      agenda: { title: "Agenda", copy: "Sua semana, num piscar de olhos", detail: "Reservas organizadas por dia e profissional.",
        body: '<div class="prd-ag" aria-hidden="true"><aside class="prd-ag-side"><div class="prd-ag-month">Novembro<small>2026</small></div><div class="prd-ag-grp"><h5>Serviços<span>Esta semana</span></h5><div class="prd-ag-row"><i class="sq c-con"></i>Consulta geral<b>6</b></div><div class="prd-ag-row"><i class="sq c-lim"></i>Limpeza dental<b>5</b></div><div class="prd-ag-row"><i class="sq c-bla"></i>Clareamento<b>4</b></div></div><div class="prd-ag-grp"><h5>Profissionais</h5><div class="prd-ag-row"><i class="av">AR</i>Dra. Ana Rivas<b>10</b></div><div class="prd-ag-row"><i class="av alt">LF</i>Dr. Luis Fuentes<b>5</b></div></div></aside><div class="prd-ag-cal"><div class="prd-ag-wkh"><span></span><span>Seg 23</span><span>Ter 24</span><span>Qua 25</span><span class="on">Qui 26</span><span>Sex 27</span></div><div class="prd-ag-grid"><span class="todaycol" style="grid-column:5;grid-row:1/4"></span><span class="hr" style="grid-row:1">09</span><span class="hr" style="grid-row:2">11</span><span class="hr" style="grid-row:3">13</span><span class="ev c-lim" style="grid-column:2;grid-row:1">09:00</span><span class="ev c-con" style="grid-column:2;grid-row:2">11:00</span><span class="ev c-con" style="grid-column:3;grid-row:1">08:30</span><span class="ev c-lim" style="grid-column:3;grid-row:2">10:00</span><span class="ev c-bla" style="grid-column:4;grid-row:2">09:30</span><span class="ev c-bla" style="grid-column:5;grid-row:1">08:00</span><span class="ev c-con" style="grid-column:5;grid-row:3">12:00</span><span class="ev c-lim" style="grid-column:6;grid-row:1">10:00</span><span class="ev c-bla" style="grid-column:6;grid-row:2">11:00</span></div></div></div>' },
      reservas: { title: "Reservas online", copy: "Uma página para reservar", detail: "Seus clientes escolhem um serviço e um horário disponível.",
        body: '<div class="prd-bk" aria-hidden="true"><div class="prd-bk-head"><span class="prd-bk-logo">CS</span><span class="prd-bk-biz"><b>Clínica Sorriso</b><small>Aberto hoje · fecha às 17:00</small></span></div><div class="prd-bk-prog"><i class="on"></i><i></i><i></i></div><div class="prd-bk-step">Passo 1 de 3</div><strong class="prd-bk-q">Do que você precisa?</strong><div class="prd-bk-chips"><span class="on">Todos</span><span>Consultas</span><span>Limpeza</span><span>Estética</span></div><div class="prd-bk-svc"><span class="prd-bk-dur">30<small>min</small></span><span class="prd-bk-nm"><b>Consulta geral</b><small>Avaliação e diagnóstico</small></span><span class="prd-bk-pr">R$ 120</span></div><div class="prd-bk-svc sel"><span class="prd-bk-dur">45<small>min</small></span><span class="prd-bk-nm"><b>Limpeza dental</b><small>Profilaxia e raspagem</small></span><span class="prd-bk-pr">R$ 180</span><em class="prd-bk-ck">✓</em></div><div class="prd-bk-svc"><span class="prd-bk-dur">60<small>min</small></span><span class="prd-bk-nm"><b>Clareamento</b><small>Sessão na clínica</small></span><span class="prd-bk-pr">R$ 400</span></div><div class="prd-bk-bar"><span class="prd-bk-sel"><b>Limpeza dental</b><small>45 min · $35.000</small></span><button type="button" tabindex="-1">Continuar</button></div></div>' },
      gestion: { title: "Gestão", copy: "Serviços e equipe conectados", detail: "Veja quem atende e o que seu negócio oferece.",
        body: '<div class="prd-tm" aria-hidden="true"><div class="prd-tm-head"><b>Equipe</b><small>3 profissionais · 3 salas</small></div><div class="prd-tm-card"><span class="prd-avatar">AR</span><span class="prd-tm-info"><b>Dra. Ana Rivas</b><small>Odontologia geral · Sala 1</small><span class="prd-tm-chips"><i class="c-con">Consulta</i><i class="c-lim">Limpeza</i><i class="c-bla">Clareamento</i></span></span><span class="prd-tm-n"><b>9</b><small>esta semana</small></span></div><div class="prd-tm-card"><span class="prd-avatar alt">LF</span><span class="prd-tm-info"><b>Dr. Luis Fuentes</b><small>Endodontista · Sala 2</small><span class="prd-tm-chips"><i class="c-con">Consulta</i><i class="c-lim">Limpeza</i><i class="c-endo">Endodontia</i></span></span><span class="prd-tm-n"><b>5</b><small>esta semana</small></span></div><div class="prd-tm-card"><span class="prd-avatar alt2">PS</span><span class="prd-tm-info"><b>Dra. Paula Soto</b><small>Ortodontista · Sala 3</small><span class="prd-tm-chips"><i class="c-orto">Ortodontia</i><i class="c-orto">Controle ortodôntico</i></span></span><span class="prd-tm-n"><b>3</b><small>esta semana</small></span></div></div>' },
      reportes: { title: "Relatórios", copy: "Uma leitura clara da atividade", detail: "Explore indicadores da agenda de demonstração.",
        body: '<div class="prd-rp" aria-hidden="true"><div class="prd-rp-kpis"><div><small>Reservas na semana</small><b>15</b></div><div><small>Receita est.</small><b>R$ 12.500</b></div><div><small>Novos · nov</small><b>2</b></div><div><small>Ocupação</small><b>59%</b></div></div><div class="prd-rp-box"><h6>Reservas por dia<span>15 esta semana</span></h6><div class="prd-rp-days"><span class="prd-rp-day"><b>3</b><s class="tr"><s class="fl" style="height:100%"></s></s><em>L</em></span><span class="prd-rp-day"><b>3</b><s class="tr"><s class="fl" style="height:100%"></s></s><em>M</em></span><span class="prd-rp-day"><b>2</b><s class="tr"><s class="fl" style="height:67%"></s></s><em>M</em></span><span class="prd-rp-day on"><b>3</b><s class="tr"><s class="fl" style="height:100%"></s></s><em>J</em></span><span class="prd-rp-day"><b>3</b><s class="tr"><s class="fl" style="height:100%"></s></s><em>V</em></span><span class="prd-rp-day"><b>1</b><s class="tr"><s class="fl" style="height:33%"></s></s><em>S</em></span><span class="prd-rp-day"><b>0</b><s class="tr"><s class="fl" style="height:5%"></s></s><em>D</em></span></div></div><div class="prd-rp-box"><h6>Reservas por serviço<span>3 serviços</span></h6><div class="prd-rp-row c-con"><span class="rl"><i></i>Consulta geral</span><span class="rt"><s style="width:100%"></s></span><b>6</b></div><div class="prd-rp-row c-lim"><span class="rl"><i></i>Limpeza dental</span><span class="rt"><s style="width:83%"></s></span><b>5</b></div><div class="prd-rp-row c-bla"><span class="rl"><i></i>Clareamento</span><span class="rt"><s style="width:67%"></s></span><b>4</b></div></div></div>' },
      recordatorios: { title: "Lembretes", copy: "Menos faltas, sem ligar um por um", detail: "A Aria envia o lembrete pelo WhatsApp e confirma ou reagenda no chat.", note: "Visão ilustrativa · em breve", device: true,
        body: '<div class="ip" aria-hidden="true"><span class="ip-b l b1"></span><span class="ip-b l b2"></span><span class="ip-b l b3"></span><span class="ip-b r b4"></span><div class="ip-screen"><div class="ip-di"><span class="ip-cam"></span></div><div class="ip-fade" aria-hidden="true"></div><div class="ip-status"><span>{T}</span><span class="ip-sys"><svg width="17" height="11" viewBox="0 0 17 11" aria-label="Sinal"><rect x="0" y="7" width="3" height="4" rx=".9"/><rect x="4.65" y="5" width="3" height="6" rx=".9"/><rect x="9.3" y="2.5" width="3" height="8.5" rx=".9"/><rect x="13.95" y="0" width="3" height="11" rx=".9"/></svg><svg width="15" height="11" viewBox="0 0 15 11" aria-label="Wi-Fi" stroke="currentColor" stroke-width=".5" stroke-linejoin="round"><path d="M7.5 10.8 5.167 8.467A3.3 3.3 0 0 1 9.833 8.467Z"/><path d="M2.48 5.78A7.1 7.1 0 0 1 12.52 5.78L10.965 7.335A4.9 4.9 0 0 0 4.035 7.335Z"/><path d="M.146 3.446A10.4 10.4 0 0 1 14.854 3.446L13.581 4.719A8.6 8.6 0 0 0 1.419 4.719Z"/></svg><span class="ip-bat" aria-label="Bateria 79%"><span class="ip-bat-body"><span class="ip-bat-lvl"></span><span class="ip-bat-n">79</span></span><span class="ip-bat-cap"></span></span></span></div><div class="wa-nav"><span class="wa-btn wa-lg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></span><span class="wa-who wa-lg"><span class="wa-ava">CS</span><span><b>Clínica Sorriso</b><small>Conta comercial</small></span></span><span class="wa-calls wa-lg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="13" height="12" rx="3"/><path d="m15 10 6-3.5v11L15 14"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg></span></div><div class="wa-body"><span class="wa-date wa-lg">Hoje</span><div class="wa-card"><div class="wa-bub in">Oi Carolina 👋 Lembrete do seu horário:<br><b>Limpeza dental</b>· amanhã às<b>10:00</b>com a Dra. Ana Rivas.<span class="wa-meta">{T1}</span></div><button type="button" tabindex="-1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>Confirmar</button><button type="button" tabindex="-1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>Reagendar</button></div><div class="wa-bub out">Confirmar<span class="wa-meta">{T2} <span class="wa-tick">✓✓</span></span></div><div class="wa-bub in">Pronto! Seu horário está confirmado. Até breve 🦷<span class="wa-meta">{T2}</span></div></div><div class="wa-compose"><span class="wa-btn wa-lg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span><span class="wa-field wa-lg"><span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.5V7a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h5.5z"/><path d="M21 12.5 12.5 21v-4.5a4 4 0 0 1 4-4z"/></svg></span><span class="wa-btn wa-cam wa-lg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/></svg></span><span class="wa-mic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/></svg></span></div></div></div>' },
      pagos: { title: "Pagamentos e sinais", copy: "Garanta o horário com um sinal", detail: "O cliente paga um sinal ao reservar; ele é descontado do total do serviço.", note: "Visão ilustrativa · em breve",
        body: '<div class="prd-bk prd-pay-wrap" aria-hidden="true"><div class="prd-bk-head"><span class="prd-bk-logo">CS</span><span class="prd-bk-biz"><b>Clínica Sorriso</b><small>Confirmar e reservar</small></span></div><div class="prd-bk-prog"><i class="on"></i><i class="on"></i><i class="on"></i></div><div class="prd-bk-step">Passo 3 de 3 · Sinal</div><div class="pay-ticket"><div class="pay-trow"><span>Serviço</span><b>Limpeza dental</b></div><div class="pay-trow"><span>Profissional</span><b>Dra. Ana Rivas</b></div><div class="pay-trow"><span>Data e hora</span><b>Amanhã · 10:00</b></div></div><div class="pay-amt"><div><span>Total do serviço</span><b>R$ 180</b></div><div class="main"><span>Sinal para reservar</span><b>R$ 50</b></div><div class="sub"><span>Saldo no atendimento</span><b>R$ 120</b></div></div><span class="pay-lbl">Pague com</span><div class="pay-methods"><span class="pay-m on"><img src="/assets/brands/visa.svg" alt="Visa"></span><span class="pay-m"><img src="/assets/brands/mastercard.svg" alt="Mastercard"></span><span class="pay-m"><img src="/assets/brands/amex.svg" alt="American Express"></span></div><div class="prd-bk-bar"><span class="prd-bk-sel"><b>Sinal · R$ 50</b><small>Descontado do total</small></span><button type="button" tabindex="-1">Pagar sinal</button></div></div>' },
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

/* ───────────── Cookie banner (consentimento) ───────────── */
(function () {
  var KEY = 'orah-cookie-consent';
  var TXT = 'Usamos cookies essenciais e, com sua permissão, de análise para melhorar sua experiência. Leia nossa <a href="/pt-br/privacidad/">Política de Privacidade</a>.';
  var ACC = 'Aceitar', DEC = 'Recusar', ARIA = 'Consentimento de cookies';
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
