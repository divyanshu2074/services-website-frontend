import { useEffect, useRef } from 'react';
import capModernization from '../../assets/cinema/cap-modernization.jpg';
import { gsap } from '../../engine/gsapSetup';

interface PrologueActProps {
  reducedMotion: boolean;
}

const STATEMENT_WORDS: { text: string; accent?: boolean }[] = [
  { text: 'Strategy' },
  { text: 'firms' },
  { text: 'deck' },
  { text: 'the' },
  { text: 'problem.' },
  { text: 'Staffing' },
  { text: 'vendors' },
  { text: 'rent' },
  { text: 'hands.' },
  { text: 'We', accent: true },
  { text: 'architect,', accent: true },
  { text: 'ship,', accent: true },
  { text: 'and', accent: true },
  { text: 'prove', accent: true },
  { text: 'the' },
  { text: 'system' },
  { text: 'in' },
  { text: 'live' },
  { text: 'production' },
  { text: '—' },
  { text: 'before' },
  { text: 'your' },
  { text: 'quarter' },
  { text: 'closes.' },
];

export function PrologueAct({ reducedMotion }: PrologueActProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const stillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const words = section.querySelectorAll('.act-prologue__word');

    if (reducedMotion) {
      gsap.set(words, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      // Pin and scrub word-by-word illumination like a film prologue crawl
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=125%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
        },
      });

      tl.to(
        words,
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          ease: 'power2.out',
          duration: 0.5,
        },
        0
      )
        .fromTo(
          ghostRef.current,
          { xPercent: -16 },
          { xPercent: 18, ease: 'none', duration: 2.2 },
          0
        )
        .fromTo(
          stillRef.current,
          { clipPath: 'inset(14% 0% 14% 0%)', scale: 0.94 },
          { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, ease: 'power2.out', duration: 1.4 },
          0.1
        );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="act-prologue" ref={sectionRef} className="act-prologue" aria-label="Studio thesis prologue">
      <div ref={ghostRef} className="act-prologue__ghost-word" aria-hidden="true">
        PROLOGUE
      </div>

      <div className="container">
        <div className="act-prologue__grid">
          <div>
            <div className="mono-label mono-label--amber" style={{ marginBottom: '1.5rem' }}>
              REEL 02 // EXECUTIVE PROLOGUE
            </div>
            <p className="act-prologue__statement">
              {STATEMENT_WORDS.map((w, i) => (
                <span
                  key={`${w.text}-${i}`}
                  className={`act-prologue__word ${w.accent ? 'is-accent' : ''}`}
                  style={{ transform: reducedMotion ? 'none' : 'translateY(14px)' }}
                >
                  {w.text}
                </span>
              ))}
            </p>
          </div>

          <div className="act-prologue__side">
            <div ref={stillRef} className="act-prologue__still frame-corner">
              <img src={capModernization} alt="Legacy steel rings transitioning into optical light arcs" />
            </div>
            <p className="act-prologue__caption">
              Top global consultancies separate advisory from execution. We merge principal strategists,
              staff engineers, and AI-accelerated accelerators into single accountable pods.
            </p>
            <div className="act-prologue__stats">
              <div>
                <div className="mono-label">TYPICAL FIRST SLICE</div>
                <div
                  className="display-title"
                  style={{ fontSize: '1.6rem', color: 'var(--accent-tungsten)', marginTop: '0.3rem' }}
                >
                  06 WKS
                </div>
              </div>
              <div>
                <div className="mono-label">SENIORITY FLOOR</div>
                <div
                  className="display-title"
                  style={{ fontSize: '1.6rem', color: 'var(--text-primary)', marginTop: '0.3rem' }}
                >
                  PRINCIPAL+
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
