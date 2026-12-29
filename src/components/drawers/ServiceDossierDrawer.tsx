import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { ServiceCapability } from '../../data/services';
import { startDataPrismCanvas } from '../../engine/DataPrismCanvas';
import { gsap } from '../../engine/gsapSetup';
import { lockScroll } from '../../engine/smoothScroll';
import { soundscape } from '../../engine/soundscape';

interface ServiceDossierDrawerProps {
  service: ServiceCapability | null;
  reducedMotion: boolean;
  onClose: () => void;
  onScopeService: (serviceTitle: string) => void;
}

function DrawerDataCanvas({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    return startDataPrismCanvas(ref.current, reducedMotion);
  }, [reducedMotion]);
  return <canvas ref={ref} style={{ width: '100%', height: '100%' }} />;
}

export function ServiceDossierDrawer({
  service,
  reducedMotion,
  onClose,
  onScopeService,
}: ServiceDossierDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!service) return;
    lockScroll(true);
    soundscape.playCinemaBoom();
    if (!reducedMotion && panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.62, ease: 'cinemaOut' }
      );
    }
    return () => lockScroll(false);
  }, [service, reducedMotion]);

  if (!service) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${service.title} dossier`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={panelRef} className="drawer-panel">
        <div className="drawer-header">
          <div>
            <span className="mono-label mono-label--amber">
              {service.reel} // {service.code}
            </span>
          </div>
          <button
            id="btn-close-service-drawer"
            type="button"
            className="drawer-close"
            onClick={onClose}
          >
            Close <X size={14} />
          </button>
        </div>

        <div className="drawer-body">
          <div className="drawer-hero-media frame-corner">
            {service.visualType === 'data-canvas' ? (
              <DrawerDataCanvas reducedMotion={reducedMotion} />
            ) : (
              <img src={service.image} alt={service.title} />
            )}
          </div>

          <div>
            <div className="mono-label">TYPICAL ENGAGEMENT: {service.duration}</div>
            <h2 className="display-title" style={{ fontSize: 'var(--text-h2)', marginTop: '0.55rem' }}>
              {service.title}
            </h2>
            <p style={{ marginTop: '1rem', fontSize: 'var(--text-lead)', color: 'var(--text-primary)' }}>
              {service.tagline}
            </p>
            <p style={{ marginTop: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              {service.summary}
            </p>
          </div>

          <div
            style={{
              padding: '1.35rem 1.5rem',
              background: 'var(--bg-surface)',
              borderLeft: '2px solid var(--accent-tungsten)',
            }}
          >
            <div className="display-title" style={{ fontSize: '2.4rem', color: 'var(--accent-tungsten)' }}>
              {service.outcomeMetric}
            </div>
            <div className="mono-label" style={{ marginTop: '0.35rem' }}>
              {service.outcomeLabel}
            </div>
            <p style={{ marginTop: '0.75rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              {service.executiveNote}
            </p>
          </div>

          <div>
            <div className="mono-label mono-label--amber" style={{ marginBottom: '0.9rem' }}>
              CORE DELIVERABLES
            </div>
            <ul className="method-step__deliverables">
              {service.deliverables.map((d) => (
                <li key={d} style={{ fontSize: '0.86rem', color: 'var(--text-primary)' }}>
                  {d}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mono-label" style={{ marginBottom: '0.85rem' }}>
              REPRESENTATIVE STACK
            </div>
            <div className="stack-chips">
              {service.stack.map((tech) => (
                <span key={tech} className="stack-chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-hairline)' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                onClose();
                onScopeService(service.shortTitle);
              }}
            >
              Scope {service.shortTitle} <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
