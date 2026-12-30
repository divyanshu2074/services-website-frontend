import { Clock, Eye, Flame, Orbit, Sun } from 'lucide-react';
import { useState } from 'react';
import type { SpellKind } from '../../world/WorldEngine';

interface SpellDockProps {
  onCast: (spell: SpellKind) => void;
  onRuneClick: () => void;
  arcaneSight: boolean;
}

const SPELLS: { id: SpellKind; key: string; label: string; desc: string; icon: typeof Sun }[] = [
  { id: 'LUX', key: '1', label: 'LUX', desc: 'Solar flare', icon: Sun },
  { id: 'PORTAL', key: '2', label: 'PORTAL', desc: 'Sling-ring', icon: Orbit },
  { id: 'CHRONO', key: '3', label: 'CHRONO', desc: 'Time slow', icon: Clock },
  { id: 'ASTRAL', key: '4', label: 'ASTRAL', desc: 'Reveal eggs', icon: Eye },
  { id: 'NOVA', key: '5', label: 'NOVA', desc: 'Shockwave', icon: Flame },
];

export function SpellDock({ onCast, onRuneClick, arcaneSight }: SpellDockProps) {
  const [recent, setRecent] = useState<SpellKind | null>(null);

  const handleCast = (id: SpellKind) => {
    setRecent(id);
    onCast(id);
    window.setTimeout(() => setRecent((r) => (r === id ? null : r)), 420);
  };

  return (
    <div className="spell-dock" role="toolbar" aria-label="Arcane spell bar">
      <button
        type="button"
        className="hidden-rune-dot"
        title="Hidden sigil"
        aria-label="Hidden arcane sigil III"
        onClick={onRuneClick}
      >
        ✦
      </button>
      {SPELLS.map((sp) => {
        const Icon = sp.icon;
        const active = recent === sp.id || (sp.id === 'ASTRAL' && arcaneSight);
        return (
          <button
            key={sp.id}
            id={`spell-btn-${sp.id.toLowerCase()}`}
            type="button"
            className={`spell-btn ${active ? 'is-firing' : ''}`}
            onClick={() => handleCast(sp.id)}
            title={`${sp.label} (${sp.key}) — ${sp.desc}`}
          >
            <span className="spell-btn__key">{sp.key}</span>
            <Icon size={15} />
            <span className="spell-btn__label">{sp.label}</span>
          </button>
        );
      })}
    </div>
  );
}
