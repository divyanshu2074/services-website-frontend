import Lenis from 'lenis';
import { gsap, ScrollTrigger, initGsap } from './gsapSetup';

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let currentVelocity = 0;
let scrollProgress = 0;

type ProgressListener = (progress: number, velocity: number) => void;
const listeners = new Set<ProgressListener>();

export function initSmoothScroll(reducedMotion: boolean): Lenis | null {
  initGsap();
  destroySmoothScroll();

  if (reducedMotion) {
    const onNativeScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / max));
      currentVelocity = 0;
      listeners.forEach((fn) => fn(scrollProgress, 0));
    };
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    onNativeScroll();
    return null;
  }

  const lenis = new Lenis({
    duration: 1.25,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.5,
  });

  lenis.on('scroll', (e: Lenis) => {
    currentVelocity = e.velocity;
    scrollProgress = e.progress;
    ScrollTrigger.update();
    listeners.forEach((fn) => fn(e.progress, e.velocity));
  });

  tickerCallback = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  lenisInstance = lenis;
  return lenis;
}

export function destroySmoothScroll(): void {
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function getScrollVelocity(): number {
  return currentVelocity;
}

export function getScrollProgress(): number {
  return scrollProgress;
}

export function subscribeScroll(listener: ProgressListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function scrollToTarget(target: string | number | HTMLElement, offset = 0): void {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      offset,
      duration: 1.35,
      easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
  } else if (typeof target === 'string') {
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function lockScroll(locked: boolean): void {
  if (locked) {
    lenisInstance?.stop();
    document.documentElement.style.overflow = 'hidden';
  } else {
    document.documentElement.style.overflow = '';
    lenisInstance?.start();
  }
}
