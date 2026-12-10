/**
 * Deterministic anchor jumps, shared by the nav and the footer.
 *
 * The native hash jump + CSS smooth scroll is unreliable on this page:
 * the Capabilities accordion changes height as it auto-advances, so a
 * jump computed mid-scroll can land short or not move at all on the
 * first click. So: prevent the native jump, smooth-scroll in JS, then
 * re-check twice after the layout settles — if the target drifted off,
 * jump straight to it (instant, so no mid-flight measurement race).
 * scroll-margin-top in globals.css clears the fixed nav.
 */
export function scrollToSection(href: string) {
  const el = document.querySelector(href);
  if (!el) return;
  history.replaceState(null, "", href);
  const targetTop = () =>
    el.getBoundingClientRect().top + window.scrollY - 96;
  window.scrollTo({ top: targetTop(), behavior: "smooth" });
  for (const delay of [900, 1600]) {
    window.setTimeout(() => {
      if (Math.abs(el.getBoundingClientRect().top - 96) > 48) {
        window.scrollTo({ top: targetTop(), behavior: "instant" });
      }
    }, delay);
  }
}
