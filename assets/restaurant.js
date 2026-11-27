// Highlights today's row in the opening-hours table and shows "Open now / Closed".
// Each <tr> in .hours needs data-day="0-6" (0 = Sunday) and data-open="HH:MM-HH:MM"
// (use "" for closed; use "08:00-14:00,18:00-22:00" for split hours).
(function () {
  const now = new Date();
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };

  let openNow = false;
  document.querySelectorAll(".hours tr[data-day]").forEach((row) => {
    if (Number(row.dataset.day) !== day) return;
    row.classList.add("today");
    (row.dataset.open || "").split(",").filter(Boolean).forEach((range) => {
      const [a, b] = range.split("-");
      let start = toMin(a), end = toMin(b);
      if (end <= start) end += 24 * 60; // past midnight
      if (mins >= start && mins < end) openNow = true;
    });
  });

  const badge = document.querySelector(".open-now");
  if (badge) badge.textContent = openNow ? "● Open now" : "○ Closed right now";

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = now.getFullYear();
})();
