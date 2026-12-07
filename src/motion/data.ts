// Recorded numbers count up once when they arrive; trip routes trace on when the map scrolls in.
import { gsap } from 'gsap';
import { onPage, prefersReducedMotion } from '../engine';

export function startCounters() {
  onPage(() => {
    if (prefersReducedMotion()) return;
    document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
      const to = parseFloat(el.dataset.count || '0');
      const final = el.textContent;
      const o = { v: 0 };
      gsap.to(o, {
        v: to, duration: 1.8, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('en-CA'); },
        onComplete: () => { el.textContent = final; },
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
    if (h && h.scrollWidth > h.clientWidth) h.scrollLeft = h.scrollWidth;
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
