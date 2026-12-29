import { useEffect, useRef, useState } from 'react';
import { PLATFORMS_DATA } from '../../data/platforms';
import { gsap } from '../../engine/gsapSetup';
import { soundscape } from '../../engine/soundscape';

interface PlatformsActProps {
  reducedMotion: boolean;
}

export function PlatformsAct({ reducedMotion }: PlatformsActProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const codeRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const current = PLATFORMS_DATA[activeIdx];

  // DrawSVG & ScrambleText animation whenever active accelerator changes
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || reducedMotion) return;

    const paths = svg.querySelectorAll('.bp-edge');
    const nodes = svg.querySelectorAll('.bp-node');

    gsap.killTweensOf([paths, nodes, codeRef.current]);

    gsap.fromTo(
      paths,
      { drawSVG: '0% 0%' },
      {
        drawSVG: '0% 100%',
        duration: 0.95,
        stagger: 0.09,
        ease: 'cinemaOut',
      }
    );

    gsap.fromTo(
      nodes,
      { opacity: 0, scale: 0.85, transformOrigin: 'center center' },
      {
        opacity: 1,
        scale: 1,
        duration: 0.55,
        stagger: 0.06,
        ease: 'back.out(1.4)',
      }
    );

    if (codeRef.current) {
      gsap.to(codeRef.current, {
        duration: 0.65,
        scrambleText: {
          text: current.code,
          chars: '01/ABCDEFGHX',
          speed: 0.55,
        },
      });
    }
  }, [activeIdx, current.code, reducedMotion]);

  // Also subtly advance active accelerator on scroll when moving past each item
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.act-platforms__stage', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        ease: 'cinemaOut',
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="act-platforms"
      ref={sectionRef}
      className="act-platforms"
      aria-label="Proprietary platforms and accelerators"
    >
      <div className="container">
        <div className="act-platforms__layout">
          <div>
            <div className="mono-label mono-label--amber">
              REEL 04 // THE ENGINE — ACCELERATORS
            </div>
            <h2 className="display-title" style={{ fontSize: 'var(--text-h2)', marginTop: '0.7rem' }}>
              Delivery <span className="serif-accent">Multipliers</span>
            </h2>
            <p
              style={{
                marginTop: '1.15rem',
                color: 'var(--text-secondary)',
                fontSize: 'var(--text-body)',
                maxWidth: '48ch',
              }}
            >
              Like the world’s leading engineering consultancies, our teams bring pre-hardened
              platforms and governance control planes — cutting months off time-to-production while
              preserving complete client IP ownership.
            </p>

            <div className="act-platforms__list" role="tablist" aria-label="Platform accelerators">
              {PLATFORMS_DATA.map((platform, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={platform.id}
                    id={`platform-tab-${platform.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`platform-item ${isActive ? 'is-active' : ''}`}
                    data-cursor="INSPECT"
                    onClick={() => {
                      setActiveIdx(idx);
                      soundscape.playShutterTick(1.15);
                    }}
                  >
                    <div className="platform-item__top">
                      <span className="mono-label mono-label--amber">
                        {platform.index} // {platform.category}
                      </span>
                      <span className="mono-label">{isActive ? 'ACTIVE' : 'SELECT'}</span>
                    </div>
                    <div className="platform-item__name">{platform.name}</div>
                    <p className="platform-item__desc">{platform.headline}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="act-platforms__stage frame-corner">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div ref={codeRef} className="mono-label mono-label--amber">
                {current.code}
              </div>
              <div className="mono-label">LIVE TOPOLOGY SCHEMATIC</div>
            </div>

            <h3
              className="display-title"
              style={{ fontSize: 'var(--text-h3)', marginTop: '0.75rem', letterSpacing: '-0.018em' }}
            >
              {current.name}
            </h3>
            <p style={{ marginTop: '0.65rem', color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
              {current.description}
            </p>

            <div className="blueprint-frame">
              <svg
                ref={svgRef}
                viewBox="0 0 630 250"
                className="blueprint-svg"
                role="img"
                aria-label={`${current.name} architecture schematic`}
              >
                <defs>
                  <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(115, 173, 199, 0.45)" />
                    <stop offset="50%" stopColor="rgba(232, 163, 61, 0.95)" />
                    <stop offset="100%" stopColor="rgba(245, 195, 109, 0.85)" />
                  </linearGradient>
                </defs>

                {/* Subtle axis guide hairlines */}
                <line x1="24" y1="120" x2="606" y2="120" stroke="rgba(242,239,233,0.06)" strokeDasharray="3 6" />
                <line x1="315" y1="20" x2="315" y2="230" stroke="rgba(242,239,233,0.05)" strokeDasharray="3 6" />

                {/* Drawn Edges */}
                {current.edges.map(([fromIdx, toIdx], edgeIdx) => {
                  const a = current.nodes[fromIdx];
                  const b = current.nodes[toIdx];
                  const midX = (a.x + b.x) / 2;
                  const d = `M ${a.x} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${b.x} ${b.y}`;
                  return (
                    <path
                      key={`${current.id}-e-${edgeIdx}`}
                      className="bp-edge"
                      d={d}
                      fill="none"
                      stroke="url(#edgeGrad)"
                      strokeWidth="1.75"
                    />
                  );
                })}

                {/* Schematic Nodes */}
                {current.nodes.map((node, nIdx) => (
                  <g key={`${current.id}-${node.id}`} className="bp-node">
                    <rect
                      x={node.x - 56}
                      y={node.y - 26}
                      width="112"
                      height="52"
                      fill="#0d0e11"
                      stroke={nIdx === 3 || nIdx === 4 ? '#e8a33d' : 'rgba(242,239,233,0.28)'}
                      strokeWidth="1"
                    />
                    <circle
                      cx={node.x - 46}
                      cy={node.y - 16}
                      r="2.2"
                      fill={nIdx === 4 ? '#e8a33d' : '#73adc7'}
                    />
                    <text
                      x={node.x}
                      y={node.y - 2}
                      textAnchor="middle"
                      fill="#f2efe9"
                      fontFamily="'IBM Plex Mono', monospace"
                      fontSize="9.5"
                      fontWeight="500"
                      letterSpacing="1"
                    >
                      {node.label}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 13}
                      textAnchor="middle"
                      fill="#8c877f"
                      fontFamily="'IBM Plex Mono', monospace"
                      fontSize="7.2"
                      letterSpacing="0.8"
                    >
                      {node.sub}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="stack-chips" style={{ marginBottom: '1.35rem' }}>
              {current.capabilities.map((cap) => (
                <span key={cap} className="stack-chip">
                  {cap}
                </span>
              ))}
            </div>

            <div className="blueprint-metrics">
              {current.metrics.map((m) => (
                <div key={m.label}>
                  <div className="blueprint-metric__val">{m.value}</div>
                  <div className="mono-label" style={{ marginTop: '0.28rem' }}>
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
