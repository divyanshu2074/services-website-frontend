import { Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../../data/siteConfig';

interface MovieIntroOverlayProps {
  visible: boolean;
  onEnter: () => void;
}

const CREDIT_BEATS = [
  'AN INTERACTIVE FIRST-PERSON 3D EXPERIENCE',
  '10 GATES · TUNNELS · PORTALS · SPELLS',
  '108 HIDDEN EASTER EGGS CONCEALED INSIDE',
  'ENTERPRISE AI · CLOUD · CORE MODERNIZATION',
];

export function MovieIntroOverlay({ visible, onEnter }: MovieIntroOverlayProps) {
  const [beat, setBeat] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const id = window.setInterval(() => {
      setBeat((b) => (b + 1) % CREDIT_BEATS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [visible]);

  if (!visible) return null;

  const triggerEnter = () => {
    if (leaving) return;
    setLeaving(true);
    onEnter();
  };

  return (
    <div
      className={`fp-intro ${leaving ? 'is-leaving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Enter MONOLITH 3D Sanctum"
    >
      <div className="fp-intro__bar fp-intro__bar--top" aria-hidden="true" />
      <div className="fp-intro__bar fp-intro__bar--bottom" aria-hidden="true" />

      <div className="fp-intro__content">
        <div className="fp-intro__studio-line">{CREDIT_BEATS[beat]}</div>
        <h1 className="fp-intro__title">{SITE_CONFIG.brand}</h1>
        <p className="fp-intro__sub">
          Scroll to fly first-person through ten monumental 3D gates, tunnels &amp; portals.
          Cast spells with keys <strong>1–5</strong>. Click glowing relics to unlock secrets.
        </p>

        <div className="fp-intro__actions">
          <button
            id="btn-enter-sanctum"
            type="button"
            className="btn-primary fp-intro__btn"
            onClick={triggerEnter}
          >
            <Sparkles size={15} /> Open the Gate &amp; Enter
          </button>
        </div>

        <div className="fp-intro__hint">
          TIP: ENABLE SOUND FOR D-MINOR CINEMA SCORE &amp; SPELL HARMONICS
        </div>
      </div>
    </div>
  );
}
