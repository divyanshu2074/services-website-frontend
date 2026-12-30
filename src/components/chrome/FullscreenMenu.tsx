import { useEffect, useRef, useState } from 'react';
import capAi from '../../assets/cinema/cap-ai.jpg';
import capCloud from '../../assets/cinema/cap-cloud.jpg';
import capModernization from '../../assets/cinema/cap-modernization.jpg';
import capProduct from '../../assets/cinema/cap-product.jpg';
import capSecurity from '../../assets/cinema/cap-security.jpg';
import caseEnergy from '../../assets/cinema/case-energy.jpg';
import caseFintech from '../../assets/cinema/case-fintech.jpg';
import caseHealthcare from '../../assets/cinema/case-healthcare.jpg';
import caseMobility from '../../assets/cinema/case-mobility.jpg';
import heroMonolith from '../../assets/cinema/hero-monolith.jpg';
import { SITE_CONFIG } from '../../data/siteConfig';
import { gsap } from '../../engine/gsapSetup';
import { lockScroll } from '../../engine/smoothScroll';
import { soundscape } from '../../engine/soundscape';

const PREVIEW_MAP: Record<string, string> = {
  'act-hero': heroMonolith,
  'act-prologue': capModernization,
  'act-capabilities': capAi,
  'act-platforms': capCloud,
  'act-method': capProduct,
  'act-cases': caseFintech,
  'act-impact': caseEnergy,
  'act-radar': caseHealthcare,
  'act-insights': caseMobility,
  'act-credits': capSecurity,
};

interface FullscreenMenuProps {
  open: boolean;
  activeChapterId: string;
  onClose: () => void;
  onOpenBrief: () => void;
}

export function FullscreenMenu({ open, activeChapterId, onClose, onOpenBrief }: FullscreenMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const el = menuRef.current;
    if (el) {
      gsap.fromTo(
        el,
        { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.4 },
        { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.62, ease: 'shutterSnap' }
      );
      gsap.fromTo(
        el.querySelectorAll('.cinema-menu__item'),
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.035, delay: 0.14, ease: 'cinemaOut' }
      );
    }
    return () => {
      lockScroll(false);
    };
  }, [open]);

  if (!open) return null;

  const currentPreviewId = hoveredId ?? activeChapterId;
  const previewSrc = PREVIEW_MAP[currentPreviewId] ?? heroMonolith;
  const activeMeta = SITE_CONFIG.chapters.find((c) => c.id === currentPreviewId) ?? SITE_CONFIG.chapters[0];

  return (
    <div
      id="fullscreen-menu"
      ref={menuRef}
      className="cinema-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Chapter index navigation"
    >
      <div className="cinema-menu__list">
        <div className="mono-label mono-label--amber" style={{ marginBottom: '1rem' }}>
          FEATURE INDEX — 10 ACTS
        </div>
        {SITE_CONFIG.chapters.map((chapter, idx) => (
          <button
            key={chapter.id}
            type="button"
            className={`cinema-menu__item ${chapter.id === activeChapterId ? 'is-active' : ''}`}
            onMouseEnter={() => {
              setHoveredId(chapter.id);
              soundscape.playShutterTick(0.92);
            }}
            onClick={() => {
              onClose();
              const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
              const pct = idx === 0 ? 0.015 : Math.min(0.985, idx / SITE_CONFIG.chapters.length + 0.025);
              window.setTimeout(() => window.scrollTo({ top: Math.round(pct * maxScroll), behavior: 'smooth' }), 80);
            }}
            data-cursor="JUMP"
          >
            <span className="cinema-menu__item-left">
              <span className="cinema-menu__reel">{chapter.reel}</span>
              <span className="cinema-menu__title">{chapter.title}</span>
            </span>
            <span className="cinema-menu__sub">{chapter.subtitle}</span>
          </button>
        ))}
      </div>

      <div className="cinema-menu__preview">
        <div className="cinema-menu__plate frame-corner">
          <img src={previewSrc} alt={`${activeMeta.title} cinema preview frame`} />
        </div>
        <div>
          <div className="mono-label mono-label--amber">
            REEL {activeMeta.reel} // {activeMeta.timecode}
          </div>
          <p style={{ marginTop: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
            {activeMeta.subtitle} — {SITE_CONFIG.tagline}
          </p>
        </div>
        <div className="cinema-menu__footer">
          <div>
            <div className="mono-label" style={{ marginBottom: '0.3rem' }}>
              NEW PROGRAMS
            </div>
            <div>{SITE_CONFIG.contactEmail}</div>
          </div>
          <div>
            <div className="mono-label" style={{ marginBottom: '0.3rem' }}>
              GLOBAL HUBS
            </div>
            <div>BLR · LON · NYC · BER · SGP</div>
          </div>
        </div>
        <div>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              onClose();
              onOpenBrief();
            }}
          >
            Start Project Brief
          </button>
        </div>
      </div>
    </div>
  );
}
