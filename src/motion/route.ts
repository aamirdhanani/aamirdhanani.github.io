// The signature: the hero route. One driver value (position along the route, 0..1) moves the dot
// and the km readout together. Inputs: the intro draw, scroll through the hero, and an idle lap
// (about 40 s) so the run keeps going while you read. Idle pauses off screen and under reduced motion.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, ease, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);
const LAP = 40; // seconds per idle lap

export function startRoute() {
  onPage(() => {
    const svg = document.querySelector<SVGSVGElement>('[data-route]');
    const path = svg?.querySelector<SVGPathElement>('[data-route-path]');
    const dot = svg?.querySelector<SVGCircleElement>('[data-route-dot]');
    const kmEl = document.querySelector<HTMLElement>('[data-route-km]');
    if (!svg || !path || !dot) return;

    const total = path.getTotalLength();
    const km = parseFloat(svg.getAttribute('aria-label')?.match(/([\d.]+) kilometres/)?.[1] || '0');
    const fmt = (v: number) => v.toFixed(2);
    const apply = (p: number, lap = false) => {
      const t = ((p % 1) + 1) % 1;
      // On idle laps the dot fades out at the finish and back in at the start: no jump cut.
      if (lap) dot.style.opacity = String(Math.min(1, t / 0.04, (1 - t) / 0.04));
      // pathLength="1" normalizes dash maths; getPointAtLength still uses real units.
      const pt = path.getPointAtLength(t * total);
      dot.setAttribute('cx', pt.x.toFixed(2));
      dot.setAttribute('cy', pt.y.toFixed(2));
      if (kmEl) kmEl.textContent = fmt(t * km);
    };

    if (prefersReducedMotion()) { apply(0.9999); return; }

    const state = { draw: 0, scroll: 0, idle: 0 };
    let drawn = false;
    const hero = document.querySelector<HTMLElement>('[data-hero]')!;
    gsap.set(path, { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.set(dot, { autoAlpha: 0 });

    // Intro: the route starts tracing on the first frame and the dot rides its leading edge.
    // At the finish the dot fades out, then the idle lap fades it back in at the start: no jump.
    apply(0);
    gsap.timeline()
      .to(dot, { autoAlpha: 1, duration: 0.25 }, 0)
      .to(state, {
        draw: 1, duration: 1.8, ease: 'power2.out',
        onUpdate: () => { gsap.set(path, { strokeDashoffset: 1 - state.draw }); apply(state.draw * 0.9999); },
      }, 0)
      .to(dot, { autoAlpha: 0, duration: 0.5, ease: 'power1.in' }, '+=0.6')
      .add(() => { gsap.set(dot, { autoAlpha: 1 }); state.idle = 0; drawn = true; });

    // Scroll through the sticky hero carries the dot along.
    const st = ScrollTrigger.create({
      trigger: hero, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: (s) => { state.scroll = s.progress; },
    });

    // Idle lap: advances by frame time, only while the hero is on screen.
    let last = -1;
    const tick = (time: number) => {
      const dt = last < 0 ? 0 : Math.min(time - last, 0.1);
      last = time;
      if (!drawn || hero.getBoundingClientRect().bottom < 0) return;
      state.idle = (state.idle + dt / LAP) % 1;
      apply(state.idle + state.scroll * 0.6, true);
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); st.kill(); };
  });
}

export { ease };
