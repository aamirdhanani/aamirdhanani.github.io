// Phone menu: full-screen overlay, focus trapped, Escape closes, focus returns to the button.
import { gsap } from 'gsap';
import { onPage, stopScroll, startScroll, ease, prefersReducedMotion } from '../engine';

export function startMenu() {
  onPage(() => {
    const btn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
    const menu = document.querySelector<HTMLElement>('[data-menu]');
    if (!btn || !menu) return;
    const links = () => [...menu.querySelectorAll<HTMLElement>('a')];
    let open = false;

    const show = () => {
      open = true;
      menu.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      btn.textContent = 'Close';
      document.documentElement.classList.remove('frame-away');
      stopScroll();
      if (!prefersReducedMotion()) {
        gsap.fromTo(menu, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: ease.inOut });
        gsap.fromTo(menu.querySelectorAll('.menu__link'), { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: ease.out, stagger: 0.04, delay: 0.2 });
      }
      links()[0]?.focus();
    };
    const hide = (restore = true) => {
      if (!open) return;
      open = false;
      menu.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = 'Menu';
      startScroll();
      if (restore) btn.focus();
    };
    const onBtn = () => (open ? hide() : show());
    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === 'Escape') { e.preventDefault(); hide(); return; }
      if (e.key !== 'Tab') return;
      const f = [btn, ...links()];
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    };
    const onNav = () => hide(false);
    btn.addEventListener('click', onBtn);
    document.addEventListener('keydown', onKey);
    menu.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) onNav(); });
    return () => { btn.removeEventListener('click', onBtn); document.removeEventListener('keydown', onKey); hide(false); };
  });
}
