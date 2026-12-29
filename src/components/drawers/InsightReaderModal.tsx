import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { InsightDispatch } from '../../data/insights';
import { gsap } from '../../engine/gsapSetup';
import { lockScroll } from '../../engine/smoothScroll';

interface InsightReaderModalProps {
  insight: InsightDispatch | null;
  reducedMotion: boolean;
  onClose: () => void;
}

export function InsightReaderModal({ insight, reducedMotion, onClose }: InsightReaderModalProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!insight) return;
    lockScroll(true);
    if (!reducedMotion && cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { y: 28, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'cinemaOut' }
      );
    }
    return () => lockScroll(false);
  }, [insight, reducedMotion]);

  if (!insight) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={insight.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={cardRef} className="modal-card">
        <div className="drawer-header">
          <div className="mono-label mono-label--amber">
            {insight.issue} // {insight.category} · {insight.readTime}
          </div>
          <button
            id="btn-close-insight-modal"
            type="button"
            className="drawer-close"
            onClick={onClose}
          >
            Close <X size={14} />
          </button>
        </div>

        <div className="drawer-body">
          <div>
            <h2
              className="serif-accent"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 2.85rem)', lineHeight: 1.1, color: 'var(--text-primary)' }}
            >
              {insight.title}
            </h2>
            <div className="mono-label" style={{ marginTop: '0.85rem' }}>
              BY {insight.author} — {insight.authorRole} ({insight.date})
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            {insight.paragraphs.map((p, i) => (
              <p key={i} style={{ color: 'var(--text-secondary)', fontSize: '1.02rem', lineHeight: 1.72 }}>
                {p}
              </p>
            ))}
          </div>

          <div
            style={{
              padding: '1.35rem 1.5rem',
              background: 'var(--bg-surface)',
              borderTop: '1px solid var(--accent-tungsten)',
            }}
          >
            <div className="mono-label mono-label--amber" style={{ marginBottom: '0.8rem' }}>
              EXECUTIVE TAKEAWAYS
            </div>
            <ul className="method-step__deliverables">
              {insight.keyTakeaways.map((t) => (
                <li key={t} style={{ fontSize: '0.86rem', color: 'var(--text-primary)' }}>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
