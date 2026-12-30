import { Terminal, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { EASTER_EGGS, TOTAL_EASTER_EGGS } from '../../data/easterEggs';
import { eggStore } from '../../engine/easterEggStore';
import type { SpellKind } from '../../world/WorldEngine';

interface SecretConsoleModalProps {
  open: boolean;
  onClose: () => void;
  onCastSpell: (spell: SpellKind) => void;
  onToggleDisco: () => void;
  onJumpToZone: (pct: number) => void;
  onRuneClick: () => void;
}

export function SecretConsoleModal({
  open,
  onClose,
  onCastSpell,
  onToggleDisco,
  onJumpToZone,
  onRuneClick,
}: SecretConsoleModalProps) {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<string[]>([
    'MONOLITH ARCANE SHELL v3.14 — type "help" for commands.',
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  if (!open) return null;

  const pushLog = (line: string) => setLogs((prev) => [...prev.slice(-30), line]);

  const handleRun = (e: FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;
    pushLog(`> ${input}`);
    setInput('');

    if (cmd === 'help') {
      pushLog('Commands: ls, whoami, cat secret.txt, 418, coffee, hint, disco, party, spell, konami, gate, sanctum, unlock-all, status, clear');
    } else if (cmd === 'ls') {
      eggStore.unlock('egg-ch-18');
      pushLog('gate_01/  tunnel_02/  monoliths/  reactor/  secret.txt  easter_eggs.db');
    } else if (cmd === 'cat secret.txt') {
      eggStore.unlock('egg-ch-19');
      pushLog('CLASSIFIED: Taste, latency discipline, and 108 hidden relics rule the realm.');
    } else if (cmd === '418' || cmd === 'coffee') {
      eggStore.unlock('egg-ch-17');
      pushLog('HTTP 418 I am a teapot. Legacy espresso refused.');
    } else if (cmd === 'disco' || cmd === 'party') {
      eggStore.unlock('egg-ch-20');
      onToggleDisco();
      pushLog('DISCO SANCTUM TOGGLED. Enjoy the tungsten rave.');
    } else if (cmd === 'whoami') {
      pushLog('Archmage Principal Engineer · Clearance: LEVEL 70MM');
    } else if (cmd === 'hint') {
      const next = EASTER_EGGS.find((item) => !eggStore.isFound(item.id));
      pushLog(next ? `UNFOUND #${next.num}: ${next.hint}` : 'All 108 relics discovered. You are legend.');
    } else if (cmd === 'konami') {
      eggStore.unlock('egg-ch-01');
      pushLog('↑ ↑ ↓ ↓ ← → ← → B A — 30 extra lives granted.');
    } else if (cmd === 'spell') {
      onCastSpell('NOVA');
      pushLog('NOVA shockwave fired into the 3D scene.');
    } else if (cmd === 'gate') {
      onJumpToZone(0.02);
      pushLog('Teleporting to Gate 01...');
    } else if (cmd === 'sanctum') {
      onJumpToZone(0.98);
      pushLog('Teleporting to Final Sanctum...');
    } else if (cmd === 'status') {
      pushLog(`RELICS: ${eggStore.getCount()} / ${TOTAL_EASTER_EGGS} (${eggStore.getProgressPct()}%)`);
    } else if (cmd === 'unlock-all') {
      eggStore.unlockAllForDemo();
      pushLog('DEV OVERRIDE: All 108 relics unlocked in codex.');
    } else if (cmd === 'clear') {
      setLogs(['Console cleared.']);
    } else if (cmd === 'rm -rf /') {
      pushLog('Nice try. The Sanctum runs on immutable GitOps.');
    } else {
      pushLog(`Unknown command "${cmd}". Try "help" or "hint".`);
    }
  };

  return (
    <div
      id="secret-console-modal"
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Arcane developer terminal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="console-modal">
        <div className="drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Terminal size={14} color="var(--accent-tungsten)" />
            <span className="mono-label mono-label--amber">SECRET TERMINAL</span>
            <button
              type="button"
              className="hidden-rune-dot"
              title="Build π 3.14"
              onClick={onRuneClick}
            >
              π 3.14
            </button>
          </div>
          <button type="button" className="drawer-close" onClick={onClose}>
            Close <X size={14} />
          </button>
        </div>

        <div className="console-log">
          {logs.map((line, idx) => (
            <div key={idx} className="console-line">
              {line}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form onSubmit={handleRun} className="console-form">
          <span className="mono-label mono-label--amber">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type help, ls, disco, hint, 418..."
            autoComplete="off"
          />
        </form>
      </div>
    </div>
  );
}
