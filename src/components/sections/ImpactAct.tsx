import { useEffect, useRef, useState } from 'react';
import capCloud from '../../assets/cinema/cap-cloud.jpg';
import { SITE_CONFIG } from '../../data/siteConfig';
import { gsap } from '../../engine/gsapSetup';

interface ImpactActProps {
  reducedMotion: boolean;
}

export function ImpactAct({ reducedMotion }: ImpactActProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const [values, setValues] = useState<number[]>(() =>
    SITE_CONFIG.kpis.map((k) => (reducedMotion ? k.value : 0))
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Slow-zoom background plate
      gsap.fromTo(
        bgRef.current,
        { scale: 1.0, yPercent: -5 },
        {
          scale: 1.14,
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Rolling odometer counters triggered once entering view
      const state = SITE_CONFIG.kpis.map(() => ({ v: 0 }));
      gsap.to(state, {
        v: (i: number) => SITE_CONFIG.kpis[i].value,
        duration: 1.9,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.kpi-grid',
          start: 'top 80%',
          once: true,
        },
        onUpdate: () => {
          setValues(state.map((s) => s.v));
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="act-impact"
      ref={sectionRef}
      className="act-impact"
      aria-label="Verified impact telemetry"
    >
      <img
        ref={bgRef}
        src={capCloud}
        alt="Architectural cloud infrastructure skybridges backdrop"
        className="act-impact__bg"
      />
      <div className="act-impact__scrim" aria-hidden="true" />

      <div className="container act-impact__inner">
        <div className="mono-label mono-label--amber">
          REEL 07 // BOX OFFICE &amp; TELEMETRY
        </div>
        <h2 className="display-title" style={{ fontSize: 'var(--text-h2)', marginTop: '0.7rem', maxWidth: '18ch' }}>
          Measured in <span className="serif-accent">Production</span>
        </h2>

        <div className="kpi-grid">
          {SITE_CONFIG.kpis.map((kpi, idx) => {
            const decimals = kpi.decimals ?? 0;
            const rawVal = reducedMotion ? kpi.value : (values[idx] ?? 0);
            const displayVal = rawVal.toFixed(decimals);
            return (
              <div key={kpi.id} className="kpi-cell">
                <div className="kpi-cell__num">
                  {kpi.prefix ?? ''}
                  {displayVal}
                  {kpi.suffix}
                </div>
                <div className="kpi-cell__label">{kpi.label}</div>
                <p className="kpi-cell__detail">{kpi.detail}</p>
              </div>
            );
          })}
        </div>

        <div className="recognition-strip">
          {SITE_CONFIG.recognitionSlots.map((slot) => (
            <div key={slot.title} className="recognition-slot">
              <div className="mono-label mono-label--amber">{slot.year} // RECOGNITION SLOT</div>
              <div style={{ marginTop: '0.45rem', fontSize: '0.96rem', fontWeight: 500 }}>
                {slot.title}
              </div>
              <div className="mono-label" style={{ marginTop: '0.35rem', letterSpacing: '0.08em' }}>
                {slot.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
