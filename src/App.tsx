import { Menu, Sparkles, Terminal, Volume2, VolumeX, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FilmGrainOverlay } from './components/chrome/FilmGrainOverlay';
import { FullscreenMenu } from './components/chrome/FullscreenMenu';
import { CaseScreeningDrawer } from './components/drawers/CaseScreeningDrawer';
import { InsightReaderModal } from './components/drawers/InsightReaderModal';
import { ProjectBriefDrawer } from './components/drawers/ProjectBriefDrawer';
import { ServiceDossierDrawer } from './components/drawers/ServiceDossierDrawer';
import { EasterEggCodex } from './components/world/EasterEggCodex';
import { MovieIntroOverlay } from './components/world/MovieIntroOverlay';
import { SecretConsoleModal } from './components/world/SecretConsoleModal';
import { SpellDock } from './components/world/SpellDock';
import { ZoneOverlayHUD } from './components/world/ZoneOverlayHUD';
import { CASES_DATA, type CaseStudy } from './data/cases';
import { TOTAL_EASTER_EGGS, type EasterEggDef } from './data/easterEggs';
import type { InsightDispatch } from './data/insights';
import { SERVICES_DATA, type ServiceCapability } from './data/services';
import { SITE_CONFIG } from './data/siteConfig';
import { eggStore } from './engine/easterEggStore';
import { soundscape } from './engine/soundscape';
import { createWorldEngine, type SpellKind, type WorldController } from './world/WorldEngine';
import { WORLD_ZONES, getZoneForProgress } from './world/zoneConfig';

const CHEAT_WORD_MAP: { word: string; id: string; action?: SpellKind }[] = [
  { word: 'xyzzy', id: 'egg-ch-02' },
  { word: 'iddqd', id: 'egg-ch-03', action: 'NOVA' },
  { word: 'idkfa', id: 'egg-ch-04', action: 'ASTRAL' },
  { word: 'motherlode', id: 'egg-ch-05', action: 'LUX' },
  { word: 'thereisnospoon', id: 'egg-ch-07', action: 'CHRONO' },
  { word: 'matrix', id: 'egg-ch-07', action: 'CHRONO' },
  { word: 'spoon', id: 'egg-ch-07', action: 'CHRONO' },
  { word: 'sudo', id: 'egg-ch-08' },
  { word: 'lumos', id: 'egg-ch-09', action: 'LUX' },
  { word: 'expecto', id: 'egg-ch-10', action: 'ASTRAL' },
  { word: 'sesame', id: 'egg-ch-11', action: 'PORTAL' },
  { word: 'hello', id: 'egg-ch-12' },
  { word: 'jedi', id: 'egg-ch-13', action: 'NOVA' },
  { word: 'force', id: 'egg-ch-13', action: 'NOVA' },
  { word: 'jarvis', id: 'egg-ch-14', action: 'ASTRAL' },
  { word: 'winter', id: 'egg-ch-15', action: 'CHRONO' },
  { word: 'shazam', id: 'egg-ch-16', action: 'NOVA' },
  { word: '42', id: 'egg-ch-06', action: 'LUX' },
];

const KONAMI = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'b', 'a',
];

