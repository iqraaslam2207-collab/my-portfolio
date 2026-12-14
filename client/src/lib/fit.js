import { useLayoutEffect } from 'react';

// Shrinks a heading's font size just enough that its longest word fits the column,
// so titles never break mid-word ("Wondrazon / e") or slide under the picture next to them.
export function fitTitle(el, min = 22) {
  if (!el) return;
  el.style.fontSize = '';
  const avail = el.clientWidth;
  if (!avail) return;
  const prevW = el.style.width;
  el.style.width = 'min-content';
  const need = el.offsetWidth;
  el.style.width = prevW;
  if (need <= avail) return;
  const base = parseFloat(getComputedStyle(el).fontSize);
  el.style.fontSize = `${Math.max(min, Math.floor(base * (avail / need) * 0.98))}px`;
}

export function useFitTitle(ref, deps = []) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const run = () => fitTitle(el);
    run();
    document.fonts?.ready?.then(run);
    let lastW = 0;
    const ro = new ResizeObserver((es) => { const w = Math.round(es[0].contentRect.width); if (w !== lastW) { lastW = w; run(); } });
    if (el.parentElement) ro.observe(el.parentElement);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
