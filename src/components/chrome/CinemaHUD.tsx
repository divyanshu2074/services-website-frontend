import { Menu, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { scrollToTarget, subscribeScroll } from '../../engine/smoothScroll';

interface CinemaHUDProps {
  activeChapterId: string;
  soundOn: boolean;
  onToggleSound: () => void;
  reducedMotion: boolean;
  onToggleMotion: () => void;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onOpenBrief: () => void;
}

export function CinemaHUD({
  activeChapterId,
  soundOn,
  onToggleSound,
  reducedMotion,
  onToggleMotion,
  menuOpen,
  onToggleMenu,
  onOpenBrief,
}: CinemaHUDProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [timecode, setTimecode] = useState('00:00:00:00');

  useEffect(() => {
    return subscribeScroll((prog) => {
      setProgress(prog);
      setScrolled(prog > 0.015);
      // Map page scroll to a feature-film 6m30s 24fps timecode
      const totalFrames = Math.floor(prog * 9360);
      const frames = totalFrames % 24;
      const totalSec = Math.floor(totalFrames / 24);
      const secs = totalSec % 60;
      const mins = Math.floor(totalSec / 60);
      setTimecode(
        `00:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`
      );
    });
  }, []);

  const currentChapter =
    SITE_CONFIG.chapters.find((c) => c.id === activeChapterId) ?? SITE_CONFIG.chapters[0];

  return (
    <>
      <div className="cinema-progress-hairline" aria-hidden="true">
        <div
          className="cinema-progress-hairline__fill"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header className={`cinema-hud ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-menu-open' : ''}`}>
        <div className="cinema-hud__left">
          <a
            href="#act-hero"
            className="cinema-hud__brand"
            data-cursor="HOME"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget('#act-hero');
            }}
          >
            <span className="cinema-hud__brand-mark" aria-hidden="true" />
            <span>{SITE_CONFIG.brand}</span>
          </a>

          <div className="cinema-hud__chapter" aria-live="polite">
            <strong>REEL {currentChapter.reel}</strong>
            <span>//</span>
            <span>{currentChapter.title}</span>
          </div>
        </div>

        <nav className="cinema-hud__right" aria-label="Primary controls">
          <button
            id="btn-toggle-sound"
            type="button"
            className={`hud-pill-btn ${soundOn ? 'is-active' : ''}`}
            onClick={onToggleSound}
            aria-pressed={soundOn}
            title="Toggle synthesized cinema soundscape"
          >
            {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span>{soundOn ? 'Sound On' : 'Sound Off'}</span>
          </button>

          <button
            id="btn-toggle-motion"
            type="button"
            className={`hud-pill-btn ${reducedMotion ? 'is-active' : ''}`}
            onClick={onToggleMotion}
            aria-pressed={reducedMotion}
            title="Toggle reduced motion mode"
          >
            <Sparkles size={14} />
            <span>{reducedMotion ? 'Calm' : 'Max Motion'}</span>
          </button>

          <button
            id="btn-toggle-menu"
            type="button"
            className={`hud-pill-btn ${menuOpen ? 'is-active' : ''}`}
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-controls="fullscreen-menu"
            data-cursor={menuOpen ? 'CLOSE' : 'INDEX'}
          >
            {menuOpen ? <X size={14} /> : <Menu size={14} />}
            <span>{menuOpen ? 'Close' : 'Index'}</span>
          </button>

          <button
            id="btn-hud-brief"
            type="button"
            className="hud-cta"
            onClick={onOpenBrief}
            data-cursor="BRIEF"
          >
            Start Brief
          </button>
        </nav>
      </header>

      <aside className="chapter-rail" aria-label="Chapter scrubber">
        {SITE_CONFIG.chapters.map((chapter) => {
          const isActive = chapter.id === activeChapterId;
          return (
            <button
              key={chapter.id}
              type="button"
              className={`chapter-rail__btn ${isActive ? 'is-active' : ''}`}
              aria-label={`Jump to Reel ${chapter.reel}: ${chapter.title}`}
              onClick={() => scrollToTarget(`#${chapter.id}`)}
            >
              <span className="chapter-rail__label">
                {chapter.reel} {chapter.title}
              </span>
              <span className="chapter-rail__tick" />
            </button>
          );
        })}
      </aside>

      <div className="cinema-timecode-bar" aria-hidden="true">
        <span>TC {timecode} · 24 FPS</span>
        <span>
          {Math.round(progress * 100)}% SCREENED
        </span>
      </div>
    </>
  );
}