export function App() {
  const worldHostRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<WorldController | null>(null);

  const [introOpen, setIntroOpen] = useState(true);
  const [progress, setProgress] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [discoOn, setDiscoOn] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [arcaneSight, setArcaneSight] = useState(() => eggStore.isArcaneSight());

  const [menuOpen, setMenuOpen] = useState(false);
  const [codexOpen, setCodexOpen] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefScope, setBriefScope] = useState<string | undefined>(undefined);
  const [activeService, setActiveService] = useState<ServiceCapability | null>(null);
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [activeInsight, setActiveInsight] = useState<InsightDispatch | null>(null);

  const [foundIds, setFoundIds] = useState<string[]>(() => eggStore.getFoundIds());
  const [toastEgg, setToastEgg] = useState<{ egg: EasterEggDef; total: number } | null>(null);

  const enteredAtRef = useRef<number | null>(null);
  const maxProgRef = useRef(0);
  const logoClicksRef = useRef(0);
  const tcClicksRef = useRef(0);
  const soundTogglesRef = useRef(0);
  const escCountRef = useRef(0);

  const triggerToast = useCallback((egg: EasterEggDef, total: number) => {
    soundscape.playEggChime(egg.rarity);
    setToastEgg({ egg, total });
    window.setTimeout(() => {
      setToastEgg((curr) => (curr?.egg.id === egg.id ? null : curr));
    }, 3600);
  }, []);

  // Subscribe to Easter Egg Store updates
  useEffect(() => {
    const unsubUnlock = eggStore.onUnlock(triggerToast);
    const unsubChange = eggStore.onChange(() => {
      setFoundIds(eggStore.getFoundIds());
      const sight = eggStore.isArcaneSight();
      setArcaneSight(sight);
      controllerRef.current?.setArcaneSight(sight);
    });
    return () => {
      unsubUnlock();
      unsubChange();
    };
  }, [triggerToast]);

  // Mount persistent First-Person 3D World
  useEffect(() => {
    const host = worldHostRef.current;
    if (!host) return;

    const controller = createWorldEngine(host, {
      onSelectService: (serviceId) => {
        const svc = SERVICES_DATA.find((s) => s.id === serviceId);
        if (svc) {
          eggStore.recordServiceOpen(svc.id);
          setActiveService(svc);
        }
      },
      onSelectCase: (caseId) => {
        const cs = CASES_DATA.find((c) => c.id === caseId);
        if (cs) {
          eggStore.recordCaseOpen(cs.id);
          setActiveCase(cs);
        }
      },
      onEggFound: () => {
        // Store listener already triggers toast + chime
      },
      onZoneChange: () => {},
      onMonolithClickCount: (n) => {
        if (n >= 5) eggStore.unlock('egg-3d-17');
      },
    });
    controllerRef.current = controller;

    return () => {
      controller?.dispose();
      controllerRef.current = null;
    };
  }, []);

  useEffect(() => {
    controllerRef.current?.setReducedMotion(reducedMotion);
    document.documentElement.classList.toggle('is-reduced-motion', reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    controllerRef.current?.setDiscoMode(discoOn);
  }, [discoOn]);

  // Continuous scroll position -> First-person 3D spline progress
  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      setProgress(p);
      controllerRef.current?.setTargetProgress(p);
      soundscape.modulateByScroll(p);

      if (p >= 0.12) eggStore.unlock('egg-jr-01');
      if (p > maxProgRef.current) maxProgRef.current = p;
      if (maxProgRef.current >= 0.3 && p < maxProgRef.current - 0.12) {
        eggStore.unlock('egg-jr-02');
      }
      if (p >= 0.96) {
        eggStore.unlock('egg-jr-03');
        if (enteredAtRef.current && Date.now() - enteredAtRef.current < 16000) {
          eggStore.unlock('egg-jr-04');
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Idle dreamer easter egg (15s standing still)
  useEffect(() => {
    if (introOpen) return;
    let timer = window.setTimeout(() => eggStore.unlock('egg-hud-16'), 15000);
    const resetTimer = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => eggStore.unlock('egg-hud-16'), 15000);
    };
    window.addEventListener('scroll', resetTimer, { passive: true });
    window.addEventListener('mousemove', resetTimer, { passive: true });
    window.addEventListener('keydown', resetTimer);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', resetTimer);
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('keydown', resetTimer);
    };
  }, [introOpen]);

  // Global keyboard shortcuts, spell hotkeys (1-5/Space), Konami & cheat word listener
  useEffect(() => {
    let typed = '';
    const seq: string[] = [];

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT');

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setConsoleOpen((v) => !v);
        return;
      }

      if (e.key === '`' && !inInput) {
        e.preventDefault();
        setConsoleOpen((v) => !v);
        return;
      }

      if (e.key === 'Escape') {
        const anyOpen =
          menuOpen || codexOpen || consoleOpen || briefOpen || activeService || activeCase || activeInsight;
        if (anyOpen) {
          setMenuOpen(false);
          setCodexOpen(false);
          setConsoleOpen(false);
          setBriefOpen(false);
          setActiveService(null);
          setActiveCase(null);
          setActiveInsight(null);
          escCountRef.current = 0;
        } else {
          escCountRef.current += 1;
          if (escCountRef.current >= 2) eggStore.unlock('egg-hud-08');
        }
        return;
      }

      if (inInput) return;

      // Spell hotkeys 1–5 + Space
      if (e.key === '1') controllerRef.current?.castSpell('LUX');
      else if (e.key === '2') controllerRef.current?.castSpell('PORTAL');
      else if (e.key === '3') controllerRef.current?.castSpell('CHRONO');
      else if (e.key === '4') controllerRef.current?.castSpell('ASTRAL');
      else if (e.key === '5') controllerRef.current?.castSpell('NOVA');
      else if (e.key === ' ' && !introOpen) {
        e.preventDefault();
        controllerRef.current?.castSpell('LUX');
        eggStore.unlock('egg-sp-18');
      } else if (e.key.toLowerCase() === 'm' && !introOpen) {
        eggStore.unlock('egg-hud-07');
        setMenuOpen((v) => !v);
      }

      // Konami sequence tracker
      seq.push(e.key.length === 1 ? e.key.toLowerCase() : e.key);
      if (seq.length > KONAMI.length) seq.shift();
      if (seq.join(',') === KONAMI.join(',')) {
        eggStore.unlock('egg-ch-01');
        controllerRef.current?.castSpell('NOVA');
      }

      // Cheat word rolling buffer
      if (e.key.length === 1) {
        typed = (typed + e.key.toLowerCase()).slice(-20);
        for (const item of CHEAT_WORD_MAP) {
          if (typed.endsWith(item.word)) {
            eggStore.unlock(item.id);
            if (item.action) controllerRef.current?.castSpell(item.action);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [introOpen, menuOpen, codexOpen, consoleOpen, briefOpen, activeService, activeCase, activeInsight]);

  const handleEnterSanctum = () => {
    controllerRef.current?.openCitadelGate();
    enteredAtRef.current = Date.now();
    window.setTimeout(() => setIntroOpen(false), 950);
  };

  const handleJumpToPct = (pct: number) => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: Math.round(pct * maxScroll), behavior: 'smooth' });
  };

  const handleToggleSound = () => {
    const on = soundscape.toggle();
    setSoundOn(on);
    soundTogglesRef.current += 1;
    if (soundTogglesRef.current >= 5) eggStore.unlock('egg-hud-04');
  };

  const handleOpenBrief = (scope?: string) => {
    setBriefScope(scope);
    setBriefOpen(true);
  };

  const currentZone = getZoneForProgress(progress);
  const frameTimecode = (() => {
    const totalFrames = Math.floor(progress * 9360);
    const f = totalFrames % 24;
    const s = Math.floor(totalFrames / 24) % 60;
    const m = Math.floor(totalFrames / 1440);
    return `00:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}:${String(f).padStart(2, '0')}`;
  })();

  return (
    <div className="fp-world-root">
      <FilmGrainOverlay />

      {/* Persistent Full-Viewport First-Person 3D WebGL Canvas */}
      <div ref={worldHostRef} className="fp-canvas-stage" aria-label="First-person 3D sanctum world" />
      <div className="fp-crosshair" aria-hidden="true" />

      {/* Hidden Edge Rune Hotspots */}
      <button
        type="button"
        className="hidden-rune-dot corner-rune-tl"
        aria-label="Hidden arcane sigil I"
        onClick={() => eggStore.unlock('egg-rn-01')}
      >
        ✧
      </button>
      <button
        type="button"
        className="hidden-rune-dot corner-rune-br"
        aria-label="Hidden arcane sigil II"
        onClick={() => eggStore.unlock('egg-rn-02')}
      >
        ✧
      </button>

      {/* Top Cockpit HUD */}
      <header className={`fp-hud ${menuOpen ? 'is-menu-open' : ''}`}>
        <div className="fp-hud__left">
          <button
            type="button"
            className="cinema-hud__brand"
            onClick={() => {
              logoClicksRef.current += 1;
              if (logoClicksRef.current >= 3) eggStore.unlock('egg-hud-01');
              handleJumpToPct(0);
            }}
          >
            <span className="cinema-hud__brand-mark" aria-hidden="true" />
            <span>{SITE_CONFIG.brand}</span>
          </button>

          <button
            type="button"
            className="cinema-hud__chapter"
            onClick={() => {
              tcClicksRef.current += 1;
              if (tcClicksRef.current >= 3) eggStore.unlock('egg-hud-02');
            }}
            title="Click to inspect timecode"
          >
            <strong>Z-{currentZone.reel}</strong>
            <span>{currentZone.name}</span>
            <span style={{ opacity: 0.6 }}>{frameTimecode}</span>
          </button>
        </div>

        <nav className="fp-hud__right" aria-label="Sanctum controls">
          <button
            id="btn-open-codex"
            type="button"
            className="egg-counter-btn"
            onClick={() => setCodexOpen(true)}
            title="Open 108 Hidden Easter Eggs Codex"
          >
            <Sparkles size={13} />
            <span>
              {String(foundIds.length).padStart(3, '0')}/{TOTAL_EASTER_EGGS}
            </span>
          </button>

          <button
            id="btn-open-console"
            type="button"
            className="hud-pill-btn"
            onClick={() => setConsoleOpen(true)}
            title="Open Secret Terminal (Ctrl+K or `)"
          >
            <Terminal size={14} />
            <span>Shell</span>
          </button>

          <button
            id="btn-toggle-sound"
            type="button"
            className={`hud-pill-btn ${soundOn ? 'is-active' : ''}`}
            onClick={handleToggleSound}
            title="Toggle Cinema Score & Spell SFX"
          >
            {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span>{soundOn ? 'On' : 'Off'}</span>
          </button>

          <button
            id="btn-toggle-motion"
            type="button"
            className={`hud-pill-btn ${reducedMotion ? 'is-active' : ''}`}
            onClick={() => {
              setReducedMotion((r) => !r);
              eggStore.unlock('egg-hud-06');
            }}
            title="Toggle Calm / Max Motion"
          >
            <span>{reducedMotion ? 'Calm' : 'Max'}</span>
          </button>

          <button
            id="btn-toggle-menu"
            type="button"
            className={`hud-pill-btn ${menuOpen ? 'is-active' : ''}`}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={14} /> : <Menu size={14} />}
            <span>{menuOpen ? 'Close' : 'Index'}</span>
          </button>

          <button id="btn-hud-brief" type="button" className="hud-cta" onClick={() => handleOpenBrief()}>
            Brief
          </button>
        </nav>
      </header>

      {/* Right Scroll-Depth Progress Rail */}
      <aside className="fp-depth-rail" aria-label="Jump to 3D zone">
        {WORLD_ZONES.map((z) => (
          <button
            key={z.id}
            type="button"
            className={`fp-depth-tick ${z.id === currentZone.id ? 'is-active' : ''}`}
            onClick={() => handleJumpToPct(z.startPct + 0.015)}
            title={`${z.reel} · ${z.name}`}
            aria-label={`Jump to Zone ${z.reel}: ${z.name}`}
          >
            <span />
          </button>
        ))}
      </aside>

      {/* Diegetic Periphery Content Overlay */}
      {!introOpen && (
        <ZoneOverlayHUD
          progress={progress}
          onSelectService={(s) => {
            eggStore.recordServiceOpen(s.id);
            setActiveService(s);
          }}
          onSelectCase={(c) => {
            eggStore.recordCaseOpen(c.id);
            setActiveCase(c);
          }}
          onSelectInsight={(i) => setActiveInsight(i)}
          onOpenBrief={handleOpenBrief}
          onReplayIntro={() => {
            handleJumpToPct(0);
            setIntroOpen(true);
          }}
          onJumpToPct={handleJumpToPct}
        />
      )}

      {/* Bottom Arcane Spell Bar */}
      {!introOpen && (
        <SpellDock
          arcaneSight={arcaneSight}
          onCast={(spell: SpellKind) => controllerRef.current?.castSpell(spell)}
          onRuneClick={() => eggStore.unlock('egg-rn-03')}
        />
      )}

      {/* Opening 3D Movie Intro Overlay */}
      <MovieIntroOverlay visible={introOpen} onEnter={handleEnterSanctum} />

      {/* Easter Egg Discovery Toast */}
      {toastEgg && (
        <div className="egg-toast" role="status" aria-live="polite">
          <Sparkles size={18} color="var(--accent-tungsten)" />
          <div>
            <div className="mono-label mono-label--amber">
              RELIC #{String(toastEgg.egg.num).padStart(3, '0')} · {toastEgg.egg.rarity} ({toastEgg.total}/{TOTAL_EASTER_EGGS})
            </div>
            <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{toastEgg.egg.title}</div>
          </div>
        </div>
      )}

      {/* Fullscreen Chapter Index Menu */}
      <FullscreenMenu
        open={menuOpen}
        activeChapterId={SITE_CONFIG.chapters[Math.min(9, Math.floor(progress * 10))].id}
        onClose={() => {
          eggStore.unlock('egg-rn-05');
          setMenuOpen(false);
        }}
        onOpenBrief={() => handleOpenBrief()}
      />

      {/* 108 Relic Codex */}
      <EasterEggCodex
        open={codexOpen}
        foundIds={foundIds}
        arcaneSight={arcaneSight}
        onToggleArcaneSight={() => eggStore.toggleArcaneSight()}
        onClose={() => setCodexOpen(false)}
        onRuneClick={() => eggStore.unlock('egg-rn-04')}
        onReset={() => eggStore.reset()}
      />

      {/* Secret Console Terminal */}
      <SecretConsoleModal
        open={consoleOpen}
        onClose={() => setConsoleOpen(false)}
        onCastSpell={(s) => controllerRef.current?.castSpell(s)}
        onToggleDisco={() => setDiscoOn((d) => !d)}
        onJumpToZone={handleJumpToPct}
        onRuneClick={() => eggStore.unlock('egg-rn-06')}
      />

      {/* Enterprise Tech Services Drawers & Modals */}
      <ServiceDossierDrawer
        service={activeService}
        reducedMotion={reducedMotion}
        onClose={() => setActiveService(null)}
        onScopeService={(scope) => handleOpenBrief(scope)}
      />

      <CaseScreeningDrawer
        caseStudy={activeCase}
        reducedMotion={reducedMotion}
        onClose={() => setActiveCase(null)}
        onSelectCase={(cs) => {
          eggStore.recordCaseOpen(cs.id);
          setActiveCase(cs);
        }}
        onOpenBrief={(scope) => handleOpenBrief(scope)}
      />

      <InsightReaderModal
        insight={activeInsight}
        reducedMotion={reducedMotion}
        onClose={() => setActiveInsight(null)}
      />

      {briefOpen && (
        <ProjectBriefDrawer
          key={briefScope ?? 'default'}
          open={briefOpen}
          initialScope={briefScope}
          reducedMotion={reducedMotion}
          onClose={() => setBriefOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
