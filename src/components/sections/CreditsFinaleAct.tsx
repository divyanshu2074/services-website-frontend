import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { gsap } from '../../engine/gsapSetup';

interface CreditsFinaleActProps {
  reducedMotion: boolean;
  onOpenBrief: () => void;
  onReplayIntro: () => void;
}

export function CreditsFinaleAct({
  reducedMotion,
  onOpenBrief,
  onReplayIntro,
}: CreditsFinaleActProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { fontVariationSettings: "'wdth' 88, 'wght' 700", opacity: 0.45, y: 45 },
        {
          fontVariationSettings: "'wdth' 124, 'wght' 850",
          opacity: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 25%',
            scrub: true,
          },
        }
      );

      gsap.from('.billing-pair', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.05,
        ease: 'cinemaOut',
        scrollTrigger: {
          trigger: '.billing-credits',
          start: 'top 85%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <footer
      id="act-credits"
      ref={sectionRef}
      className="act-credits"
      aria-label="End credits and project inquiry"
    >
      <div className="container">
        <div className="finale-cta-block">
          <div className="mono-label mono-label--amber">
            REEL 10 // END CREDITS &amp; NEXT PRODUCTION
          </div>
          <h2 ref={headlineRef} className="finale-headline">
            Let’s <span className="serif-accent" style={{ color: 'var(--accent-tungsten-bright)', textTransform: 'none' }}>Roll</span> Camera
          </h2>
          <p
            style={{
              maxWidth: '54ch',
              marginInline: 'auto',
              color: 'var(--text-secondary)',
              fontSize: 'var(--text-lead)',
            }}
          >
            Bring us the transformation your roadmap has deferred for two quarters. Our principal
            architects reply inside one business day.
          </p>

          <div className="finale-actions">
            <button
              id="btn-finale-brief"
              type="button"
              className="btn-primary"
              data-cursor="BRIEF"
              onClick={onOpenBrief}
            >
              Start Your Brief <ArrowUpRight size={15} />
            </button>
            <button
              id="btn-replay-intro"
              type="button"
              className="btn-ghost"
              data-cursor="REPLAY"
              onClick={onReplayIntro}
            >
              <RotateCcw size={14} /> Replay Opening Sequence
            </button>
          </div>
        </div>

        <div className="billing-credits">
          <div className="mono-label">A {SITE_CONFIG.brand} PRODUCTION · GLOBAL LEADERSHIP BILLING</div>
          <div className="billing-credits__grid">
            {SITE_CONFIG.billingCredits.map((credit) => (
              <div key={credit.role} className="billing-pair">
                <span className="billing-role">{credit.role}</span>
                <span className="billing-name">{credit.name}</span>
              </div>
            ))}
          </div>

          <div className="hubs-row">
            {SITE_CONFIG.hubs.map((hub) => (
              <div key={hub.city} className="hub-card">
                <div className="mono-label mono-label--amber">{hub.region}</div>
                <div
                  className="display-title"
                  style={{ fontSize: '1.15rem', marginTop: '0.35rem', letterSpacing: '0.04em' }}
                >
                  {hub.city}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                  {hub.role}
                </div>
                <div className="mono-label" style={{ marginTop: '0.55rem', fontSize: '0.6rem' }}>
                  {hub.timezone} · {hub.coordinates}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            © {SITE_CONFIG.editionYear} {SITE_CONFIG.brandMark} — {SITE_CONFIG.tagline}
          </div>
          <div>{SITE_CONFIG.contactEmail}</div>
          <div>2.39:1 WEB EDITION · EDITABLE TEMPLATE</div>
        </div>
      </div>
    </footer>
  );
}
