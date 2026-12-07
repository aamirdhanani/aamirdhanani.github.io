// Recorded numbers trace on once when they arrive; trip routes trace on when the map scrolls in.
import { gsap } from 'gsap';
import { onPage, prefersReducedMotion } from '../engine';

// Recorded numbers never show a value that isn't true: the final figure is wiped on left to right,
// like a line being traced, instead of counting up through wrong numbers.
export function startCounters() {
  onPage(() => {
    if (prefersReducedMotion()) return;
    document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
      gsap.fromTo(el, { clipPath: 'inset(0% 100% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power2.out', clearProps: 'clipPath',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });
  });
}

export function startTripDraw() {
  onPage(() => {
    const map = document.querySelector('[data-tripmap]');
    if (!map || prefersReducedMotion()) return;
    const lines = map.querySelectorAll<SVGLineElement>('[data-trip]');
    gsap.fromTo(lines, { strokeDasharray: 1, strokeDashoffset: 1 }, {
      strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', stagger: { amount: 0.9 },  // whole map done in ~2 s, however many trips
      scrollTrigger: { trigger: map, start: 'top 80%', once: true },
    });
    gsap.from(map.querySelectorAll('.atlas__pins circle'), {
      scale: 0, transformOrigin: 'center', duration: 0.45, ease: 'back.out(2)', stagger: { amount: 0.5 },
      scrollTrigger: { trigger: map, start: 'top 80%', once: true },
    });
  });
}

export function startHeatScroll() {
  onPage(() => {
    const h = document.querySelector<HTMLElement>('[data-heat]');
    if (!h || h.scrollWidth <= h.clientWidth) return;
    // Show the latest weeks, but never start on a half-cut month label: back up to show it whole.
    let left = h.scrollWidth - h.clientWidth;
    const base = h.getBoundingClientRect().left - h.scrollLeft;
    h.querySelectorAll<SVGTextElement>('[data-month]').forEach((t) => {
      const r = t.getBoundingClientRect();
      const x = r.left - base;
      if (x < left && x + r.width > left) left = x - 4;
    });
    h.scrollLeft = left;
  });
}

// Gallery: mark each tile when its photo lands (drops the loading line) and count frames in the header.
export function startTileLoading() {
  onPage(() => {
    const tiles = [...document.querySelectorAll<HTMLElement>('.pic[data-loading]')];
    if (!tiles.length) return;
    const counter = document.querySelector<HTMLElement>('[data-loaded-count]');
    let n = 0;
    const tick = () => {
      n++;
      if (!counter) return;
      counter.hidden = false;
      counter.textContent = n === tiles.length ? 'all loaded' : `${n} / ${tiles.length} loaded`;
    };
    const offs: (() => void)[] = [];
    tiles.forEach((t) => {
      const img = t.querySelector('img');
      if (!img) return;
      const done = () => { if (t.classList.contains('is-loaded')) return; t.classList.add('is-loaded'); tick(); };
      if (img.complete && img.naturalWidth) return done();
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });   // never leave a line running on a broken file
      offs.push(() => { img.removeEventListener('load', done); img.removeEventListener('error', done); });
    });
    return () => offs.forEach((f) => f());
  });
}
