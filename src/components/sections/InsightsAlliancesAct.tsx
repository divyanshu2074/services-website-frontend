import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { INSIGHTS_DATA, type InsightDispatch } from '../../data/insights';
import { SITE_CONFIG } from '../../data/siteConfig';
import { gsap } from '../../engine/gsapSetup';
import { getScrollVelocity } from '../../engine/smoothScroll';

interface InsightsAlliancesActProps {
  reducedMotion: boolean;
  onSelectInsight: (insight: InsightDispatch) => void;
}

export function InsightsAlliancesAct({
  reducedMotion,
  onSelectInsight,
}: InsightsAlliancesActProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const rowARef = useRef<HTMLDivElement>(null);
  const rowBRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rowA = rowARef.current;
    const rowB = rowBRef.current;
    if (!rowA || !rowB || reducedMotion) return;

    let posA = 0;
    let posB = -50;
    let skew = 0;
    let rafId = 0;

    const tick = () => {
      const vel = getScrollVelocity();
      const boost = Math.min(4.5, Math.abs(vel) * 0.12);
      const dirA = vel < -0.5 ? -1 : 1;

      posA -= (0.028 + boost * 0.04) * dirA;
      posB += (0.022 + boost * 0.036) * dirA;

      if (posA <= -50) posA = 0;
      if (posA > 0) posA = -50;
      if (posB >= 0) posB = -50;
      if (posB < -50) posB = 0;

      skew += (Math.max(-5, Math.min(5, vel * -0.18)) - skew) * 0.12;

      rowA.style.transform = `translate3d(${posA}%, 0, 0) skewX(${skew}deg)`;
      rowB.style.transform = `translate3d(${posB}%, 0, 0) skewX(${-skew * 0.8}deg)`;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const ctx = gsap.context(() => {
      gsap.from('.dispatch-card', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'cinemaOut',
        scrollTrigger: {
          trigger: '.dispatches-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [reducedMotion]);

  const rowAItems = [...SITE_CONFIG.alliancesRowA, ...SITE_CONFIG.alliancesRowA];
  const rowBItems = [...SITE_CONFIG.alliancesRowB, ...SITE_CONFIG.alliancesRowB];

  return (
    <section
      id="act-insights"
      ref={sectionRef}
      className="act-insights"
      aria-label="Ecosystem alliances and research dispatches"
    >
      <div className="marquee-band" aria-label="Ecosystem partnerships and capability domains">
        <div ref={rowARef} className="marquee-row">
          {rowAItems.map((item, i) => (
            <span key={`a-${i}`} className="marquee-token">
              <span>{item}</span>
              <span className="marquee-diamond" aria-hidden="true" />
            </span>
          ))}
        </div>
        <div ref={rowBRef} className="marquee-row marquee-row--outline">
          {rowBItems.map((item, i) => (
            <span key={`b-${i}`} className="marquee-token">
              <span>{item}</span>
              <span className="marquee-diamond" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
        >
          <div>
            <div className="mono-label mono-label--amber">
              REEL 09 // RESEARCH &amp; DISPATCHES
            </div>
            <h2 className="display-title" style={{ fontSize: 'var(--text-h2)', marginTop: '0.7rem' }}>
              Field <span className="serif-accent">Notes</span>
            </h2>
          </div>
          <p style={{ maxWidth: '42ch', color: 'var(--text-secondary)', fontSize: 'var(--text-body)' }}>
            Engineering perspectives published straight from active client programs — zero ghostwritten hype.
          </p>
        </div>

        <div className="dispatches-grid">
          {INSIGHTS_DATA.map((dispatch) => (
            <button
              key={dispatch.id}
              id={`dispatch-card-${dispatch.id}`}
              type="button"
              className="dispatch-card frame-corner"
              data-cursor="READ"
              onClick={() => onSelectInsight(dispatch)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                <span className="mono-label mono-label--amber">{dispatch.issue}</span>
                <span className="mono-label">{dispatch.category}</span>
              </div>

              <h3 className="dispatch-card__title">{dispatch.title}</h3>
              <p className="dispatch-card__excerpt">{dispatch.excerpt}</p>

              <div className="dispatch-card__foot">
                <div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-primary)' }}>
                    {dispatch.author}
                  </div>
                  <div className="mono-label" style={{ marginTop: '0.2rem' }}>
                    {dispatch.date} · {dispatch.readTime}
                  </div>
                </div>
                <ArrowUpRight size={16} color="var(--accent-tungsten)" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
