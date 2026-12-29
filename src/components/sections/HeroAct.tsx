import { ArrowDownRight, Play } from 'lucide-react';
import { useEffect, useRef } from 'react';
import heroMonolith from '../../assets/cinema/hero-monolith.jpg';
import { SITE_CONFIG } from '../../data/siteConfig';
import { createHeroShaderScene } from '../../engine/HeroShaderScene';
import { gsap, ScrollTrigger, SplitText } from '../../engine/gsapSetup';
import { scrollToTarget } from '../../engine/smoothScroll';

interface HeroActProps {
  introDone: boolean;
  reducedMotion: boolean;
  onOpenBrief: () => void;
}

export function HeroAct({ introDone, reducedMotion, onOpenBrief }: HeroActProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const leadRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const streakRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLImageElement>(null);

  // Mount Three.js volumetric monolith scene
  useEffect(() => {
    const host = canvasHostRef.current;
    const section = sectionRef.current;
    if (!host || !section) return;

    const controller = createHeroShaderScene({
      container: host,
      reducedMotion,
    });

    const onPointerMove = (e: PointerEvent) => {
      if (!controller || reducedMotion) return;
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      controller.setPointer(nx, ny);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const ctx = gsap.context(() => {
      // Scroll-scrubbed dolly camera + variable font width stretch + plate parallax
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          controller?.setScrollProgress(self.progress);
        },
      });

      if (!reducedMotion) {
        gsap.to(titleRef.current, {
          fontVariationSettings: "'wdth' 125, 'wght' 850",
          letterSpacing: '0.025em',
          y: -64,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(plateRef.current, {
          yPercent: 18,
          scale: 1.18,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(streakRef.current, {
          scaleX: 1.35,
          y: -90,
          opacity: 0.9,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, section);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      ctx.revert();
      controller?.dispose();
    };
  }, [reducedMotion]);

  // Kinetic entrance after Cold Open completes
  useEffect(() => {
    if (!introDone || !titleRef.current) return;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const lines = titleRef.current?.querySelectorAll('.act-hero__title-inner');
      if (lines && lines.length > 0) {
        const split = new SplitText(lines, { type: 'words,chars' });
        gsap.set(split.words, { display: 'inline-block', whiteSpace: 'nowrap' });
        gsap.fromTo(
          split.chars,
          { yPercent: 118, opacity: 0, rotateX: -28 },
          {
            yPercent: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.05,
            stagger: { amount: 0.52, from: 'start' },
            ease: 'cinemaOut',
          }
        );
      }

      gsap.fromTo(
        [leadRef.current, actionsRef.current],
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.14, delay: 0.25, ease: 'cinemaOut' }
      );

      gsap.fromTo(
        streakRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 0.65, duration: 1.3, delay: 0.15, ease: 'cinemaOut' }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [introDone, reducedMotion]);

  return (
    <section id="act-hero" ref={sectionRef} className="act-hero" aria-label="Opening title sequence">
      <img
        ref={plateRef}
        src={heroMonolith}
        alt="Architectural obsidian monolith illuminated by warm tungsten light"
        className="act-hero__plate-fallback"
      />
      <div ref={canvasHostRef} className="act-hero__canvas" aria-hidden="true" />
      <div ref={streakRef} className="act-hero__anamorphic-streak" aria-hidden="true" />
      <div className="act-hero__scrim" aria-hidden="true" />

      <div className="act-hero__inner">
        <div className="act-hero__meta-row">
          <span className="act-hero__kicker">REEL 01 // {SITE_CONFIG.heroKicker}</span>
          <span className="act-hero__aspect">2.39:1 SCOPE · 70MM</span>
        </div>

        <h1 ref={titleRef} className="act-hero__title">
          <span className="act-hero__title-line">
            <span className="act-hero__title-inner" style={{ display: 'inline-block' }}>
              {SITE_CONFIG.heroTitleLines[0]}
            </span>
          </span>
          <span className="act-hero__title-line">
            <span
              className="act-hero__title-inner act-hero__title-line--serif"
              style={{ display: 'inline-block' }}
            >
              {SITE_CONFIG.heroTitleLines[1]}
            </span>
          </span>
          <span className="act-hero__title-line">
            <span className="act-hero__title-inner" style={{ display: 'inline-block' }}>
              {SITE_CONFIG.heroTitleLines[2]}
            </span>
          </span>
        </h1>

        <div className="act-hero__bottom">
          <p ref={leadRef} className="act-hero__lead">
            {SITE_CONFIG.heroLead}
          </p>

          <div ref={actionsRef} className="act-hero__actions">
            <button
              id="btn-hero-brief"
              type="button"
              className="btn-primary"
              data-cursor="BRIEF"
              onClick={onOpenBrief}
            >
              Start a Program <ArrowDownRight size={15} />
            </button>
            <button
              id="btn-hero-reel"
              type="button"
              className="btn-ghost"
              data-cursor="WATCH"
              onClick={() => scrollToTarget('#act-cases')}
            >
              <Play size={13} /> Screen Case Studies
            </button>
          </div>
        </div>

        <button
          type="button"
          className="act-hero__scroll-cue"
          onClick={() => scrollToTarget('#act-prologue')}
          data-cursor="SCROLL"
        >
          <span className="act-hero__scroll-line" aria-hidden="true" />
          <span>Scroll to Begin Feature</span>
        </button>
      </div>
    </section>
  );
}
