// 10px plum dot + 36px trailing ring. The ring grows and shows a label over
// anything with data-cursor="Label". Desktop pointers only; off for reduced motion.
import { gsap } from 'gsap';

let teardown: (() => void) | null = null;

export function startCursor() {
  if (teardown) return;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.querySelector<HTMLElement>('[data-cursor-root]');
  if (!fine || reduced || !root) return;

  const dot = root.querySelector<HTMLElement>('.cursor-dot')!;
  const ring = root.querySelector<HTMLElement>('.cursor-ring')!;
  const label = root.querySelector<HTMLElement>('.cursor-label')!;
  document.documentElement.classList.add('has-cursor');

  const dx = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3' });
  const dy = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3' });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.38, ease: 'power3' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.38, ease: 'power3' });

  let shown = false;
  let current: string | null = null;

  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    if (!shown) {
      shown = true;
      gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
      root.classList.add('is-on');
    }
    dx(e.clientX);
    dy(e.clientY);
    rx(e.clientX);
    ry(e.clientY);

    const t = e.target as Element | null;
    const field = t?.closest?.('input, textarea, select');
    root.classList.toggle('is-field', !!field);
    const host = t?.closest?.('[data-cursor]') as HTMLElement | null;
    const next = host?.dataset.cursor ?? null;
    if (next !== current) {
      current = next;
      if (next) label.textContent = next;
      root.classList.toggle('is-label', !!next);
    }
  };
  const leave = () => {
    shown = false;
    root.classList.remove('is-on');
  };
  const down = () => root.classList.add('is-down');
  const up = () => root.classList.remove('is-down');

  window.addEventListener('pointermove', move, { passive: true });
  document.documentElement.addEventListener('pointerleave', leave);
  window.addEventListener('pointerdown', down);
  window.addEventListener('pointerup', up);

  teardown = () => {
    window.removeEventListener('pointermove', move);
    document.documentElement.removeEventListener('pointerleave', leave);
    window.removeEventListener('pointerdown', down);
    window.removeEventListener('pointerup', up);
    document.documentElement.classList.remove('has-cursor');
    root.classList.remove('is-on', 'is-label', 'is-down', 'is-field');
    teardown = null;
  };
}

export function stopCursor() {
  teardown?.();
}
