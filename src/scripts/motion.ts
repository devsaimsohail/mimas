// One place to register GSAP plugins and manage page lifecycles.
// Core GSAP is small and used above the fold (hero), so it's a static import.
// ScrollTrigger and Draggable are loaded on demand by the sections that need them.
import { gsap } from 'gsap';
import { getLenis } from './lenis';

export { gsap };

export type Cleanup = () => void;

const cleanups: Cleanup[] = [];
let lifecycleBound = false;

function bindLifecycle() {
  if (lifecycleBound) return;
  lifecycleBound = true;
  document.addEventListener('astro:before-swap', () => {
    cleanups.splice(0).forEach((fn) => {
      try {
        fn();
      } catch (err) {
        console.error(err);
      }
    });
  });
}

/**
 * Run `init` on every page load (Astro view transitions included) and
 * call the cleanup it returns before the next swap. No duplicated listeners.
 */
export function onPage(init: () => Cleanup | void | Promise<Cleanup | void>) {
  bindLifecycle();
  document.addEventListener('astro:page-load', async () => {
    const done = await init();
    if (typeof done === 'function') cleanups.push(done);
  });
}

export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isDesktop = () => window.matchMedia('(min-width: 768px)').matches;
export const isFinePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export const EASE = 'power3.out';

// ---------- lazily loaded plugins ----------
type ST = typeof import('gsap/ScrollTrigger').ScrollTrigger;
let stPromise: Promise<ST> | null = null;

export function loadScrollTrigger(): Promise<ST> {
  if (!stPromise) {
    stPromise = import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });
      const lenis = getLenis();
      if (lenis) lenis.on('scroll', ScrollTrigger.update);
      document.addEventListener('lenis:created', (e) => {
        (e as CustomEvent).detail.on('scroll', ScrollTrigger.update);
      });
      return ScrollTrigger;
    });
  }
  return stPromise;
}

type DG = typeof import('gsap/Draggable').Draggable;
let dgPromise: Promise<DG> | null = null;

export function loadDraggable(): Promise<DG> {
  if (!dgPromise) {
    dgPromise = import('gsap/Draggable').then(({ Draggable }) => {
      gsap.registerPlugin(Draggable);
      return Draggable;
    });
  }
  return dgPromise;
}

/** Run once when an element first comes near the viewport. */
export function whenNear(el: Element, fn: () => void, rootMargin = '200px'): Cleanup {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        fn();
      }
    },
    { rootMargin },
  );
  io.observe(el);
  return () => io.disconnect();
}
