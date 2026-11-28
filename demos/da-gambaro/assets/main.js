(function () {
  // Mobile menu
  const burger = document.querySelector(".burger");
  if (burger) {
    burger.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", open);
    });
    document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => document.body.classList.remove("menu-open")));
  }

  // Opening hours: rows need data-day (0 = Sunday) and data-open="HH:MM-HH:MM,HH:MM-HH:MM"
  const now = new Date();
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const isOpenAt = (ranges, minute) => (ranges || "").split(",").filter(Boolean).some((r) => {
    const [a, b] = r.split("-"); let s = toMin(a), e = toMin(b); if (e <= s) e += 1440; return minute >= s && minute < e;
  });
  const HOURS = { 0: "11:00-14:00,18:30-02:00", 1: "11:00-14:00", 2: "11:00-14:00,18:30-02:00", 3: "11:00-14:00,18:30-02:00", 4: "11:00-14:00,18:30-02:00", 5: "11:00-14:00,18:30-02:00", 6: "10:00-14:00,18:30-02:00" };
  const yesterday = (day + 6) % 7;
  // after midnight, yesterday's evening shift may still be running
  const open = isOpenAt(HOURS[day], mins) || isOpenAt((HOURS[yesterday] || "").split(",").filter((r) => toMin(r.split("-")[1]) < toMin(r.split("-")[0])).join(","), mins + 1440);
  document.querySelectorAll(".js-open").forEach((el) => {
    el.classList.toggle("closed", !open);
    el.querySelector(".txt").textContent = open ? "Aperto adesso" : "Ora chiuso · guarda gli orari";
  });
  document.querySelectorAll(".hours tr[data-day]").forEach((tr) => { if (Number(tr.dataset.day) === day) tr.classList.add("today"); });
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = now.getFullYear()));

  // Menu page: highlight current category
  const tabs = document.querySelectorAll(".menu-nav a");
  if (tabs.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          tabs.forEach((t) => t.classList.toggle("active", t.getAttribute("href") === "#" + en.target.id));
          const act = document.querySelector(".menu-nav a.active");
          if (act) act.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll(".menu-block").forEach((s) => io.observe(s));
  }

  // Gallery filters + lightbox
  const figs = [...document.querySelectorAll(".masonry figure")];
  document.querySelectorAll(".filters button").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach((x) => x.classList.toggle("active", x === b));
    const f = b.dataset.filter;
    figs.forEach((fig) => fig.classList.toggle("hide", f !== "all" && fig.dataset.cat !== f));
  }));
  const lb = document.querySelector(".lightbox");
  if (lb) {
    const img = lb.querySelector("img"), cap = lb.querySelector("p");
    let idx = 0;
    const visible = () => figs.filter((f) => !f.classList.contains("hide"));
    const show = (i) => { const v = visible(); idx = (i + v.length) % v.length; const f = v[idx]; img.src = f.querySelector("img").src; img.alt = f.querySelector("img").alt; cap.textContent = f.querySelector("figcaption").textContent; lb.classList.add("open"); };
    figs.forEach((f) => f.addEventListener("click", () => show(visible().indexOf(f))));
    lb.querySelector(".lb-close").onclick = () => lb.classList.remove("open");
    lb.querySelector(".lb-prev").onclick = (e) => { e.stopPropagation(); show(idx - 1); };
    lb.querySelector(".lb-next").onclick = (e) => { e.stopPropagation(); show(idx + 1); };
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("open"); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") lb.classList.remove("open");
      if (e.key === "ArrowRight") show(idx + 1);
      if (e.key === "ArrowLeft") show(idx - 1);
    });
  }

  // Event request form (preview only)
  const form = document.querySelector(".js-form");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.style.display = "none";
    document.querySelector(".form-ok").style.display = "block";
  });

  // Reveal on scroll
  const rev = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io2 = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io2.unobserve(x.target); } }), { threshold: .12 });
    rev.forEach((r) => io2.observe(r));
  } else rev.forEach((r) => r.classList.add("in"));
})();
