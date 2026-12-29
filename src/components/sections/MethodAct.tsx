import { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { gsap, ScrollTrigger } from '../../engine/gsapSetup';

interface MethodActProps {
  reducedMotion: boolean;
}

export function MethodAct({ reducedMotion }: MethodActProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const [litCount, setLitCount] = useState(1);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (reducedMotion) {
      if (spineRef.current) spineRef.current.style.transform = 'scaleY(1)';
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.act-method__timeline',
            start: 'top 68%',
            end: 'bottom 68%',
            scrub: 0.4,
            onUpdate: (self) => {
              const count = Math.max(
                1,
                Math.min(
                  SITE_CONFIG.methodPhases.length,
                  Math.ceil(self.progress * SITE_CONFIG.methodPhases.length + 0.05)
                )
              );
              setLitCount(count);
            },
          },
        }
      );

      gsap.utils.toArray<HTMLElement>('.method-step').forEach((step) => {
        gsap.from(step, {
          y: 34,
          opacity: 0,
          duration: 0.8,
          ease: 'cinemaOut',
          scrollTrigger: {
            trigger: step,
            start: 'top 82%',
            once: true,
          },
        });
      });

      ScrollTrigger.refresh();
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="act-method"
      ref={sectionRef}
      className="act-method"
      aria-label="Four-phase delivery methodology"
    >
      <div className="container">
        <div className="act-method__head">
          <div>
            <div className="mono-label mono-label--amber">REEL 05 // THE METHOD</div>
            <h2 className="display-title" style={{ fontSize: 'var(--text-h2)', marginTop: '0.7rem' }}>
              From Brief to <span className="serif-accent">Production</span>
            </h2>
          </div>
          <p style={{ maxWidth: '46ch', color: 'var(--text-secondary)', fontSize: 'var(--text-body)' }}>
            Four disciplined acts designed to eliminate months of discovery theater and deliver
            verified customer impact from the very first quarter.
          </p>
        </div>

        <div className="act-method__timeline">
          <div className="act-method__spine" aria-hidden="true">
            <div ref={spineRef} className="act-method__spine-fill" />
          </div>

          {SITE_CONFIG.methodPhases.map((phase, idx) => {
            const isLit = reducedMotion || idx < litCount;
            return (
              <article
                key={phase.phase}
                className={`method-step ${isLit ? 'is-lit' : ''}`}
              >
                <span className="method-step__node" aria-hidden="true" />
                <div>
                  <div className="method-step__num">{phase.phase}</div>
                  <div className="mono-label mono-label--amber" style={{ marginTop: '0.6rem' }}>
                    {phase.duration}
                  </div>
                </div>

                <div>
                  <div className="mono-label" style={{ marginBottom: '0.45rem' }}>
                    {phase.signal}
                  </div>
                  <h3 className="method-step__title">{phase.title}</h3>
                  <p className="method-step__summary">{phase.summary}</p>
                </div>

                <div>
                  <div className="mono-label" style={{ marginBottom: '0.85rem' }}>
                    KEY ARTIFACTS
                  </div>
                  <ul className="method-step__deliverables">
                    {phase.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
