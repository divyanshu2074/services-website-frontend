import { ArrowUpRight, Play, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { CASES_DATA, type CaseStudy } from '../../data/cases';
import { INDUSTRIES_DATA } from '../../data/industries';
import { INSIGHTS_DATA, type InsightDispatch } from '../../data/insights';
import { PLATFORMS_DATA } from '../../data/platforms';
import { RADAR_BLIPS, type RadarRing } from '../../data/radar';
import { SERVICES_DATA, type ServiceCapability } from '../../data/services';
import { SITE_CONFIG } from '../../data/siteConfig';
import { eggStore } from '../../engine/easterEggStore';
import { getZoneForProgress } from '../../world/zoneConfig';

interface ZoneOverlayHUDProps {
  progress: number;
  onSelectService: (s: ServiceCapability) => void;
  onSelectCase: (c: CaseStudy) => void;
  onSelectInsight: (i: InsightDispatch) => void;
  onOpenBrief: (scope?: string) => void;
  onReplayIntro: () => void;
  onJumpToPct: (pct: number) => void;
}

const HUB_EGG_MAP: Record<string, string> = {
  BENGALURU: 'egg-hud-09',
  LONDON: 'egg-hud-10',
  'NEW YORK': 'egg-hud-11',
  BERLIN: 'egg-hud-12',
  SINGAPORE: 'egg-hud-13',
};

export function ZoneOverlayHUD({
  progress,
  onSelectService,
  onSelectCase,
  onSelectInsight,
  onOpenBrief,
  onReplayIntro,
  onJumpToPct,
}: ZoneOverlayHUDProps) {
  const zone = getZoneForProgress(progress);
  const [platformIdx, setPlatformIdx] = useState(0);
  const [industryIdx, setIndustryIdx] = useState(0);
  const [radarRing, setRadarRing] = useState<'ALL' | RadarRing>('ALL');

  const activePlatform = PLATFORMS_DATA[platformIdx];
  const activeIndustry = INDUSTRIES_DATA[industryIdx];
  const radarItems =
    radarRing === 'ALL'
      ? RADAR_BLIPS.slice(0, 5)
      : RADAR_BLIPS.filter((b) => b.ring === radarRing).slice(0, 5);

  return (
    <div className="zone-visor" data-zone={zone.id}>
      {/* ZONE 01: CITADEL GATE */}
      {zone.id === 'gate' && (
        <div className="visor-panel visor-panel--hero">
          <div className="visor-row">
            <span className="mono-label mono-label--amber">ZONE 01 // {zone.name}</span>
            <button
              type="button"
              className="visor-chip-btn"
              onClick={() => eggStore.unlock('egg-hud-03')}
            >
              2.39:1 SCOPE · 70MM
            </button>
          </div>
          <h2 className="visor-hero-title">
            {SITE_CONFIG.heroTitleLines[0]}{' '}
            <span className="serif-accent" style={{ color: 'var(--accent-tungsten-bright)', textTransform: 'none' }}>
              {SITE_CONFIG.heroTitleLines[1]}
            </span>{' '}
            {SITE_CONFIG.heroTitleLines[2]}
          </h2>
          <p className="visor-lead">{SITE_CONFIG.heroLead}</p>
          <div className="visor-actions">
            <button id="btn-hero-brief" type="button" className="btn-primary" onClick={() => onOpenBrief()}>
              Start Program <ArrowUpRight size={14} />
            </button>
            <button type="button" className="btn-ghost" onClick={() => onJumpToPct(0.62)}>
              <Play size={13} /> Jump to Portals
            </button>
          </div>
        </div>
      )}

      {/* ZONE 02: HYPER-TUNNEL */}
      {zone.id === 'tunnel' && (
        <div className="visor-panel visor-panel--left">
          <div className="mono-label mono-label--amber">ZONE 02 // {zone.name}</div>
          <h2 className="visor-title">
            Strategy firms deck the problem. <span className="serif-accent">We ship the core.</span>
          </h2>
          <p className="visor-lead">
            Senior principal architects and staff engineers fused into accountable pods — proving
            live production architectures inside your first six weeks.
          </p>
          <div className="visor-stat-pair">
            <div>
              <strong>06 WKS</strong>
              <span>First Live Slice</span>
            </div>
            <div>
              <strong>PRINCIPAL+</strong>
              <span>Seniority Floor</span>
            </div>
          </div>
        </div>
      )}

      {/* ZONE 03: HALL OF SIX MONOLITHS */}
      {zone.id === 'monoliths' && (
        <div className="visor-panel visor-panel--wide">
          <div className="visor-row">
            <span className="mono-label mono-label--amber">ZONE 03 // CLICK ANY 3D MONOLITH OR PRACTICE</span>
            <span className="mono-label">6 CORE CAPABILITIES</span>
          </div>
          <div className="visor-chip-grid">
            {SERVICES_DATA.map((s) => (
              <button
                key={s.id}
                id={`cap-card-${s.id}`}
                type="button"
                className="visor-card-btn"
                onClick={() => onSelectService(s)}
              >
                <span className="mono-label mono-label--amber">{s.code}</span>
                <strong>{s.shortTitle}</strong>
                <span className="visor-card-metric">{s.outcomeMetric}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ZONE 04: IRIS AIRLOCK & ARCANE REACTOR */}
      {zone.id === 'reactor' && (
        <div className="visor-panel visor-panel--left">
          <div className="mono-label mono-label--amber">ZONE 04 // {zone.name}</div>
          <div className="visor-tabs">
            {PLATFORMS_DATA.map((p, idx) => (
              <button
                key={p.id}
                id={`platform-tab-${p.id}`}
                type="button"
                className={`visor-tab ${platformIdx === idx ? 'is-active' : ''}`}
                onClick={() => setPlatformIdx(idx)}
              >
                {p.name}
              </button>
            ))}
          </div>
          <h2 className="visor-title" style={{ fontSize: 'clamp(1.35rem, 2.3vw, 2rem)' }}>
            {activePlatform.headline}
          </h2>
          <p className="visor-lead" style={{ fontSize: '0.88rem' }}>{activePlatform.description}</p>
          <div className="visor-stat-pair">
            {activePlatform.metrics.map((m) => (
              <div key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ZONE 05: BRIDGE OF FOUR ARCHES */}
      {zone.id === 'bridge' && (
        <div className="visor-panel visor-panel--wide">
          <div className="mono-label mono-label--amber">ZONE 05 // {zone.name}</div>
          <div className="visor-phase-grid">
            {SITE_CONFIG.methodPhases.map((p) => (
              <div key={p.phase} className="visor-phase-card">
                <span className="mono-label mono-label--amber">
                  {p.phase} · {p.duration}
                </span>
                <strong>{p.title}</strong>
                <span>{p.signal}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ZONE 06: PORTAL VORTEX GALLERY */}
      {zone.id === 'portals' && (
        <div className="visor-panel visor-panel--wide">
          <div className="visor-row">
            <span className="mono-label mono-label--amber">ZONE 06 // CLICK A 3D PORTAL OR FEATURE</span>
            <span className="mono-label">CASE SCREENING ROOM</span>
          </div>
          <div className="visor-chip-grid visor-chip-grid--4">
            {CASES_DATA.map((cs) => (
              <button
                key={cs.id}
                id={`case-plate-${cs.id}`}
                type="button"
                className="visor-card-btn"
                onClick={() => onSelectCase(cs)}
              >
                <span className="mono-label mono-label--amber">{cs.reel}</span>
                <strong>{cs.industry}</strong>
                <span className="visor-card-metric">{cs.headlineMetric}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ZONE 07: CRYSTAL PRISM TUNNEL */}
      {zone.id === 'prisms' && (
        <div className="visor-panel visor-panel--wide">
          <div className="mono-label mono-label--amber">ZONE 07 // PRODUCTION TELEMETRY</div>
          <div className="visor-phase-grid">
            {SITE_CONFIG.kpis.map((k) => (
              <div key={k.id} className="visor-phase-card">
                <strong style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.4rem)', color: 'var(--accent-tungsten)' }}>
                  {k.prefix ?? ''}
                  {k.value.toFixed(k.decimals ?? 0)}
                  {k.suffix}
                </strong>
                <span>{k.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ZONE 08: TECH RADAR ORRERY */}
      {zone.id === 'orrery' && (
        <div className="visor-panel visor-panel--split">
          <div>
            <div className="mono-label mono-label--amber">ZONE 08 // VERTICALS</div>
            <div className="visor-tabs" style={{ marginTop: '0.6rem' }}>
              {INDUSTRIES_DATA.map((ind, idx) => (
                <button
                  key={ind.id}
                  id={`industry-tab-${ind.id}`}
                  type="button"
                  className={`visor-tab ${industryIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setIndustryIdx(idx)}
                >
                  {ind.name.split(' ')[0]}
                </button>
              ))}
            </div>
            <h3 style={{ marginTop: '0.65rem', fontSize: '1.1rem' }}>{activeIndustry.headline}</h3>
            <p className="visor-lead" style={{ fontSize: '0.84rem', marginTop: '0.3rem' }}>
              {activeIndustry.description}
            </p>
          </div>
          <div>
            <div className="mono-label mono-label--amber">TECH RADAR RINGS</div>
            <div className="visor-tabs" style={{ marginTop: '0.6rem' }}>
              {(['ALL', 'ADOPT', 'TRIAL', 'ASSESS', 'HOLD'] as const).map((r) => (
                <button
                  key={r}
                  id={`radar-filter-${r.toLowerCase()}`}
                  type="button"
                  className={`visor-tab ${radarRing === r ? 'is-active' : ''}`}
                  onClick={() => {
                    setRadarRing(r);
                    eggStore.recordRadarRing(r);
                  }}
                >
                  {r}
                </button>
              ))}
            </div>
            <div className="visor-radar-list">
              {radarItems.map((b) => (
                <div key={b.id} className="visor-radar-row">
                  <span className="mono-label mono-label--amber">#{String(b.num).padStart(2, '0')}</span>
                  <span>{b.name}</span>
                  <span className="mono-label">{b.ring}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ZONE 09: HYPERSPACE STARGATE */}
      {zone.id === 'stargate' && (
        <div className="visor-panel visor-panel--wide">
          <div className="mono-label mono-label--amber">ZONE 09 // FIELD DISPATCHES &amp; ALLIANCES</div>
          <div className="visor-chip-grid visor-chip-grid--3">
            {INSIGHTS_DATA.map((ins) => (
              <button
                key={ins.id}
                type="button"
                className="visor-card-btn"
                onClick={() => onSelectInsight(ins)}
              >
                <span className="mono-label mono-label--amber">{ins.issue}</span>
                <strong>{ins.title}</strong>
                <span className="mono-label">{ins.readTime}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ZONE 10: FINAL SANCTUM & CREDITS */}
      {zone.id === 'sanctum' && (
        <div className="visor-panel visor-panel--final">
          <div className="mono-label mono-label--amber">ZONE 10 // {zone.name}</div>
          <h2 className="visor-hero-title" style={{ fontSize: 'clamp(2.2rem, 5.2vw, 4.4rem)' }}>
            Let’s <span className="serif-accent" style={{ color: 'var(--accent-tungsten-bright)', textTransform: 'none' }}>Roll</span> Camera
          </h2>
          <div className="visor-actions" style={{ justifyContent: 'center' }}>
            <button id="btn-finale-brief" type="button" className="btn-primary" onClick={() => onOpenBrief()}>
              Start Your Brief <ArrowUpRight size={14} />
            </button>
            <button id="btn-replay-intro" type="button" className="btn-ghost" onClick={onReplayIntro}>
              <RotateCcw size={13} /> Replay 3D Intro
            </button>
          </div>
          <div className="visor-hubs">
            {SITE_CONFIG.hubs.map((h) => (
              <button
                key={h.city}
                type="button"
                className="visor-hub-btn"
                onClick={() => eggStore.unlock(HUB_EGG_MAP[h.city] ?? 'egg-hud-09')}
              >
                <span>{h.city}</span>
                <span className="mono-label">{h.timezone}</span>
              </button>
            ))}
          </div>
          <div className="visor-credits-foot">
            <button
              type="button"
              className="hidden-rune-link"
              onClick={() => eggStore.unlock('egg-hud-14')}
            >
              © {SITE_CONFIG.editionYear} {SITE_CONFIG.brandMark}
            </button>
            <button
              type="button"
              className="hidden-rune-dot"
              aria-label="Hidden arcane sigil VII"
              onClick={() => eggStore.unlock('egg-rn-07')}
            >
              ✦
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
