// Global motion. Runs once on the client before the first page initializes.
import { gsap } from 'gsap';
import { setTransition, onScroll, onPage, ease } from '../engine';
import { startRoute } from './route';
import { startMenu } from './menu';
import { indexPreview } from './preview';
import { startCounters, startTripDraw, startHeatScroll, startTileLoading } from './data';
import { startLightbox } from './lightbox';

export function setupMotion() {
  // Trace transition: an ink panel wipes in from the left (direction of travel) with a route-blue
  // leading edge carrying the destination's name, then exits to the right.
  let dest = '';
  let destPath = '';
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a');
    if (a && a.origin === location.origin) {
      dest = (a.dataset.label || a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
      destPath = decodeURIComponent(a.pathname);
    }
  }, true);
  setTransition({
    leave: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      const label = c.querySelector<HTMLElement>('[data-curtain-label]')!;
      const meta = c.querySelector<HTMLElement>('[data-curtain-meta]')!;
      label.textContent = dest || '';
      meta.textContent = `${decodeURIComponent(location.pathname)}  →  ${destPath || '/'}`;
      return gsap.timeline()
        .set(c, { autoAlpha: 1 })
        .fromTo(panel, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: ease.inOut })
        .fromTo([meta, label], { xPercent: -8, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.5, ease: ease.out, stagger: 0.04 }, 0.3);
    },
    enter: (c) => {
      const panel = c.querySelector<HTMLElement>('.curtain__panel')!;
      return gsap.timeline()
        .to(panel, { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.8, ease: ease.inOut })
        .set(c, { autoAlpha: 0 })
        .set(panel, { clipPath: 'inset(0% 100% 0% 0%)' });
    },
  });

  // The header steps aside while scrolling down and returns on scroll up.
  let last = 0;
  onScroll(({ y }) => {
    if (Math.abs(y - last) < 6) return;
    document.documentElement.classList.toggle('frame-away', y > 200 && y > last);
    last = y;
  });

  // A focused nav link from the previous page would keep its underline after a back navigation.
  onPage(() => { const a = document.activeElement as HTMLElement | null; if (a?.closest('.site-head, .menu')) a.blur(); });
  startRoute();
  startMenu();
  indexPreview();
  startCounters();
  startTripDraw();
  startHeatScroll();
  startTileLoading();
  startLightbox();
}
