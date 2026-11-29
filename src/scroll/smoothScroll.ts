import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { prefersReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let locked = true;

function applyLock() {
  document.documentElement.classList.toggle('is-locked', locked);
  if (locked) lenis?.stop();
  else lenis?.start();
}

export function setScrollLocked(value: boolean) {
  locked = value;
  applyLock();
}

/** Starts Lenis on the GSAP ticker so both read the same scroll position. */
export function startSmoothScroll() {
  const reduced = prefersReducedMotion();
  window.history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  lenis = new Lenis({ smoothWheel: !reduced });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  applyLock();

  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
    document.documentElement.classList.remove('is-locked');
  };
}

export function scrollToPosition(top: number, immediate = false) {
  if (lenis) lenis.scrollTo(top, { immediate, duration: 1.4 });
  else window.scrollTo(0, top);
}
