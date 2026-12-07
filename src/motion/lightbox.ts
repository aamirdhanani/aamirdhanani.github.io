// Gallery viewer on a native <dialog>. Tiles are buttons; the 1600 px file loads only when opened.
// Arrow keys step, Escape closes (native), focus returns to the tile that opened it.
import { gsap } from 'gsap';
import { onPage, stopScroll, startScroll, prefersReducedMotion } from '../engine';

export function startLightbox() {
  onPage(() => {
    const dlg = document.querySelector<HTMLDialogElement>('[data-lightbox]');
    const tiles = [...document.querySelectorAll<HTMLElement>('[data-photo]')];
    if (!dlg || !tiles.length) return;
    const img = dlg.querySelector<HTMLImageElement>('img')!;
    const count = dlg.querySelector<HTMLElement>('[data-lb-count]')!;
    let i = 0;
    let opener: HTMLElement | null = null;

    const show = (n: number, dir = 0) => {
      i = (n + tiles.length) % tiles.length;
      const t = tiles[i];
      img.src = t.dataset.large!;
      img.alt = t.querySelector('img')?.alt || '';
      img.width = +(t.dataset.w || 0);
      img.height = +(t.dataset.h || 0);
      count.textContent = `${String(i + 1).padStart(2, '0')} / ${String(tiles.length).padStart(2, '0')}`;
      if (dir && !prefersReducedMotion()) gsap.fromTo(img, { xPercent: dir * 6, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.5, ease: 'power3.out' });
    };
    const open = (e: MouseEvent) => {
      opener = e.currentTarget as HTMLElement;
      show(tiles.indexOf(opener));
      dlg.showModal();
      stopScroll();
      if (!prefersReducedMotion()) gsap.fromTo(dlg, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.55, ease: 'expo.inOut' });
    };
    const onClose = () => { startScroll(); opener?.focus(); };
    const onKey = (e: KeyboardEvent) => {
      if (!dlg.open) return;
      if (e.key === 'ArrowRight') show(i + 1, 1);
      if (e.key === 'ArrowLeft') show(i - 1, -1);
    };
    const onClick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-lb]');
      if (b?.dataset.lb === 'next') show(i + 1, 1);
      else if (b?.dataset.lb === 'prev') show(i - 1, -1);
      else if (b?.dataset.lb === 'close' || e.target === dlg) dlg.close();
    };
    tiles.forEach((t) => t.addEventListener('click', open));
    dlg.addEventListener('close', onClose);
    dlg.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      tiles.forEach((t) => t.removeEventListener('click', open));
      dlg.removeEventListener('close', onClose);
      dlg.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
      if (dlg.open) dlg.close();
    };
  });
}
