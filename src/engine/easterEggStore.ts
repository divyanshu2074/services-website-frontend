import { EASTER_EGGS, TOTAL_EASTER_EGGS, type EasterEggDef } from '../data/easterEggs';

const STORAGE_KEY = 'monolith_relics_v1';

export type EggUnlockListener = (egg: EasterEggDef, totalFound: number) => void;

class EasterEggStore {
  private found = new Set<string>();
  private listeners = new Set<EggUnlockListener>();
  private changeListeners = new Set<() => void>();
  private spellHistory: string[] = [];
  private spellCount = 0;
  private inspectedRings = new Set<string>();
  private openedServices = new Set<string>();
  private openedCases = new Set<string>();
  private arcaneSight = false;

  constructor() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as string[];
        if (Array.isArray(parsed)) parsed.forEach((id) => this.found.add(id));
      }
    } catch {
      // Ignore storage restrictions
    }
  }

  public isFound(id: string): boolean {
    return this.found.has(id);
  }

  public getFoundIds(): string[] {
    return Array.from(this.found);
  }

  public getCount(): number {
    return this.found.size;
  }

  public isArcaneSight(): boolean {
    return this.arcaneSight;
  }

  public toggleArcaneSight(): boolean {
    this.arcaneSight = !this.arcaneSight;
    this.unlock('egg-hud-05');
    this.emitChange();
    return this.arcaneSight;
  }

  public unlock(id: string): boolean {
    if (this.found.has(id)) return false;
    const def = EASTER_EGGS.find((e) => e.id === id);
    if (!def) return false;

    this.found.add(id);
    this.persist();
    this.listeners.forEach((fn) => fn(def, this.found.size));
    this.emitChange();

    // Check milestone eggs automatically
    const c = this.found.size;
    if (c >= 25 && !this.found.has('egg-jr-08')) this.unlock('egg-jr-08');
    if (c >= 50 && !this.found.has('egg-jr-09')) this.unlock('egg-jr-09');
    if (c >= 100 && !this.found.has('egg-jr-10')) this.unlock('egg-jr-10');
    return true;
  }

  public recordSpell(spell: 'LUX' | 'PORTAL' | 'CHRONO' | 'ASTRAL' | 'NOVA', z: number): void {
    this.spellCount += 1;
    this.spellHistory.push(spell);
    if (this.spellHistory.length > 10) this.spellHistory.shift();

    if (spell === 'LUX') this.unlock('egg-sp-01');
    if (spell === 'PORTAL') this.unlock('egg-sp-02');
    if (spell === 'CHRONO') this.unlock('egg-sp-03');
    if (spell === 'ASTRAL') this.unlock('egg-sp-04');
    if (spell === 'NOVA') this.unlock('egg-sp-05');

    // Consecutive combos
    const last3 = this.spellHistory.slice(-3);
    if (last3.length === 3 && last3.every((s) => s === 'LUX')) this.unlock('egg-sp-06');
    if (last3.length === 3 && last3.every((s) => s === 'PORTAL')) this.unlock('egg-sp-07');

    // Full ordered pentagram
    const last5 = this.spellHistory.slice(-5).join(',');
    if (last5 === 'LUX,PORTAL,CHRONO,ASTRAL,NOVA') this.unlock('egg-sp-13');

    // Distinct 5 spells
    const uniq = new Set(this.spellHistory);
    if (uniq.size >= 5) this.unlock('egg-sp-14');

    // Count milestones
    if (this.spellCount >= 15) this.unlock('egg-sp-15');
    if (this.spellCount >= 30) this.unlock('egg-sp-16');

    // Zone-specific magic secrets
    if (z <= -48 && z >= -115) this.unlock('egg-sp-09');
    if (spell === 'LUX' && z <= -115 && z >= -210) this.unlock('egg-sp-10');
    if (spell === 'CHRONO' && z <= -205 && z >= -280) this.unlock('egg-sp-08');
    if (spell === 'ASTRAL' && z <= -335 && z >= -420) this.unlock('egg-sp-11');
    if (spell === 'NOVA' && z <= -520 && z >= -565) this.unlock('egg-sp-12');
  }

  public recordServiceOpen(id: string): void {
    this.openedServices.add(id);
    if (this.openedServices.size >= 3) this.unlock('egg-jr-05');
  }

  public recordCaseOpen(id: string): void {
    this.openedCases.add(id);
    if (this.openedCases.size >= 2) this.unlock('egg-jr-06');
  }

  public recordRadarRing(ring: string): void {
    if (['ADOPT', 'TRIAL', 'ASSESS', 'HOLD'].includes(ring)) {
      this.inspectedRings.add(ring);
      if (this.inspectedRings.size >= 4) this.unlock('egg-jr-07');
    }
  }

  public reset(): void {
    this.found.clear();
    this.persist();
    this.emitChange();
  }

  public unlockAllForDemo(): void {
    EASTER_EGGS.forEach((e) => this.found.add(e.id));
    this.persist();
    this.emitChange();
  }

  public onUnlock(fn: EggUnlockListener): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  public onChange(fn: () => void): () => void {
    this.changeListeners.add(fn);
    return () => {
      this.changeListeners.delete(fn);
    };
  }

  public getProgressPct(): number {
    return Math.round((this.found.size / TOTAL_EASTER_EGGS) * 100);
  }

  private persist(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(this.found)));
    } catch {
      // Ignore storage errors
    }
  }

  private emitChange(): void {
    this.changeListeners.forEach((fn) => fn());
  }
}

export const eggStore = new EasterEggStore();
