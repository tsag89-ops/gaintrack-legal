/* New Year 2027: deploy only after campaign activation is verified.
 * Fail closed when JavaScript is unavailable; hide automatically at campaign expiry.
 * The absolute offsets follow the authorized Athens-time campaign config. */
(() => {
  "use strict";
  const banner = document.querySelector("[data-ny27-banner]");
  if (!banner) return;
  const start = Date.parse("2026-12-28T00:00:00+02:00");
  const end = Date.parse("2027-01-07T00:00:00+02:00");
  let timer;
  function refresh() {
    clearTimeout(timer);
    const now = Date.now();
    const active = Number.isFinite(now) && now >= start && now < end;
    banner.hidden = !active;
    if (Number.isFinite(now) && now < end) {
      // Check the next boundary exactly; re-evaluate periodically for clock changes.
      const boundary = now < start ? start : end;
      timer = setTimeout(refresh, Math.max(1, Math.min(60_000, boundary - now)));
    }
  }
  refresh();
  window.addEventListener("pageshow", refresh);
  window.addEventListener("focus", refresh);
  document.addEventListener("visibilitychange", refresh);
})();
