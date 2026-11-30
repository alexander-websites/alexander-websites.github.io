(function () {
  // Menu a foglio
  const sheet = document.querySelector(".sheet"), openBtn = document.querySelector(".menu-btn"), closeBtn = document.querySelector(".sheet-close");
  const setSheet = (o) => { if (!sheet) return; sheet.classList.toggle("open", o); document.body.classList.toggle("locked", o); if (openBtn) openBtn.setAttribute("aria-expanded", o); };
  if (openBtn) openBtn.addEventListener("click", () => setSheet(true));
  if (closeBtn) closeBtn.addEventListener("click", () => setSheet(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setSheet(false); });
  document.querySelectorAll(".sheet nav a").forEach((a) => a.addEventListener("click", () => setSheet(false)));

  // Orari (0 = domenica)
  const HOURS = { 0: "12:00-16:30,19:15-22:30", 1: "", 2: "", 3: "", 4: "", 5: "19:30-23:30", 6: "19:30-23:00" };
  const now = new Date(), day = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
  const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const open = (HOURS[day] || "").split(",").filter(Boolean).some((r) => { const [a, b] = r.split("-"); return mins >= toMin(a) && mins < toMin(b); });
  const msg = open ? "Aperto adesso" : (day >= 1 && day <= 4 ? "Oggi chiuso · ci vediamo venerdì sera" : "Ora chiuso · guarda gli orari");
  document.querySelectorAll(".js-open").forEach((el) => { el.classList.toggle("closed", !open); const t = el.querySelector(".txt"); if (t) t.textContent = msg; });
  document.querySelectorAll(".hours tr[data-day]").forEach((tr) => { if (Number(tr.dataset.day) === day) tr.classList.add("today"); });
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = now.getFullYear()));

  // Disegno a penna: lunghezza dei tratti
  document.querySelectorAll(".ink path").forEach((p) => { p.setAttribute("pathLength", "1"); });

  // Panorama che scorre con lo scroll
  const pano = document.querySelector(".pano-track");
  if (pano && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const sec = pano.parentElement;
    let ticking = false;
    const move = () => {
      const r = sec.getBoundingClientRect(), vh = innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const max = Math.max(0, pano.scrollWidth - sec.clientWidth);
      pano.style.transform = "translate3d(" + (-p * max).toFixed(1) + "px,0,0)";
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
    addEventListener("resize", move);
    pano.querySelectorAll("img").forEach((i) => i.addEventListener("load", move));
    move();
  }

  // Menu: italiano / english
  const langBtns = document.querySelectorAll(".lang button");
  langBtns.forEach((b) => b.addEventListener("click", () => {
    const en = b.dataset.lang === "en";
    document.body.classList.toggle("en", en);
    document.documentElement.lang = en ? "en" : "it";
    langBtns.forEach((x) => x.classList.toggle("on", x === b));
    try { localStorage.setItem("mv-lang", en ? "en" : "it"); } catch (e) {}
  }));
  try { if (localStorage.getItem("mv-lang") === "en") { const b = document.querySelector('.lang button[data-lang="en"]'); if (b) b.click(); } } catch (e) {}

  // Menu: categoria attiva
  const tabs = document.querySelectorAll(".cat-nav a");
  if (tabs.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((en) => en.forEach((x) => {
      if (x.isIntersecting) tabs.forEach((t) => { const on = t.getAttribute("href") === "#" + x.target.id; t.classList.toggle("on", on); if (on) t.scrollIntoView({ block: "nearest", inline: "center" }); });
    }), { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll(".menu-sheet[id]").forEach((s) => io.observe(s));
  }

  // Galleria
  const figs = [...document.querySelectorAll(".masonry figure")];
  document.querySelectorAll(".filters button").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach((x) => x.classList.toggle("on", x === b));
    figs.forEach((f) => f.classList.toggle("hide", b.dataset.f !== "all" && f.dataset.cat !== b.dataset.f));
  }));
  const lb = document.querySelector(".lightbox");
  if (lb) {
    const img = lb.querySelector("img"), cap = lb.querySelector("p"); let idx = 0;
    const vis = () => figs.filter((f) => !f.classList.contains("hide"));
    const show = (i) => { const v = vis(); idx = (i + v.length) % v.length; const f = v[idx]; img.src = f.querySelector("img").src; cap.textContent = f.querySelector("img").alt; lb.classList.add("open"); document.body.classList.add("locked"); };
    const hide = () => { lb.classList.remove("open"); document.body.classList.remove("locked"); };
    figs.forEach((f) => f.addEventListener("click", () => show(vis().indexOf(f))));
    lb.querySelector(".lb-close").onclick = hide;
    lb.querySelector(".lb-prev").onclick = (e) => { e.stopPropagation(); show(idx - 1); };
    lb.querySelector(".lb-next").onclick = (e) => { e.stopPropagation(); show(idx + 1); };
    lb.addEventListener("click", (e) => { if (e.target === lb) hide(); });
    let sx = 0;
    lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); });
    document.addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "Escape") hide(); if (e.key === "ArrowRight") show(idx + 1); if (e.key === "ArrowLeft") show(idx - 1); });
  }

  // Comparsa allo scroll
  const rv = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    const io2 = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io2.unobserve(x.target); } }), { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    rv.forEach((r) => io2.observe(r));
  } else rv.forEach((r) => r.classList.add("in"));
})();
