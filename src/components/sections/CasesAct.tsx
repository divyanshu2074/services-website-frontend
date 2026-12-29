import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { CASES_DATA, type CaseStudy } from '../../data/cases';
import { gsap } from '../../engine/gsapSetup';

interface CasesActProps {
  reducedMotion: boolean;
  onSelectCase: (cs: CaseStudy) => void;
}

export function CasesAct({ reducedMotion, onSelectCase }: CasesActProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.case-plate').forEach((plate) => {
        const img = plate.querySelector('.case-plate__img');

        // Shutter clip-path reveal as each feature plate scrolls into view
        gsap.fromTo(
          plate,
          { clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.35, y: 40 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            y: 0,
            duration: 1.05,
            ease: 'cinemaOut',
            scrollTrigger: {
              trigger: plate,
              start: 'top 84%',
              once: true,
            },
          }
        );

        // Inverted scrubbed parallax inside widescreen frame
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: plate,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="act-cases"
      ref={sectionRef}
      className="act-cases"
      aria-label="Selected client case studies"
    >
      <div className="container">
        <div className="act-cases__head">
          <div>
            <div className="mono-label mono-label--amber">REEL 06 // SELECTED FEATURES</div>
            <h2 className="display-title" style={{ fontSize: 'var(--text-h2)', marginTop: '0.7rem' }}>
              Proof on <span className="serif-accent">Screen</span>
            </h2>
          </div>
          <p style={{ maxWidth: '46ch', color: 'var(--text-secondary)', fontSize: 'var(--text-body)' }}>
            Representative enterprise transformations structured as editable template case studies.
            Select any plate to enter the full Screening Room dossier.
          </p>
        </div>

        <div className="act-cases__stack">
          {CASES_DATA.map((cs) => (
            <button
              key={cs.id}
              id={`case-plate-${cs.id}`}
              type="button"
              className="case-plate frame-corner"
              data-cursor="SCREEN CASE"
              onClick={() => onSelectCase(cs)}
            >
              <div className="case-plate__media">
                <img src={cs.image} alt={cs.title} className="case-plate__img" />
                <span className="case-plate__overlay-tag">
                  {cs.reel} · {cs.year}
                </span>
              </div>

              <div className="case-plate__content">
                <div>
                  <div className="mono-label mono-label--amber">
                    {cs.industry} // {cs.duration}
                  </div>
                  <h3 className="case-plate__title">{cs.title}</h3>
                  <p className="case-plate__summary">{cs.summary}</p>
                </div>

                <div>
                  <div className="stack-chips" style={{ marginBottom: '1.35rem' }}>
                    {cs.stack.slice(0, 4).map((tech) => (
                      <span key={tech} className="stack-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="case-plate__metric-row">
                    <div>
                      <div className="case-plate__kpi">{cs.headlineMetric}</div>
                      <div className="mono-label" style={{ marginTop: '0.3rem' }}>
                        {cs.headlineLabel}
                      </div>
                    </div>
                    <span className="case-plate__open">
                      Open Screening <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
