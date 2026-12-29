import { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { gsap } from '../../engine/gsapSetup';
import { lockScroll } from '../../engine/smoothScroll';

interface ColdOpenPreloaderProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

export function ColdOpenPreloader({ onComplete, reducedMotion }: ColdOpenPreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const flareRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const [frameCount, setFrameCount] = useState(0);
  const dismissedRef = useRef(false);

  const finishIntro = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    document.documentElement.classList.remove('is-intro-active');
    lockScroll(false);
    onComplete();
  };

  useEffect(() => {
    lockScroll(true);
    const root = rootRef.current;
    if (!root) return;

    if (reducedMotion) {
      const id = window.setTimeout(finishIntro, 380);
      return () => {
        window.clearTimeout(id);
        lockScroll(false);
      };
    }

    const counterObj = { val: 0 };
    const tl = gsap.timeline({
      onComplete: finishIntro,
    });

    tl.to(counterObj, {
      val: 100,
      duration: 2.35,
      ease: 'power2.inOut',
      onUpdate: () => setFrameCount(Math.round(counterObj.val)),
    }, 0)
      .fromTo(
        fillRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 2.35, ease: 'power2.inOut' },
        0
      )
      .fromTo(
        brandRef.current,
        { opacity: 0, letterSpacing: '0.55em', filter: 'blur(10px)' },
        { opacity: 1, letterSpacing: '0.28em', filter: 'blur(0px)', duration: 1.35, ease: 'cinemaOut' },
        0.2
      )
      .fromTo(
        '.cold-open__ring--outer',
        { scale: 0.72, rotation: -35, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, duration: 1.6, ease: 'cinemaOut' },
        0
      )
      .fromTo(
        '.cold-open__ring--inner',
        { scale: 1.25, rotation: 60, opacity: 0 },
        { scale: 1, rotation: -120, opacity: 1, duration: 2.2, ease: 'power2.inOut' },
        0
      )
      // Horizontal anamorphic lens flare flash
      .to(
        flareRef.current,
        { opacity: 1, scaleX: 1.15, duration: 0.36, ease: 'power3.in' },
        2.05
      )
      .to(
        flareRef.current,
        { opacity: 0, scaleY: 3.2, duration: 0.52, ease: 'power2.out' },
        2.41
      )
      // Reticle fades, letterbox bars open cleanly like theater shutters
      .to(
        reticleRef.current,
        { scale: 1.14, opacity: 0, duration: 0.55, ease: 'power3.in' },
        2.35
      )
      .to(
        topBarRef.current,
        { yPercent: -102, duration: 0.95, ease: 'shutterSnap' },
        2.55
      )
      .to(
        bottomBarRef.current,
        { yPercent: 102, duration: 0.95, ease: 'shutterSnap' },
        2.55
      )
      .to(
        root,
        { opacity: 0, duration: 0.58, ease: 'power2.out' },
        2.95
      );

    return () => {
      tl.kill();
      lockScroll(false);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  const handleSkip = () => {
    const root = rootRef.current;
    if (!root || dismissedRef.current) return;
    gsap.killTweensOf([root, topBarRef.current, bottomBarRef.current, flareRef.current, reticleRef.current]);
    gsap.to(root, {
      opacity: 0,
      duration: 0.32,
      ease: 'power2.out',
      onComplete: finishIntro,
    });
  };

  const formattedFrames = String(Math.min(24, Math.floor((frameCount % 25)))).padStart(2, '0');
  const formattedPct = String(frameCount).padStart(3, '0');

  return (
    <div
      ref={rootRef}
      className="cold-open"
      role="dialog"
      aria-label="Opening title sequence"
    >
      <div className="cold-open__aperture" />
      <div ref={topBarRef} className="cold-open__bar cold-open__bar--top" />
      <div ref={bottomBarRef} className="cold-open__bar cold-open__bar--bottom" />
      <div ref={flareRef} className="cold-open__flare" />

      <div ref={reticleRef} className="cold-open__reticle">
        <div className="cold-open__ring cold-open__ring--outer" />
        <div className="cold-open__ring cold-open__ring--inner" />
        <span className="cold-open__cross cold-open__cross--h" />
        <span className="cold-open__cross cold-open__cross--v" />
        <div className="cold-open__center">
          <div className="cold-open__kicker">2.39:1 ANAMORPHIC · 70MM</div>
          <div ref={brandRef} className="cold-open__brand">
            {SITE_CONFIG.brand}
          </div>
          <div className="cold-open__counter">
            REEL {formattedPct}% // 00:00:0{Math.floor(frameCount / 34)}:{formattedFrames}
          </div>
        </div>
      </div>

      <div className="cold-open__meta">
        <div className="mono-label">LOADING SHADERS &amp; CINEMA PLATES</div>
        <div className="cold-open__progress-track">
          <div ref={fillRef} className="cold-open__progress-fill" />
        </div>
        <button
          id="btn-skip-intro"
          type="button"
          className="cold-open__skip"
          data-cursor="SKIP"
          onClick={handleSkip}
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
