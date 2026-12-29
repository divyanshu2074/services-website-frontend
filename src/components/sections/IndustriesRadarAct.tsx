import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CASES_DATA, type CaseStudy } from '../../data/cases';
import { INDUSTRIES_DATA } from '../../data/industries';
import { RADAR_BLIPS, RADAR_RINGS, type RadarBlip, type RadarRing } from '../../data/radar';
import { Flip, gsap } from '../../engine/gsapSetup';
import { soundscape } from '../../engine/soundscape';

interface IndustriesRadarActProps {
  reducedMotion: boolean;
  onSelectCase: (cs: CaseStudy) => void;
}

export function IndustriesRadarAct({ reducedMotion, onSelectCase }: IndustriesRadarActProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<SVGGElement>(null);

  const [activeIndustryId, setActiveIndustryId] = useState(INDUSTRIES_DATA[0].id);
  const [ringFilter, setRingFilter] = useState<'ALL' | RadarRing>('ALL');
  const [selectedBlip, setSelectedBlip] = useState<RadarBlip>(RADAR_BLIPS[0]);

  const activeIndustry =
    INDUSTRIES_DATA.find((ind) => ind.id === activeIndustryId) ?? INDUSTRIES_DATA[0];

  const filteredBlips =
    ringFilter === 'ALL'
      ? RADAR_BLIPS
      : RADAR_BLIPS.filter((blip) => blip.ring === ringFilter);

  // Subtle rotating cinema radar sweep needle
  useEffect(() => {
    if (reducedMotion || !sweepRef.current) return;
    const tween = gsap.to(sweepRef.current, {
      rotation: 360,
      duration: 18,
      repeat: -1,
      ease: 'none',
      svgOrigin: '260 260',
    });
    return () => {
      tween.kill();
    };
  }, [reducedMotion]);

  const handleIndustrySwitch = (id: string) => {
    if (id === activeIndustryId) return;
    soundscape.playShutterTick(1.05);

    if (!reducedMotion && panelRef.current) {
      const state = Flip.getState(panelRef.current);
      setActiveIndustryId(id);
      requestAnimationFrame(() => {
        if (!panelRef.current) return;
        Flip.from(state, { duration: 0.45, ease: 'cinemaOut' });
        gsap.fromTo(
          panelRef.current,
          { opacity: 0.35, y: 12 },
          { opacity: 1, y: 0, duration: 0.48, ease: 'cinemaOut' }
        );
      });
    } else {
      setActiveIndustryId(id);
    }
  };

  const getBlipCoords = (blip: RadarBlip) => {
    const maxR = 236;
    const r = (blip.radiusPct / 100) * maxR;
    const rad = (blip.angleDeg * Math.PI) / 180;
    return {
      x: 260 + Math.cos(rad) * r,
      y: 260 + Math.sin(rad) * r,
    };
  };

  const ringColor = (ring: RadarRing) => {
    if (ring === 'ADOPT') return 'var(--ring-adopt)';
    if (ring === 'TRIAL') return 'var(--ring-trial)';
    if (ring === 'ASSESS') return 'var(--ring-assess)';
    return 'var(--ring-hold)';
  };

  const linkedCase = CASES_DATA.find((c) => c.id === activeIndustry.caseRefId) ?? CASES_DATA[0];

  return (
    <section
      id="act-radar"
      ref={sectionRef}
      className="act-radar"
      aria-label="Industries and interactive technology radar"
    >
      <div className="container">
        <div className="mono-label mono-label--amber">
          REEL 08 // VERTICALS &amp; ENGINEERING RADAR
        </div>
        <h2 className="display-title" style={{ fontSize: 'var(--text-h2)', marginTop: '0.7rem' }}>
          Where We <span className="serif-accent">Operate</span>
        </h2>

        <div className="industry-tabs" role="tablist" aria-label="Industry verticals">
          {INDUSTRIES_DATA.map((ind) => (
            <button
              key={ind.id}
              id={`industry-tab-${ind.id}`}
              type="button"
              role="tab"
              aria-selected={ind.id === activeIndustryId}
              className={`industry-tab ${ind.id === activeIndustryId ? 'is-active' : ''}`}
              onClick={() => handleIndustrySwitch(ind.id)}
            >
              {ind.code} · {ind.name}
            </button>
          ))}
        </div>

        <div ref={panelRef} className="industry-panel frame-corner">
          <div>
            <div className="mono-label mono-label--amber">
              {activeIndustry.code} // {activeIndustry.name}
            </div>
            <h3
              className="display-title"
              style={{
                fontSize: 'clamp(1.5rem, 2.6vw, 2.35rem)',
                marginTop: '0.65rem',
                lineHeight: 1.08,
                letterSpacing: '-0.02em',
              }}
            >
              {activeIndustry.headline}
            </h3>
            <p style={{ marginTop: '0.95rem', color: 'var(--text-secondary)', fontSize: 'var(--text-body)' }}>
              {activeIndustry.description}
            </p>
            <div className="stack-chips" style={{ marginTop: '1.4rem' }}>
              {activeIndustry.pressures.map((p) => (
                <span key={p} className="stack-chip">
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.5rem',
              paddingLeft: '0.5rem',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }}>
              {activeIndustry.outcomes.map((o) => (
                <div key={o.label}>
                  <div
                    className="display-title"
                    style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)', color: 'var(--accent-tungsten)' }}
                  >
                    {o.value}
                  </div>
                  <div className="mono-label" style={{ marginTop: '0.3rem' }}>
                    {o.label}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <div className="mono-label" style={{ marginBottom: '0.55rem' }}>
                PRIMARY PRACTICES
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {activeIndustry.linkedCapabilities.join(' · ')}
              </div>
            </div>

            <div>
              <button
                type="button"
                className="btn-ghost"
                data-cursor="SCREEN CASE"
                onClick={() => onSelectCase(linkedCase)}
              >
                Related Case Study <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Concentric Technology Radar */}
        <div className="radar-section">
          <div className="radar-svg-wrap">
            <svg viewBox="0 0 520 520" role="img" aria-label="Interactive technology radar">
              <defs>
                <radialGradient id="sweepGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(232,163,61,0.02)" />
                  <stop offset="100%" stopColor="rgba(232,163,61,0.22)" />
                </radialGradient>
              </defs>

              <circle cx="260" cy="260" r="244" fill="#070709" stroke="rgba(242,239,233,0.14)" />

              {RADAR_RINGS.slice()
                .reverse()
                .map((r) => (
                  <g key={r.name}>
                    <circle
                      cx="260"
                      cy="260"
                      r={r.radius}
                      fill="none"
                      stroke="rgba(242,239,233,0.11)"
                      strokeDasharray={r.name === 'HOLD' ? '3 5' : undefined}
                    />
                    <text
                      x="260"
                      y={260 - r.radius + 14}
                      textAnchor="middle"
                      fill="rgba(242,239,233,0.34)"
                      fontFamily="'IBM Plex Mono', monospace"
                      fontSize="8.5"
                      letterSpacing="2"
                    >
                      {r.name}
                    </text>
                  </g>
                ))}

              <line x1="16" y1="260" x2="504" y2="260" stroke="rgba(242,239,233,0.12)" />
              <line x1="260" y1="16" x2="260" y2="504" stroke="rgba(242,239,233,0.12)" />

              {/* Quadrant headers */}
              <text x="488" y="34" textAnchor="end" fill="#e8a33d" fontFamily="'IBM Plex Mono', monospace" fontSize="9" letterSpacing="1.6">AI &amp; AGENTS</text>
              <text x="488" y="494" textAnchor="end" fill="#73adc7" fontFamily="'IBM Plex Mono', monospace" fontSize="9" letterSpacing="1.6">PLATFORMS &amp; CLOUD</text>
              <text x="32" y="494" textAnchor="start" fill="#bab4aa" fontFamily="'IBM Plex Mono', monospace" fontSize="9" letterSpacing="1.6">DATA &amp; STREAMING</text>
              <text x="32" y="34" textAnchor="start" fill="#bab4aa" fontFamily="'IBM Plex Mono', monospace" fontSize="9" letterSpacing="1.6">LANGUAGES &amp; CRAFT</text>

              {/* Rotating optical sweep */}
              <g ref={sweepRef}>
                <path
                  d="M 260 260 L 260 16 A 244 244 0 0 1 360 38 Z"
                  fill="url(#sweepGrad)"
                  opacity="0.55"
                />
                <line
                  x1="260"
                  y1="260"
                  x2="260"
                  y2="16"
                  stroke="rgba(232,163,61,0.45)"
                  strokeWidth="1"
                />
              </g>

              {/* Blip dots */}
              {RADAR_BLIPS.map((blip) => {
                const { x, y } = getBlipCoords(blip);
                const dimmed = ringFilter !== 'ALL' && blip.ring !== ringFilter;
                const isSelected = selectedBlip.id === blip.id;
                return (
                  <g
                    key={blip.id}
                    style={{ cursor: 'pointer', opacity: dimmed ? 0.2 : 1, transition: 'opacity 0.25s' }}
                    onClick={() => {
                      setSelectedBlip(blip);
                      soundscape.playShutterTick(1.25);
                    }}
                    onMouseEnter={() => setSelectedBlip(blip)}
                  >
                    {isSelected && (
                      <circle cx={x} cy={y} r="15" fill="rgba(232,163,61,0.18)" stroke="#e8a33d" strokeWidth="1" />
                    )}
                    <circle cx={x} cy={y} r="8.5" fill="#0d0e11" stroke={ringColor(blip.ring)} strokeWidth="1.5" />
                    <text
                      x={x}
                      y={y + 3}
                      textAnchor="middle"
                      fill="#f2efe9"
                      fontFamily="'IBM Plex Mono', monospace"
                      fontSize="7.2"
                      fontWeight="600"
                    >
                      {blip.num}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div>
            <div className="mono-label mono-label--amber">
              ENGINEERING TECHNOLOGY RADAR — VOL. 26
            </div>
            <h3
              className="display-title"
              style={{ fontSize: 'var(--text-h3)', marginTop: '0.65rem', letterSpacing: '-0.015em' }}
            >
              Our Technical <span className="serif-accent">Opinion</span>
            </h3>
            <p style={{ marginTop: '0.7rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
              Modeled on the industry’s most respected engineering radars. Filter rings or click any
              signal blip to inspect our production stance.
            </p>

            <div className="radar-ring-filter" role="group" aria-label="Filter radar rings">
              {(['ALL', 'ADOPT', 'TRIAL', 'ASSESS', 'HOLD'] as const).map((r) => (
                <button
                  key={r}
                  id={`radar-filter-${r.toLowerCase()}`}
                  type="button"
                  className={`industry-tab ${ringFilter === r ? 'is-active' : ''}`}
                  style={{ padding: '0.42rem 0.78rem' }}
                  onClick={() => {
                    setRingFilter(r);
                    if (r !== 'ALL' && selectedBlip.ring !== r) {
                      const firstMatch = RADAR_BLIPS.find((b) => b.ring === r);
                      if (firstMatch) setSelectedBlip(firstMatch);
                    }
                  }}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="radar-detail-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mono-label" style={{ color: ringColor(selectedBlip.ring) }}>
                  #{String(selectedBlip.num).padStart(2, '0')} · {selectedBlip.ring}
                  {selectedBlip.isNew ? ' · NEW' : ''}
                </span>
                <span className="mono-label">{selectedBlip.quadrant}</span>
              </div>
              <div style={{ marginTop: '0.45rem', fontSize: '1.15rem', fontWeight: 600 }}>
                {selectedBlip.name}
              </div>
              <p style={{ marginTop: '0.4rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {selectedBlip.summary}
              </p>
            </div>

            <div className="radar-blip-list">
              {filteredBlips.map((blip) => (
                <button
                  key={blip.id}
                  type="button"
                  className={`radar-blip-row ${selectedBlip.id === blip.id ? 'is-active' : ''}`}
                  onClick={() => setSelectedBlip(blip)}
                >
                  <span className="mono-label" style={{ color: ringColor(blip.ring) }}>
                    {String(blip.num).padStart(2, '0')}
                  </span>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                    {blip.name}
                  </span>
                  <span className="mono-label">{blip.ring}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
