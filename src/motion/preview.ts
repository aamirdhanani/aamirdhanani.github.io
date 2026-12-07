// Series index: the cover follows the pointer and leans with its velocity (desktop only).
// On touch the rows show inline thumbnails instead (CSS).
import { gsap } from 'gsap';
import { onPage, onScroll, isTouch, prefersReducedMotion } from '../engine';

export const indexPreview = () => onPage(() => {
  const list = document.querySelector<HTMLElement>('[data-index]');
  const box = document.querySelector<HTMLElement>('.preview');
  if (!list || !box || isTouch() || matchMedia('(max-width: 860px)').matches) return;
  const img = box.querySelector('img')!;
  const reduced = prefersReducedMotion();
  // Warm the cache so the first hover isn't blank.
  list.querySelectorAll<HTMLElement>('[data-preview]').forEach((a) => { const i = new Image(); i.src = a.dataset.preview!; });
  const x = gsap.quickTo(box, 'x', { duration: reduced ? 0 : 0.6, ease: 'power3.out' });
  const y = gsap.quickTo(box, 'y', { duration: reduced ? 0 : 0.6, ease: 'power3.out' });
  const rot = gsap.quickTo(box, 'rotate', { duration: 0.8, ease: 'power3.out' });
  let lastX = 0, px = 0, py = 0;
  const move = (e: PointerEvent) => {
    px = e.clientX; py = e.clientY;
    // Ride along a fixed lane (between the description and the frame count) and stay inside the list.
    const r = list.getBoundingClientRect();
    const half = box.offsetHeight / 2;
    x(r.left + r.width * 0.72 + (px - r.left - r.width / 2) * 0.06);
    y(gsap.utils.clamp(r.top + half, r.bottom - half, py));
    if (!reduced) rot(gsap.utils.clamp(-8, 8, (px - lastX) * 0.5));
    lastX = px;
  };
  const show = (e: Event) => {
    img.src = (e.currentTarget as HTMLElement).dataset.preview!;
    gsap.to(box, { autoAlpha: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: reduced ? 0.01 : 0.55, ease: 'expo.out' });
  };
  const hide = () => gsap.to(box, { autoAlpha: 0, clipPath: 'inset(0% 100% 0% 0%)', duration: reduced ? 0.01 : 0.4, ease: 'expo.out' });
  gsap.set(box, { clipPath: 'inset(0% 100% 0% 0%)' });
  const as = [...list.querySelectorAll<HTMLAnchorElement>('a[data-preview]')];
  as.forEach((a) => a.addEventListener('pointerenter', show));
  list.addEventListener('pointerleave', hide);
  addEventListener('pointermove', move, { passive: true });
  const off = onScroll(() => { if (!list.contains(document.elementFromPoint(px, py))) hide(); });
  return () => {
    removeEventListener('pointermove', move);
    list.removeEventListener('pointerleave', hide);
    as.forEach((a) => a.removeEventListener('pointerenter', show));
    off();
    gsap.set(box, { autoAlpha: 0 });
  };
});
