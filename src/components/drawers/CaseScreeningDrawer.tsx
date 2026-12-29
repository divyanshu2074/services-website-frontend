import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { CASES_DATA, type CaseStudy } from '../../data/cases';
import { gsap } from '../../engine/gsapSetup';
import { lockScroll } from '../../engine/smoothScroll';
import { soundscape } from '../../engine/soundscape';

interface CaseScreeningDrawerProps {
  caseStudy: CaseStudy | null;
  reducedMotion: boolean;
  onClose: () => void;
  onSelectCase: (cs: CaseStudy) => void;
  onOpenBrief: (context: string) => void;
}

export function CaseScreeningDrawer({
  caseStudy,
  reducedMotion,
  onClose,
  onSelectCase,
  onOpenBrief,
}: CaseScreeningDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!caseStudy) return;
    lockScroll(true);
    soundscape.playCinemaBoom();
    if (panelRef.current) panelRef.current.scrollTop = 0;
    if (!reducedMotion && panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.65, ease: 'cinemaOut' }
      );
    }
    return () => lockScroll(false);
  }, [caseStudy, reducedMotion]);

  if (!caseStudy) return null;

  const currentIdx = CASES_DATA.findIndex((c) => c.id === caseStudy.id);
  const nextCase = CASES_DATA[(currentIdx + 1) % CASES_DATA.length];

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${caseStudy.title} screening room`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={panelRef} className="drawer-panel drawer-panel--wide">
        <div className="drawer-header">
          <div className="mono-label mono-label--amber">
            SCREENING ROOM // {caseStudy.reel} · {caseStudy.year}
          </div>
          <button
            id="btn-close-case-drawer"
            type="button"
            className="drawer-close"
            onClick={onClose}
          >
            Close <X size={14} />
          </button>
        </div>

        <div className="drawer-body">
          <div className="drawer-hero-media frame-corner">
            <img src={caseStudy.image} alt={caseStudy.title} />
          </div>

          <div>
            <div className="mono-label">
              {caseStudy.client} · {caseStudy.industry} · {caseStudy.duration}
            </div>
            <h2
              className="display-title"
              style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.2rem)', marginTop: '0.6rem', lineHeight: 1.02 }}
            >
              {caseStudy.title}
            </h2>
            <p style={{ marginTop: '0.9rem', fontSize: 'var(--text-lead)', color: 'var(--text-secondary)' }}>
              {caseStudy.summary}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
            <div>
              <div className="mono-label mono-label--amber" style={{ marginBottom: '0.65rem' }}>
                01 // THE CHALLENGE
              </div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65 }}>{caseStudy.challenge}</p>
            </div>
            <div>
              <div className="mono-label mono-label--amber" style={{ marginBottom: '0.65rem' }}>
                02 // THE SOLUTION
              </div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65 }}>{caseStudy.solution}</p>
            </div>
          </div>

          <div>
            <div className="mono-label mono-label--amber" style={{ marginBottom: '0.85rem' }}>
              03 // VERIFIED BEFORE &amp; AFTER
            </div>
            <table className="ba-table">
              <thead>
                <tr>
                  <th>Metric</th>
                  <th>Baseline</th>
                  <th>After Ship</th>
                </tr>
              </thead>
              <tbody>
                {caseStudy.beforeAfter.map((row) => (
                  <tr key={row.metric}>
                    <td style={{ color: 'var(--text-primary)' }}>{row.metric}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{row.before}</td>
                    <td style={{ color: 'var(--accent-tungsten)', fontWeight: 500 }}>{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <div className="mono-label" style={{ marginBottom: '0.85rem' }}>
              ARCHITECTURE HIGHLIGHTS
            </div>
            <ul className="method-step__deliverables">
              {caseStudy.architectureHighlights.map((h) => (
                <li key={h} style={{ fontSize: '0.84rem', color: 'var(--text-primary)' }}>
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <blockquote
            style={{
              padding: '1.6rem 1.8rem',
              background: 'var(--bg-surface)',
              borderLeft: '2px solid var(--accent-tungsten)',
            }}
          >
            <p className="serif-accent" style={{ fontSize: '1.55rem', lineHeight: 1.3, color: 'var(--text-primary)' }}>
              “{caseStudy.quote.text}”
            </p>
            <footer className="mono-label" style={{ marginTop: '0.75rem' }}>
              — {caseStudy.quote.attribution}
            </footer>
          </blockquote>

          <div className="stack-chips">
            {caseStudy.stack.map((tech) => (
              <span key={tech} className="stack-chip">
                {tech}
              </span>
            ))}
          </div>

          <div
            style={{
              paddingTop: '1.4rem',
              borderTop: '1px solid var(--border-hairline)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                onClose();
                onOpenBrief(caseStudy.industry);
              }}
            >
              Build Something Similar <ArrowUpRight size={15} />
            </button>

            <button
              id="btn-next-case"
              type="button"
              className="btn-ghost"
              onClick={() => onSelectCase(nextCase)}
            >
              Next Feature: {nextCase.reel} <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
