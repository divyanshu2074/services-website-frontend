import { Eye, RotateCcw, Search, Sparkles, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { EASTER_EGGS, TOTAL_EASTER_EGGS, type EggCategory } from '../../data/easterEggs';

interface EasterEggCodexProps {
  open: boolean;
  foundIds: string[];
  arcaneSight: boolean;
  onToggleArcaneSight: () => void;
  onClose: () => void;
  onRuneClick: () => void;
  onReset: () => void;
}

const CATEGORIES: { id: 'ALL' | EggCategory; label: string }[] = [
  { id: 'ALL', label: 'All (108)' },
  { id: 'RELIC_3D', label: '3D Relics (36)' },
  { id: 'SPELL', label: 'Spells (18)' },
  { id: 'CHEAT_CODE', label: 'Codes (20)' },
  { id: 'HUD_SECRET', label: 'HUD (16)' },
  { id: 'JOURNEY', label: 'Journey (10)' },
  { id: 'RUNE_HIDDEN', label: 'Runes (8)' },
];

export function EasterEggCodex({
  open,
  foundIds,
  arcaneSight,
  onToggleArcaneSight,
  onClose,
  onRuneClick,
  onReset,
}: EasterEggCodexProps) {
  const [cat, setCat] = useState<'ALL' | EggCategory>('ALL');
  const [query, setQuery] = useState('');
  const [showUnfoundOnly, setShowUnfoundOnly] = useState(false);

  const foundSet = useMemo(() => new Set(foundIds), [foundIds]);

  const filtered = useMemo(() => {
    return EASTER_EGGS.filter((e) => {
      if (cat !== 'ALL' && e.category !== cat) return false;
      if (showUnfoundOnly && foundSet.has(e.id)) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          e.title.toLowerCase().includes(q) ||
          e.hint.toLowerCase().includes(q) ||
          e.rarity.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [cat, query, showUnfoundOnly, foundSet]);

  if (!open) return null;

  const pct = Math.round((foundIds.length / TOTAL_EASTER_EGGS) * 100);

  return (
    <div
      id="easter-egg-codex"
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="108 Hidden Easter Eggs Codex"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="codex-modal">
        <div className="drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              type="button"
              className="hidden-rune-dot"
              title="Codex Seal"
              aria-label="Hidden arcane sigil IV"
              onClick={onRuneClick}
            >
              ◆
            </button>
            <span className="mono-label mono-label--amber">
              RELIC CODEX // {String(foundIds.length).padStart(3, '0')} OF {TOTAL_EASTER_EGGS} FOUND ({pct}%)
            </span>
          </div>
          <button
            id="btn-close-codex"
            type="button"
            className="drawer-close"
            onClick={onClose}
          >
            Close <X size={14} />
          </button>
        </div>

        <div className="codex-body">
          <div className="codex-top-row">
            <div className="codex-progress-wrap">
              <div className="codex-progress-track">
                <div className="codex-progress-fill" style={{ width: `${pct}%` }} />
              </div>
              <span className="mono-label">
                {TOTAL_EASTER_EGGS - foundIds.length} SECRETS REMAINING
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <button
                id="btn-arcane-sight"
                type="button"
                className={`industry-tab ${arcaneSight ? 'is-active' : ''}`}
                onClick={onToggleArcaneSight}
              >
                <Eye size={13} style={{ display: 'inline', marginRight: '0.35rem', verticalAlign: '-2px' }} />
                {arcaneSight ? 'Arcane Sight: ON' : 'Reveal 3D Beacons'}
              </button>
              <button
                type="button"
                className={`industry-tab ${showUnfoundOnly ? 'is-active' : ''}`}
                onClick={() => setShowUnfoundOnly((v) => !v)}
              >
                Unfound Only
              </button>
              <button
                type="button"
                className="industry-tab"
                onClick={onReset}
                title="Reset discovered progress"
              >
                <RotateCcw size={12} style={{ display: 'inline', marginRight: '0.3rem', verticalAlign: '-2px' }} />
                Reset
              </button>
            </div>
          </div>

          <div className="codex-filter-bar">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`industry-tab ${cat === c.id ? 'is-active' : ''}`}
                style={{ padding: '0.4rem 0.72rem' }}
                onClick={() => setCat(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="codex-search">
            <Search size={14} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search relics, hints, or rarities..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="codex-grid">
            {filtered.map((egg) => {
              const found = foundSet.has(egg.id);
              return (
                <div
                  key={egg.id}
                  className={`codex-card ${found ? 'is-found' : ''} rarity-${egg.rarity.toLowerCase()}`}
                >
                  <div className="codex-card__top">
                    <span className="mono-label">#{String(egg.num).padStart(3, '0')}</span>
                    <span className={`rarity-tag rarity-tag--${egg.rarity.toLowerCase()}`}>
                      {found && <Sparkles size={10} />} {egg.rarity}
                    </span>
                  </div>
                  <div className="codex-card__title">
                    {found ? egg.title : 'Unclaimed Secret'}
                  </div>
                  <p className="codex-card__text">
                    {found ? egg.lore : `Hint: ${egg.hint}`}
                  </p>
                  <div className="mono-label" style={{ marginTop: 'auto', opacity: 0.72 }}>
                    {egg.category.replace('_', ' ')}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
