import { useCallback, useEffect, useState } from 'react';
import { CinemaCursor } from './components/chrome/CinemaCursor';
import { CinemaHUD } from './components/chrome/CinemaHUD';
import { ColdOpenPreloader } from './components/chrome/ColdOpenPreloader';
import { FilmGrainOverlay } from './components/chrome/FilmGrainOverlay';
import { FullscreenMenu } from './components/chrome/FullscreenMenu';
import { CaseScreeningDrawer } from './components/drawers/CaseScreeningDrawer';
import { InsightReaderModal } from './components/drawers/InsightReaderModal';
import { ProjectBriefDrawer } from './components/drawers/ProjectBriefDrawer';
import { ServiceDossierDrawer } from './components/drawers/ServiceDossierDrawer';
import { CapabilitiesAct } from './components/sections/CapabilitiesAct';
import { CasesAct } from './components/sections/CasesAct';
import { CreditsFinaleAct } from './components/sections/CreditsFinaleAct';
import { HeroAct } from './components/sections/HeroAct';
import { ImpactAct } from './components/sections/ImpactAct';
import { IndustriesRadarAct } from './components/sections/IndustriesRadarAct';
import { InsightsAlliancesAct } from './components/sections/InsightsAlliancesAct';
import { MethodAct } from './components/sections/MethodAct';
import { PlatformsAct } from './components/sections/PlatformsAct';
import { PrologueAct } from './components/sections/PrologueAct';
import type { CaseStudy } from './data/cases';
import type { InsightDispatch } from './data/insights';
import type { ServiceCapability } from './data/services';
import { SITE_CONFIG } from './data/siteConfig';
import { ScrollTrigger, initGsap } from './engine/gsapSetup';
import {
  destroySmoothScroll,
  initSmoothScroll,
  scrollToTarget,
  subscribeScroll,
} from './engine/smoothScroll';
import { soundscape } from './engine/soundscape';

export function App() {
  const [introKey, setIntroKey] = useState(0);
  const [introVisible, setIntroVisible] = useState(true);
  const [introDone, setIntroDone] = useState(false);

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [soundOn, setSoundOn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeChapterId, setActiveChapterId] = useState(SITE_CONFIG.chapters[0].id);

  const [activeService, setActiveService] = useState<ServiceCapability | null>(null);
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [activeInsight, setActiveInsight] = useState<InsightDispatch | null>(null);
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefScope, setBriefScope] = useState<string | undefined>(undefined);

  // Sync reduced motion class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('is-reduced-motion', reducedMotion);
  }, [reducedMotion]);

  // Boot GSAP + Lenis smooth scrolling
  useEffect(() => {
    initGsap();
    initSmoothScroll(reducedMotion);
    const unsubScroll = subscribeScroll((progress) => {
      soundscape.modulateByScroll(progress);
    });

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refreshTimer);
      unsubScroll();
      destroySmoothScroll();
    };
  }, [reducedMotion]);

  // Teardown soundscape on unmount
  useEffect(() => {
    return () => soundscape.dispose();
  }, []);

  // Track currently visible film chapter for HUD & right scrubber rail
  useEffect(() => {
    const sections = SITE_CONFIG.chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveChapterId(visible[0].target.id);
        }
      },
      { threshold: [0.22, 0.48, 0.72] }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Keyboard shortcuts (Escape closes overlays, M toggles chapter index)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT');

      if (e.key === 'Escape') {
        setMenuOpen(false);
        setActiveService(null);
        setActiveCase(null);
        setActiveInsight(null);
        setBriefOpen(false);
      } else if (!inInput && (e.key === 'm' || e.key === 'M') && !introVisible) {
        setMenuOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [introVisible]);

  const handleIntroComplete = useCallback(() => {
    setIntroVisible(false);
    setIntroDone(true);
    window.setTimeout(() => ScrollTrigger.refresh(), 200);
  }, []);

  const handleToggleSound = () => {
    const next = soundscape.toggle();
    setSoundOn(next);
  };

  const handleOpenBrief = (scope?: string) => {
    setBriefScope(scope);
    setBriefOpen(true);
  };

  const handleReplayIntro = () => {
    scrollToTarget(0);
    setMenuOpen(false);
    setIntroDone(false);
    setIntroKey((k) => k + 1);
    setIntroVisible(true);
    document.documentElement.classList.add('is-intro-active');
  };

  return (
    <>
      <FilmGrainOverlay />
      <CinemaCursor enabled={!reducedMotion} />

      {introVisible && (
        <ColdOpenPreloader
          key={introKey}
          reducedMotion={reducedMotion}
          onComplete={handleIntroComplete}
        />
      )}

      <CinemaHUD
        activeChapterId={activeChapterId}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        reducedMotion={reducedMotion}
        onToggleMotion={() => setReducedMotion((r) => !r)}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((o) => !o)}
        onOpenBrief={() => handleOpenBrief()}
      />

      <FullscreenMenu
        open={menuOpen}
        activeChapterId={activeChapterId}
        onClose={() => setMenuOpen(false)}
        onOpenBrief={() => handleOpenBrief()}
      />

      <main id="main-content">
        <HeroAct
          introDone={introDone}
          reducedMotion={reducedMotion}
          onOpenBrief={() => handleOpenBrief()}
        />
        <PrologueAct reducedMotion={reducedMotion} />
        <CapabilitiesAct
          reducedMotion={reducedMotion}
          onSelectService={(service) => setActiveService(service)}
        />
        <PlatformsAct reducedMotion={reducedMotion} />
        <MethodAct reducedMotion={reducedMotion} />
        <CasesAct
          reducedMotion={reducedMotion}
          onSelectCase={(cs) => setActiveCase(cs)}
        />
        <ImpactAct reducedMotion={reducedMotion} />
        <IndustriesRadarAct
          reducedMotion={reducedMotion}
          onSelectCase={(cs) => setActiveCase(cs)}
        />
        <InsightsAlliancesAct
          reducedMotion={reducedMotion}
          onSelectInsight={(insight) => setActiveInsight(insight)}
        />
      </main>

      <CreditsFinaleAct
        reducedMotion={reducedMotion}
        onOpenBrief={() => handleOpenBrief()}
        onReplayIntro={handleReplayIntro}
      />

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
        onSelectCase={(cs) => setActiveCase(cs)}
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
    </>
  );
}

export default App;
