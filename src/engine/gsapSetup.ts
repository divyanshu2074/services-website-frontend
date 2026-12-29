import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { Flip } from 'gsap/Flip';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

let initialized = false;

export function initGsap(): void {
  if (initialized) return;
  initialized = true;

  gsap.registerPlugin(
    ScrollTrigger,
    SplitText,
    DrawSVGPlugin,
    Flip,
    ScrambleTextPlugin,
    CustomEase
  );

  // Signature Hollywood motion curves
  CustomEase.create('cinemaOut', 'M0,0 C0.16,1 0.3,1 1,1');
  CustomEase.create('shutterSnap', 'M0,0 C0.76,0 0.24,1 1,1');
  CustomEase.create('lensDrift', 'M0,0 C0.25,0.46 0.45,0.94 1,1');

  gsap.defaults({
    ease: 'cinemaOut',
    duration: 0.95,
  });

  ScrollTrigger.config({
    ignoreMobileResize: true,
    autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load,resize',
  });
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    document.documentElement.classList.contains('is-reduced-motion') ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

// Register immediately at module load so every child effect has ScrollTrigger,
// DrawSVGPlugin, Flip, SplitText, ScrambleTextPlugin, and CustomEase ready.
if (typeof window !== 'undefined') {
  initGsap();
}

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, Flip, ScrambleTextPlugin, CustomEase };
