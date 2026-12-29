import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SERVICES_DATA, type ServiceCapability } from '../../data/services';
import { startDataPrismCanvas } from '../../engine/DataPrismCanvas';
import { gsap } from '../../engine/gsapSetup';
import { getScrollVelocity } from '../../engine/smoothScroll';

interface CapabilitiesActProps {
  reducedMotion: boolean;
  onSelectService: (service: ServiceCapability) => void;
}

function DataPrismVisual({ reducedMotion }: { reducedMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    return startDataPrismCanvas(canvasRef.current, reducedMotion);
  }, [reducedMotion]);

  return <canvas ref={canvasRef} aria-label="Live optical data stream visualization" />;
}

export function CapabilitiesAct({ reducedMotion, onSelectService }: CapabilitiesActProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!section || !track || !viewport) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 769px)', () => {
      if (reducedMotion) return;

      const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth + 60);
      const skewSetters = gsap.utils.toArray<HTMLElement>('.cap-card').map((card) =>
        gsap.quickSetter(card, 'skewX', 'deg')
      );

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(1200, getDistance() * 1.15)}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (fillRef.current) {
              fillRef.current.style.transform = `scaleX(${Math.max(0.08, self.progress)})`;
            }
            const idx = Math.min(
              SERVICES_DATA.length - 1,
              Math.floor(self.progress * SERVICES_DATA.length)
            );
            setActiveIndex(idx);

            // Subtle cinema velocity skew when scrolling quickly
            const velSkew = Math.max(-3.5, Math.min(3.5, getScrollVelocity() * -0.14));
            skewSetters.forEach((setter) => setter(velSkew));
          },
          onScrubComplete: () => {
            skewSetters.forEach((setter) => setter(0));
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      id="act-capabilities"
      ref={sectionRef}
      className="act-capabilities"
      aria-label="Core service capabilities film reel"
    >
      <div className="act-capabilities__pin-stage">
        <div className="container">
          <div className="act-capabilities__header">
            <div>
              <div className="mono-label mono-label--amber">
                REEL 03 // SIX CORE CAPABILITIES
              </div>
              <h2 className="display-title act-capabilities__heading">
                Engineering <span className="serif-accent">Practices</span>
              </h2>
            </div>

            <div className="act-capabilities__reel-status">
              <div className="mono-label">
                FRAME 0{activeIndex + 1} / 0{SERVICES_DATA.length} — {SERVICES_DATA[activeIndex].code}
              </div>
              <div className="reel-progress-bar">
                <div ref={fillRef} className="reel-progress-bar__fill" />
              </div>
            </div>
          </div>
        </div>

        <div ref={viewportRef} className="act-capabilities__viewport">
          <div ref={trackRef} className="act-capabilities__track">
            {SERVICES_DATA.map((service) => (
              <button
                key={service.id}
                id={`cap-card-${service.id}`}
                type="button"
                className="cap-card"
                data-cursor="OPEN DOSSIER"
                onClick={() => onSelectService(service)}
              >
                <div className="cap-card__media">
                  {service.visualType === 'data-canvas' ? (
                    <DataPrismVisual reducedMotion={reducedMotion} />
                  ) : (
                    <img src={service.image} alt={service.title} />
                  )}
                  <div className="cap-card__media-overlay">
                    <span className="mono-label mono-label--amber">{service.reel}</span>
                    <span className="mono-label" style={{ color: 'var(--text-primary)' }}>
                      {service.duration}
                    </span>
                  </div>
                </div>

                <div className="cap-card__body">
                  <div className="mono-label">{service.code}</div>
                  <h3 className="cap-card__title">{service.title}</h3>
                  <p className="cap-card__desc">{service.tagline}</p>

                  <div className="cap-card__foot">
                    <div>
                      <div className="cap-card__metric">{service.outcomeMetric}</div>
                      <div className="mono-label" style={{ marginTop: '0.25rem' }}>
                        {service.outcomeLabel}
                      </div>
                    </div>
                    <span className="cap-card__cta">
                      Dossier <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
