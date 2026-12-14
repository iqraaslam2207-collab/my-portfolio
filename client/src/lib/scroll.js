// One place to scroll the page (header height taken into account).
const HEADER = 72;

export function scrollToHash(hash, { immediate = false } = {}) {
  if (!hash || hash === '#') return;
  let el = null;
  try { el = document.querySelector(hash); } catch { return; }
  if (!el) return;
  const top = hash === '#home' ? 0 : el.getBoundingClientRect().top + window.scrollY - HEADER + 1;
  window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' });
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
