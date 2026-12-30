import { CheckCircle2, Send, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { SERVICES_DATA } from '../../data/services';
import { SITE_CONFIG } from '../../data/siteConfig';
import { eggStore } from '../../engine/easterEggStore';
import { gsap } from '../../engine/gsapSetup';
import { lockScroll } from '../../engine/smoothScroll';
import { soundscape } from '../../engine/soundscape';

interface ProjectBriefDrawerProps {
  open: boolean;
  initialScope?: string;
  reducedMotion: boolean;
  onClose: () => void;
}

export function ProjectBriefDrawer({
  open,
  initialScope,
  reducedMotion,
  onClose,
}: ProjectBriefDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [budget, setBudget] = useState('$150k – $500k');
  const [timeline, setTimeline] = useState('Next 30 days');
  const [selectedCaps, setSelectedCaps] = useState<string[]>(() =>
    initialScope ? Array.from(new Set(['Enterprise AI', initialScope])) : ['Enterprise AI']
  );
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    soundscape.playCinemaBoom();
    if (!reducedMotion && panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.58, ease: 'cinemaOut' }
      );
    }
    return () => lockScroll(false);
  }, [open, reducedMotion]);

  if (!open) return null;

  const handleClose = () => {
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  const toggleCap = (cap: string) => {
    setSelectedCaps((prev) =>
      prev.includes(cap) ? prev.filter((item) => item !== cap) : [...prev, cap]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Please share your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid work email.';
    }
    if (brief.trim().length < 12) {
      nextErrors.brief = 'Share a short summary of your challenge (12+ characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    soundscape.playShutterTick(1.4);
    if (/easter\s*egg|magic/i.test(brief)) {
      eggStore.unlock('egg-hud-15');
    }
    setSubmitted(true);
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Start a project brief"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div ref={panelRef} className="drawer-panel">
        <div className="drawer-header">
          <div className="mono-label mono-label--amber">
            PRODUCTION BRIEF // DIRECT TO PRINCIPAL ARCHITECTS
          </div>
          <button
            id="btn-close-brief-drawer"
            type="button"
            className="drawer-close"
            onClick={handleClose}
          >
            Close <X size={14} />
          </button>
        </div>

        <div className="drawer-body">
          {submitted ? (
            <div style={{ paddingBlock: '4rem', textAlign: 'center' }}>
              <CheckCircle2 size={46} color="var(--accent-tungsten)" style={{ marginInline: 'auto' }} />
              <div className="mono-label mono-label--amber" style={{ marginTop: '1.25rem' }}>
                SLATE RECEIVED · DEMO TEMPLATE MODE
              </div>
              <h2 className="display-title" style={{ fontSize: 'var(--text-h2)', marginTop: '0.7rem' }}>
                Ready to Roll
              </h2>
              <p
                style={{
                  maxWidth: '46ch',
                  margin: '1rem auto 2rem',
                  color: 'var(--text-secondary)',
                }}
              >
                Thank you, <strong>{name}</strong>. This template confirmation is client-side — connect
                your CRM or API endpoint inside <code>ProjectBriefDrawer.tsx</code> to route submissions
                to <strong>{SITE_CONFIG.contactEmail}</strong>.
              </p>
              <button type="button" className="btn-ghost" onClick={handleClose}>
                Return to Feature
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div>
                <h2 className="display-title" style={{ fontSize: 'var(--text-h2)' }}>
                  Initiate <span className="serif-accent">Program</span>
                </h2>
                <p style={{ marginTop: '0.7rem', color: 'var(--text-secondary)' }}>
                  Tell us what you are modernizing, launching, or scaling. No sales intermediaries —
                  principal architects respond inside 24 hours.
                </p>
              </div>

              <div className="field" style={{ marginTop: '1.75rem' }}>
                <label>Capabilities in Scope</label>
                <div className="chip-select">
                  {SERVICES_DATA.map((s) => {
                    const active = selectedCaps.includes(s.shortTitle);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        className={`chip-toggle ${active ? 'is-selected' : ''}`}
                        onClick={() => toggleCap(s.shortTitle)}
                      >
                        {s.shortTitle}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="brief-grid" style={{ marginTop: '1.5rem' }}>
                <div className="field">
                  <label htmlFor="brief-name">Your Name *</label>
                  <input
                    id="brief-name"
                    type="text"
                    placeholder="Jordan Vance"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="field">
                  <label htmlFor="brief-email">Work Email *</label>
                  <input
                    id="brief-email"
                    type="email"
                    placeholder="jordan@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>

                <div className="field">
                  <label htmlFor="brief-company">Organization</label>
                  <input
                    id="brief-company"
                    type="text"
                    placeholder="Acme Systems"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="brief-budget">Target Investment Band</label>
                  <select
                    id="brief-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    <option>$50k – $150k</option>
                    <option>$150k – $500k</option>
                    <option>$500k – $1.5M</option>
                    <option>$1.5M+ Enterprise Program</option>
                  </select>
                </div>

                <div className="field field--full">
                  <label htmlFor="brief-timeline">Desired Kickoff Window</label>
                  <select
                    id="brief-timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                  >
                    <option>Immediate (2 weeks)</option>
                    <option>Next 30 days</option>
                    <option>Next quarter</option>
                    <option>Exploratory architecture review</option>
                  </select>
                </div>

                <div className="field field--full">
                  <label htmlFor="brief-summary">Program Objective &amp; Constraints *</label>
                  <textarea
                    id="brief-summary"
                    rows={4}
                    placeholder="Outline your core system goals, AI governance needs, or target launch date..."
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                  />
                  {errors.brief && <span className="field-error">{errors.brief}</span>}
                </div>
              </div>

              <div
                style={{
                  marginTop: '1.75rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <span className="mono-label">NDA AVAILABLE UPON REQUEST</span>
                <button id="btn-submit-brief" type="submit" className="btn-primary">
                  Transmit Brief <Send size={14} />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
