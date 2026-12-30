export type EggCategory =
  | 'RELIC_3D'
  | 'SPELL'
  | 'CHEAT_CODE'
  | 'HUD_SECRET'
  | 'JOURNEY'
  | 'RUNE_HIDDEN';

export type EggRarity = 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY' | 'MYTHIC';

export interface EasterEggDef {
  id: string;
  num: number;
  title: string;
  category: EggCategory;
  rarity: EggRarity;
  hint: string;
  lore: string;
  // Optional 3D world placement for physical clickable objects
  pos?: [number, number, number];
  shape?: 'octa' | 'cube' | 'torus' | 'icosa' | 'cone' | 'sphere' | 'dodeca';
  color?: number;
  scale?: number;
}

/**
 * 108 REAL, UNIQUE, DISCOVERABLE EASTER EGGS
 * Every entry maps to an actual 3D clickable relic, magic spell combo,
 * keyboard cheat code, console command, HUD interaction, or journey milestone.
 */
export const EASTER_EGGS: EasterEggDef[] = [
  // ── 36 PHYSICAL 3D RELICS SCATTERED ACROSS GATES, TUNNELS & CHAMBERS ──
  { id: 'egg-3d-01', num: 1, title: 'The Golden One Ring', category: 'RELIC_3D', rarity: 'LEGENDARY', hint: 'Gleaming gold torus near the left pillar of Gate 01.', lore: 'One architecture to govern them all, one mesh to bind them.', pos: [-5.4, 2.2, 2], shape: 'torus', color: 0xf5c36d, scale: 0.72 },
  { id: 'egg-3d-02', num: 2, title: 'Rubber Duck of Debugging', category: 'RELIC_3D', rarity: 'COMMON', hint: 'Floating yellow beacon near the Citadel threshold right.', lore: 'Explains every race condition before you finish your sentence.', pos: [5.2, -1.6, -6], shape: 'sphere', color: 0xffd54f, scale: 0.65 },
  { id: 'egg-3d-03', num: 3, title: 'Spinning Inception Top', category: 'RELIC_3D', rarity: 'RARE', hint: 'Inverted cone hovering high above the First Gate arch.', lore: 'If it keeps spinning, the deployment is still in staging.', pos: [0.4, 4.9, -18], shape: 'cone', color: 0xc9d1d9, scale: 0.7 },
  { id: 'egg-3d-04', num: 4, title: 'Red Pill Capsule', category: 'RELIC_3D', rarity: 'EPIC', hint: 'Crimson octahedron hiding inside the Hyper-Tunnel left wall.', lore: 'See how deep the microservice call stack really goes.', pos: [-5.8, -0.8, -58], shape: 'octa', color: 0xe84855, scale: 0.75 },
  { id: 'egg-3d-05', num: 5, title: 'Blue Pill Capsule', category: 'RELIC_3D', rarity: 'RARE', hint: 'Cobalt octahedron mirrored across the Hyper-Tunnel right wall.', lore: 'Go back to believing nightly batch ETL is totally fine.', pos: [5.8, -0.8, -58], shape: 'octa', color: 0x3b82f6, scale: 0.75 },
  { id: 'egg-3d-06', num: 6, title: 'HAL-9000 Optic Eye', category: 'RELIC_3D', rarity: 'LEGENDARY', hint: 'Unblinking red sphere perched above the tunnel bend.', lore: "I'm sorry, Dave. I'm afraid I can't force-push to main.", pos: [-0.2, 4.5, -76], shape: 'sphere', color: 0xff2a2a, scale: 0.78 },
  { id: 'egg-3d-07', num: 7, title: 'Tron Identity Disc', category: 'RELIC_3D', rarity: 'RARE', hint: 'Glowing cyan torus skimming the mid Hyper-Tunnel floor.', lore: 'Everything you ship fights for the users.', pos: [3.6, -2.5, -88], shape: 'torus', color: 0x4fd1ff, scale: 0.74 },
  { id: 'egg-3d-08', num: 8, title: 'Weighted Companion Cube', category: 'RELIC_3D', rarity: 'EPIC', hint: 'Muted silver cube tucked beside the tunnel exit ribs.', lore: 'The Enrichment Center reminds you the SLA will never threaten to stab you.', pos: [-4.4, -2.2, -104], shape: 'cube', color: 0xe8a8c4, scale: 0.8 },
  { id: 'egg-3d-09', num: 9, title: 'Blue Police Box Relic', category: 'RELIC_3D', rarity: 'LEGENDARY', hint: 'Deep cobalt slab floating left of the AI Monolith.', lore: 'Bigger on the inside — just like a legacy monolith schema.', pos: [-11.5, 3.8, -130], shape: 'cube', color: 0x1d4ed8, scale: 0.92 },
  { id: 'egg-3d-10', num: 10, title: 'Arc Reactor Core', category: 'RELIC_3D', rarity: 'EPIC', hint: 'Ice-blue torus hovering high right in the Capabilities Hall.', lore: 'Proof that your platform team has a heart.', pos: [11.2, 4.1, -142], shape: 'torus', color: 0x7dd3fc, scale: 0.85 },
  { id: 'egg-3d-11', num: 11, title: 'Sauron Ember', category: 'RELIC_3D', rarity: 'RARE', hint: 'Fiery amber diamond drifting near the Cloud Monolith.', lore: 'Always watching CPU spikes across eu-west-1.', pos: [-10.8, -2.9, -154], shape: 'octa', color: 0xff6b00, scale: 0.82 },
  { id: 'egg-3d-12', num: 12, title: 'Origami Unicorn', category: 'RELIC_3D', rarity: 'RARE', hint: 'Pale bone cone glinting beside the Modernization obelisk.', lore: "It's too bad legacy code won't live. But then again, what does?", pos: [10.4, -2.4, -168], shape: 'cone', color: 0xf2efe9, scale: 0.72 },
  { id: 'egg-3d-13', num: 13, title: 'Golden Snitch', category: 'RELIC_3D', rarity: 'EPIC', hint: 'Tiny blazing sphere zipping high between the last monoliths.', lore: 'Worth 150 story points if captured before sprint freeze.', pos: [2.8, 5.4, -184], shape: 'sphere', color: 0xffd700, scale: 0.62 },
  { id: 'egg-3d-14', num: 14, title: 'Nokia 3310 Slab', category: 'RELIC_3D', rarity: 'COMMON', hint: 'Indestructible slate cube low-left before the Iris Airlock.', lore: 'Still has 99.999% battery uptime after twenty-five years.', pos: [-5.1, -2.6, -198], shape: 'cube', color: 0x4b5563, scale: 0.78 },
  { id: 'egg-3d-15', num: 15, title: 'Eye of Agamotto', category: 'RELIC_3D', rarity: 'MYTHIC', hint: 'Emerald icosahedron orbiting outside the Iris Airlock.', lore: 'Run git revert on the entire timeline if necessary.', pos: [5.4, 3.6, -214], shape: 'icosa', color: 0x22c55e, scale: 0.82 },
  { id: 'egg-3d-16', num: 16, title: 'Stargate Chevron VII', category: 'RELIC_3D', rarity: 'EPIC', hint: 'Gold chevron cone above the Reactor Gate axis.', lore: 'Seventh chevron locked. Wormhole to production open.', pos: [0, 5.6, -228], shape: 'cone', color: 0xf59e0b, scale: 0.84 },
  { id: 'egg-3d-17', num: 17, title: 'Flux Capacitor Node', category: 'RELIC_3D', rarity: 'LEGENDARY', hint: 'Blazing amber crystal inside the Arcane Reactor left flank.', lore: 'Requires 1.21 gigawatts of cloud autoscaling.', pos: [-7.2, 1.4, -245], shape: 'dodeca', color: 0xffc857, scale: 0.86 },
  { id: 'egg-3d-18', num: 18, title: 'Interstellar Tesseract', category: 'RELIC_3D', rarity: 'MYTHIC', hint: 'Floating translucent cube behind the Reactor core right.', lore: 'Sends hotfix hints backward across the bookcase of logs.', pos: [7.6, -1.3, -258], shape: 'cube', color: 0x93c5fd, scale: 0.9 },
  { id: 'egg-3d-19', num: 19, title: 'Gom Jabbar Box', category: 'RELIC_3D', rarity: 'RARE', hint: 'Dark obsidian cube sitting left of the Energy Bridge entry.', lore: "I must not fear technical debt. Debt is the mind-killer.", pos: [-6.4, -1.8, -284], shape: 'cube', color: 0x9ca3af, scale: 0.72 },
  { id: 'egg-3d-20', num: 20, title: 'Golden Triforce Shard', category: 'RELIC_3D', rarity: 'EPIC', hint: 'Shining pyramid tucked beneath the first Bridge Arch.', lore: 'Courage to refactor, Wisdom to scope, Power to ship.', pos: [6.2, 2.5, -296], shape: 'cone', color: 0xfacc15, scale: 0.78 },
  { id: 'egg-3d-21', num: 21, title: 'Voyager Golden Record', category: 'RELIC_3D', rarity: 'LEGENDARY', hint: 'Disc torus floating past the second Bridge Arch.', lore: 'A hello world message flung into interstellar space.', pos: [-6.8, 3.8, -310], shape: 'torus', color: 0xeab308, scale: 0.82 },
  { id: 'egg-3d-22', num: 22, title: 'Deathly Hallows Sigil', category: 'RELIC_3D', rarity: 'EPIC', hint: 'Silver triangle crystal guarding the third Bridge Arch.', lore: 'The Elder IDE, the Cache of Resurrection, the VPN Cloak.', pos: [6.6, -1.4, -322], shape: 'cone', color: 0xe2e8f0, scale: 0.78 },
  { id: 'egg-3d-23', num: 23, title: 'Floppy Disk 1.44MB', category: 'RELIC_3D', rarity: 'COMMON', hint: 'Tiny indigo square floating past the fourth Bridge Arch.', lore: 'The universal icon of Save, forged before the cloud existed.', pos: [-5.8, 1.2, -334], shape: 'cube', color: 0x38bdf8, scale: 0.68 },
  { id: 'egg-3d-24', num: 24, title: 'Infinity Time Stone', category: 'RELIC_3D', rarity: 'LEGENDARY', hint: 'Glowing green octahedron near Portal 01.', lore: 'Turns a 14-hour batch job into 11 milliseconds.', pos: [-8.6, 3.4, -352], shape: 'octa', color: 0x10b981, scale: 0.78 },
  { id: 'egg-3d-25', num: 25, title: 'Infinity Space Stone', category: 'RELIC_3D', rarity: 'LEGENDARY', hint: 'Deep sapphire crystal hovering opposite Portal 02.', lore: 'Active-active across three continents simultaneously.', pos: [8.8, 3.1, -370], shape: 'icosa', color: 0x0ea5e9, scale: 0.78 },
  { id: 'egg-3d-26', num: 26, title: 'Infinity Soul Stone', category: 'RELIC_3D', rarity: 'LEGENDARY', hint: 'Warm orange gem glowing beside Portal 03.', lore: 'Demands zero vanity metrics — only real user outcomes.', pos: [-8.4, -2.1, -388], shape: 'dodeca', color: 0xf97316, scale: 0.78 },
  { id: 'egg-3d-27', num: 27, title: 'Portal Cake Slice', category: 'RELIC_3D', rarity: 'RARE', hint: 'Warm white cone tucked under Portal 04.', lore: 'The cake is NOT a lie — it is just behind a feature flag.', pos: [8.2, -2.2, -406], shape: 'cone', color: 0xfda4af, scale: 0.74 },
  { id: 'egg-3d-28', num: 28, title: 'Master Emerald', category: 'RELIC_3D', rarity: 'RARE', hint: 'Tall jade crystal inside the Prism Tunnel entrance.', lore: 'Keeps floating islands — and Kubernetes pods — aloft.', pos: [-5.4, 3.1, -430], shape: 'octa', color: 0x34d399, scale: 0.8 },
  { id: 'egg-3d-29', num: 29, title: 'Kyber Crystal', category: 'RELIC_3D', rarity: 'EPIC', hint: 'Pale icy shard shining inside the mid Prism Tunnel.', lore: 'Wait until you hear the hum when your tests turn green.', pos: [5.6, 2.4, -446], shape: 'octa', color: 0x67e8f9, scale: 0.76 },
  { id: 'egg-3d-30', num: 30, title: 'Spice Melange Orb', category: 'RELIC_3D', rarity: 'MYTHIC', hint: 'Deep burnt-gold dodecahedron deep in the Prism Tunnel.', lore: 'He who controls the data contracts controls the universe.', pos: [0.6, -2.9, -460], shape: 'dodeca', color: 0xd97706, scale: 0.82 },
  { id: 'egg-3d-31', num: 31, title: 'Galileo Astrolabe Ring', category: 'RELIC_3D', rarity: 'RARE', hint: 'Bronze torus orbiting outside the Tech Radar Orrery.', lore: 'Charts the exact orbit of every engineering bet.', pos: [-9.2, 4.4, -486], shape: 'torus', color: 0xe8a33d, scale: 0.86 },
  { id: 'egg-3d-32', num: 32, title: 'Golden Paperclip (Clippy)', category: 'RELIC_3D', rarity: 'COMMON', hint: 'Silver torus winking beside the right Orrery ring.', lore: "It looks like you're deploying on a Friday. Want help?", pos: [9.4, -2.1, -498], shape: 'torus', color: 0xd1d5db, scale: 0.72 },
  { id: 'egg-3d-33', num: 33, title: 'Tamagotchi Core', category: 'RELIC_3D', rarity: 'COMMON', hint: 'Playful amber sphere near the Starfield Stargate.', lore: 'Keep your telemetry fed or the alerts get very loud.', pos: [-6.5, 1.8, -532], shape: 'sphere', color: 0xfbbf24, scale: 0.7 },
  { id: 'egg-3d-34', num: 34, title: 'Millennium Hyperdrive', category: 'RELIC_3D', rarity: 'LEGENDARY', hint: 'Fast-glowing white icosahedron inside the warp stream.', lore: 'Made the CI/CD Kessel Run in less than twelve seconds.', pos: [6.4, 2.2, -546], shape: 'icosa', color: 0xe0f2fe, scale: 0.82 },
  { id: 'egg-3d-35', num: 35, title: 'Black Monolith 1:4:9', category: 'RELIC_3D', rarity: 'MYTHIC', hint: 'Tiny obsidian shard hidden left of the Final Sanctum.', lore: 'My God, it is full of clean abstractions.', pos: [-7.8, -1.6, -574], shape: 'cube', color: 0xf5c36d, scale: 0.76 },
  { id: 'egg-3d-36', num: 36, title: 'Director’s Golden Slate', category: 'RELIC_3D', rarity: 'MYTHIC', hint: 'Blazing amber crystal floating behind the Final Credits gate.', lore: 'That is a wrap. Production locked at 70mm.', pos: [7.6, 3.8, -586], shape: 'dodeca', color: 0xfcd34d, scale: 0.86 },

  // ── 18 MAGIC SPELL DISCOVERIES & COMBOS ──
  { id: 'egg-sp-01', num: 37, title: 'First Spark (LUX)', category: 'SPELL', rarity: 'COMMON', hint: 'Cast the LUX spell from the Spell Dock or press key 1.', lore: 'Light cuts through architectural fog on demand.' },
  { id: 'egg-sp-02', num: 38, title: 'Sling-Ring Initiate', category: 'SPELL', rarity: 'COMMON', hint: 'Cast the PORTAL spell (key 2).', lore: 'Sparks rotate clockwise until reality politely steps aside.' },
  { id: 'egg-sp-03', num: 39, title: 'Keeper of Seconds', category: 'SPELL', rarity: 'COMMON', hint: 'Cast the CHRONO spell (key 3).', lore: 'Every slow build bends to your sense of timing.' },
  { id: 'egg-sp-04', num: 40, title: 'Third Eye Awakened', category: 'SPELL', rarity: 'COMMON', hint: 'Cast the ASTRAL Sight pulse (key 4).', lore: 'Invisible runes glow loud when you look past the DOM.' },
  { id: 'egg-sp-05', num: 41, title: 'Supernova Operator', category: 'SPELL', rarity: 'RARE', hint: 'Cast the NOVA shockwave (key 5).', lore: 'Sometimes the cleanest fix is a controlled shockwave.' },
  { id: 'egg-sp-06', num: 42, title: 'Lumos Maxima', category: 'SPELL', rarity: 'RARE', hint: 'Cast LUX three times in a row.', lore: 'Bright enough to expose every hardcoded secret in a repo.' },
  { id: 'egg-sp-07', num: 43, title: 'Sanctum Portal Loop', category: 'SPELL', rarity: 'EPIC', hint: 'Cast PORTAL three times in a row.', lore: 'Doctor Strange called — he wants his SLA back.' },
  { id: 'egg-sp-08', num: 44, title: 'Dormammu, I Have Come', category: 'SPELL', rarity: 'LEGENDARY', hint: 'Cast CHRONO inside the Iris / Reactor zone (Z < -200).', lore: 'Negotiating timeouts until the upstream service agrees.' },
  { id: 'egg-sp-09', num: 45, title: 'Archmage of the Tunnel', category: 'SPELL', rarity: 'RARE', hint: 'Cast any spell inside the Hyper-Tunnel.', lore: 'Magic echoes differently inside octagonal steel.' },
  { id: 'egg-sp-10', num: 46, title: 'Blazing Obelisk', category: 'SPELL', rarity: 'RARE', hint: 'Cast LUX inside the Hall of Six Monoliths.', lore: 'Illuminates the hidden craftsmanship inside each practice.' },
  { id: 'egg-sp-11', num: 47, title: 'Ghost in the Machine', category: 'SPELL', rarity: 'EPIC', hint: 'Cast ASTRAL inside the Portal Vortex Gallery.', lore: 'Sees the metrics behind the marketing.' },
  { id: 'egg-sp-12', num: 48, title: 'Starbreaker', category: 'SPELL', rarity: 'EPIC', hint: 'Cast NOVA inside the Warp Stargate tunnel.', lore: 'Splits hyperspace light into tungsten and cyan dust.' },
  { id: 'egg-sp-13', num: 49, title: 'The Grand Invocation', category: 'SPELL', rarity: 'MYTHIC', hint: 'Cast all 5 spells in order: 1 → 2 → 3 → 4 → 5.', lore: 'Full pentagram resonance achieved. The Sanctum bows.' },
  { id: 'egg-sp-14', num: 50, title: 'Elemental Mastery', category: 'SPELL', rarity: 'EPIC', hint: 'Cast each of the 5 distinct spells at least once.', lore: 'Balanced between speed, illumination, time, sight, and force.' },
  { id: 'egg-sp-15', num: 51, title: 'Trigger Happy Wizard', category: 'SPELL', rarity: 'RARE', hint: 'Cast 15 total spells in a session.', lore: 'Cooldowns are merely polite suggestions.' },
  { id: 'egg-sp-16', num: 52, title: 'Spellstorm', category: 'SPELL', rarity: 'LEGENDARY', hint: 'Cast 30 total spells in a session.', lore: 'CPU fans spinning like jet turbines in celebration.' },
  { id: 'egg-sp-17', num: 53, title: 'Opening Bolt', category: 'SPELL', rarity: 'COMMON', hint: 'Unlock the Citadel Gate during the 3D movie opening.', lore: 'Every epic film begins with one decisive crack of light.' },
  { id: 'egg-sp-18', num: 54, title: 'Spacebar Sorcerer', category: 'SPELL', rarity: 'COMMON', hint: 'Tap Spacebar to fire a quick canvas spell pulse.', lore: 'Reflexes honed on decades of spacebar actions.' },

  // ── 20 KEYBOARD CHEAT CODES & CONSOLE TERMINAL COMMANDS ──
  { id: 'egg-ch-01', num: 55, title: 'Konami Ascendant', category: 'CHEAT_CODE', rarity: 'MYTHIC', hint: 'Press ↑ ↑ ↓ ↓ ← → ← → B A anywhere.', lore: 'Thirty extra lives and zero merge conflicts granted.' },
  { id: 'egg-ch-02', num: 56, title: 'Colossal Cave (XYZZY)', category: 'CHEAT_CODE', rarity: 'RARE', hint: 'Type the word "xyzzy" anywhere outside an input.', lore: 'A hollow voice says "Production is green."' },
  { id: 'egg-ch-03', num: 57, title: 'God Mode (IDDQD)', category: 'CHEAT_CODE', rarity: 'EPIC', hint: 'Type "iddqd" anywhere on the page.', lore: 'Invulnerable to flaky tests and Tuesday outages.' },
  { id: 'egg-ch-04', num: 58, title: 'Very Happy Engineer (IDKFA)', category: 'CHEAT_CODE', rarity: 'EPIC', hint: 'Type "idkfa" anywhere on the page.', lore: 'All keys, all SDKs, and full staging permissions unlocked.' },
  { id: 'egg-ch-05', num: 59, title: 'Motherlode Budget', category: 'CHEAT_CODE', rarity: 'RARE', hint: 'Type "motherlode" anywhere.', lore: '+50,000 Simoleons added to your R&D runway.' },
  { id: 'egg-ch-06', num: 60, title: 'Meaning of Everything', category: 'CHEAT_CODE', rarity: 'LEGENDARY', hint: 'Type "42" anywhere.', lore: 'The answer is simple. The roadmap was the hard part.' },
  { id: 'egg-ch-07', num: 61, title: 'There Is No Spoon', category: 'CHEAT_CODE', rarity: 'EPIC', hint: 'Type "matrix" or "spoon" anywhere.', lore: 'It is not the DOM that scrolls — it is only yourself.' },
  { id: 'egg-ch-08', num: 62, title: 'Sudo Make Me a Sandwich', category: 'CHEAT_CODE', rarity: 'COMMON', hint: 'Type "sudo" anywhere.', lore: 'Permission granted. You are in the sudoers file now.' },
  { id: 'egg-ch-09', num: 63, title: 'Lumos Keystroke', category: 'CHEAT_CODE', rarity: 'COMMON', hint: 'Type "lumos" anywhere.', lore: 'Wand tip ignited — lighting engine boosted.' },
  { id: 'egg-ch-10', num: 64, title: 'Expecto Deployus', category: 'CHEAT_CODE', rarity: 'EPIC', hint: 'Type "expecto" anywhere.', lore: 'A silver stag drives every Dementor bug out of prod.' },
  { id: 'egg-ch-11', num: 65, title: 'Open Sesame Gate', category: 'CHEAT_CODE', rarity: 'RARE', hint: 'Type "sesame" anywhere.', lore: 'Speak friend and scroll through.' },
  { id: 'egg-ch-12', num: 66, title: 'Hello, World!', category: 'CHEAT_CODE', rarity: 'COMMON', hint: 'Type "hello" anywhere.', lore: 'Where every empire in silicon began.' },
  { id: 'egg-ch-13', num: 67, title: 'May the Force', category: 'CHEAT_CODE', rarity: 'RARE', hint: 'Type "jedi" or "force" anywhere.', lore: 'Use the logs, Luke. Let go of your assumptions.' },
  { id: 'egg-ch-14', num: 68, title: 'J.A.R.V.I.S. Online', category: 'CHEAT_CODE', rarity: 'RARE', hint: 'Type "jarvis" anywhere.', lore: 'All diagnostics nominal, sir. Shall I render the monolith?' },
  { id: 'egg-ch-15', num: 69, title: 'Winter Is Coming', category: 'CHEAT_CODE', rarity: 'RARE', hint: 'Type "winter" anywhere.', lore: 'Brace your auto-scalers for Black Friday traffic.' },
  { id: 'egg-ch-16', num: 70, title: 'Shazam Lightning', category: 'CHEAT_CODE', rarity: 'RARE', hint: 'Type "shazam" anywhere.', lore: 'Instant transformation from prototype to enterprise core.' },
  { id: 'egg-ch-17', num: 71, title: 'Teapot Protocol 418', category: 'CHEAT_CODE', rarity: 'EPIC', hint: 'Open Secret Console (` or Ctrl+K) and run "418".', lore: 'I am a teapot. I refuse to brew legacy coffee.' },
  { id: 'egg-ch-18', num: 72, title: 'Console Explorer (LS)', category: 'CHEAT_CODE', rarity: 'COMMON', hint: 'Open Secret Console (` or Ctrl+K) and run "ls".', lore: 'You found the hidden shell beneath the cinema screen.' },
  { id: 'egg-ch-19', num: 73, title: 'Secret Dossier (CAT)', category: 'CHEAT_CODE', rarity: 'RARE', hint: 'Run "cat secret.txt" inside the Secret Console.', lore: 'Classified truth: taste and latency discipline always win.' },
  { id: 'egg-ch-20', num: 74, title: 'Disco Sanctum Mode', category: 'CHEAT_CODE', rarity: 'LEGENDARY', hint: 'Run "disco" or "party" inside the Secret Console.', lore: 'The obsidian cathedral throws a sudden tungsten rave.' },

  // ── 16 HUD & INTERACTIVE UI MICRO-SECRETS ──
  { id: 'egg-hud-01', num: 75, title: 'Triple-Tap Monolith', category: 'HUD_SECRET', rarity: 'COMMON', hint: 'Click the top-left MONOLITH logo 3 times fast.', lore: 'Yes, the emblem is secretly watching how fast you click.' },
  { id: 'egg-hud-02', num: 76, title: 'Timecode Overclock', category: 'HUD_SECRET', rarity: 'RARE', hint: 'Click the bottom-left TC timecode 3 times.', lore: 'Projection reel bumped from 24fps to cinema overdrive.' },
  { id: 'egg-hud-03', num: 77, title: 'Anamorphic Purist', category: 'HUD_SECRET', rarity: 'COMMON', hint: 'Click the 2.39:1 SCOPE pill in the hero visor.', lore: 'Respects classic Panavision widescreen geometry.' },
  { id: 'egg-hud-04', num: 78, title: 'DJ Drop (Sound Toggle)', category: 'HUD_SECRET', rarity: 'RARE', hint: 'Toggle Sound On/Off 5 times.', lore: 'Sub-bass Hans Zimmer horn echoes through the sanctum.' },
  { id: 'egg-hud-05', num: 79, title: 'Arcane Sight Toggle', category: 'HUD_SECRET', rarity: 'COMMON', hint: 'Click the Eye/Scanner button inside the Relic Codex.', lore: 'Reveals glowing golden beacon lines to unfound relics.' },
  { id: 'egg-hud-06', num: 80, title: 'Zen Motion Master', category: 'HUD_SECRET', rarity: 'COMMON', hint: 'Toggle Calm / Max Motion mode in the HUD.', lore: 'Accessibility is sacred magic too.' },
  { id: 'egg-hud-07', num: 81, title: 'Shortcut Navigator', category: 'HUD_SECRET', rarity: 'COMMON', hint: 'Press the M key to open the Chapter Index.', lore: 'Power users never touch the scrollbar twice.' },
  { id: 'egg-hud-08', num: 82, title: 'Phantom Escape', category: 'HUD_SECRET', rarity: 'RARE', hint: 'Press Escape twice while no drawer is open.', lore: 'Trying to escape the cinema? Too compelling.' },
  { id: 'egg-hud-09', num: 83, title: 'Bengaluru Origin Ping', category: 'HUD_SECRET', rarity: 'COMMON', hint: 'Click BENGALURU hub in the Final Sanctum credits.', lore: '12.9716° N / 77.5946° E — AI & Core Systems HQ pinged.' },
  { id: 'egg-hud-10', num: 84, title: 'London Signal Ping', category: 'HUD_SECRET', rarity: 'COMMON', hint: 'Click LONDON hub in the Final Sanctum credits.', lore: '51.5072° N / 0.1276° W — Advisory desk online.' },
  { id: 'egg-hud-11', num: 85, title: 'New York Signal Ping', category: 'HUD_SECRET', rarity: 'COMMON', hint: 'Click NEW YORK hub in the Final Sanctum credits.', lore: '40.7128° N / 74.0060° W — Wall Street latency locked.' },
  { id: 'egg-hud-12', num: 86, title: 'Berlin Signal Ping', category: 'HUD_SECRET', rarity: 'COMMON', hint: 'Click BERLIN hub in the Final Sanctum credits.', lore: '52.5200° N / 13.4050° E — Industrial craft bay active.' },
  { id: 'egg-hud-13', num: 87, title: 'Singapore Signal Ping', category: 'HUD_SECRET', rarity: 'COMMON', hint: 'Click SINGAPORE hub in the Final Sanctum credits.', lore: '1.3521° N / 103.8198° E — APAC fiber bridge lit.' },
  { id: 'egg-hud-14', num: 88, title: 'Edition Year Stamp', category: 'HUD_SECRET', rarity: 'COMMON', hint: 'Click the © 2026 footer copyright line.', lore: 'Built in the golden era of web-native 3D cinema.' },
  { id: 'egg-hud-15', num: 89, title: 'Secret Brief Passphrase', category: 'HUD_SECRET', rarity: 'EPIC', hint: 'Write "easter egg" or "magic" inside the Project Brief box.', lore: 'Our architects reward observant explorers.' },
  { id: 'egg-hud-16', num: 90, title: 'Idle Dreamer', category: 'HUD_SECRET', rarity: 'RARE', hint: 'Stand still for 15 seconds inside the 3D world.', lore: 'Even in silence, the dust motes keep dancing around you.' },

  // ── 10 JOURNEY & EXPLORATION MILESTONES ──
  { id: 'egg-jr-01', num: 91, title: 'Threshold Crossed', category: 'JOURNEY', rarity: 'COMMON', hint: 'Scroll past 12% through the First Gate into the Hyper-Tunnel.', lore: 'Welcome inside the machine.' },
  { id: 'egg-jr-02', num: 92, title: 'Tenet Inversion', category: 'JOURNEY', rarity: 'RARE', hint: 'Reverse-scroll sharply backward after passing 30%.', lore: 'Entropy reverses cleanly on Lenis smooth rails.' },
  { id: 'egg-jr-03', num: 93, title: 'Full Screening', category: 'JOURNEY', rarity: 'RARE', hint: 'Reach 96% at the Final Sanctum gate.', lore: 'Post-credits scene unlocked in your heart.' },
  { id: 'egg-jr-04', num: 94, title: 'Speedrunner', category: 'JOURNEY', rarity: 'EPIC', hint: 'Reach the Final Sanctum quickly after entering.', lore: 'Who needs 120 minutes when you fly at warp?' },
  { id: 'egg-jr-05', num: 95, title: 'Practice Collector', category: 'JOURNEY', rarity: 'EPIC', hint: 'Open at least 3 Service Capability Dossiers.', lore: 'Mapping the full stack of enterprise leverage.' },
  { id: 'egg-jr-06', num: 96, title: 'Film Critic', category: 'JOURNEY', rarity: 'EPIC', hint: 'Open at least 2 Feature Case Study Screening Rooms.', lore: 'Popcorn optional. Architecture mandatory.' },
  { id: 'egg-jr-07', num: 97, title: 'Radar Sweeper', category: 'JOURNEY', rarity: 'RARE', hint: 'Inspect all 4 Tech Radar rings (ADOPT, TRIAL, ASSESS, HOLD).', lore: 'Complete situational awareness across the landscape.' },
  { id: 'egg-jr-08', num: 98, title: 'Quarter Master (25 Eggs)', category: 'JOURNEY', rarity: 'RARE', hint: 'Discover 25 total Easter Eggs.', lore: 'The Sanctum notices your keen eye.' },
  { id: 'egg-jr-09', num: 99, title: 'Halfway Legend (50 Eggs)', category: 'JOURNEY', rarity: 'LEGENDARY', hint: 'Discover 50 total Easter Eggs.', lore: 'Half the arcane archive revealed.' },
  { id: 'egg-jr-10', num: 100, title: 'Centurion (100 Eggs)', category: 'JOURNEY', rarity: 'MYTHIC', hint: 'Discover 100 total Easter Eggs.', lore: 'One hundred secrets bent to your will. Absolute legend.' },

  // ── 8 HIDDEN ARCANE RUNE HOTSPOTS ──
  { id: 'egg-rn-01', num: 101, title: 'Rune I — Alpha Corner', category: 'RUNE_HIDDEN', rarity: 'RARE', hint: 'A faint amber glyph sits in the top-left HUD corner edge.', lore: 'First seal of the obsidian builders.' },
  { id: 'egg-rn-02', num: 102, title: 'Rune II — Beta Corner', category: 'RUNE_HIDDEN', rarity: 'RARE', hint: 'A faint glyph hides inside the bottom-right HUD margin.', lore: 'Second seal keeping the framerate honest.' },
  { id: 'egg-rn-03', num: 103, title: 'Rune III — Spell Margin', category: 'RUNE_HIDDEN', rarity: 'RARE', hint: 'Look beside the Spell Dock bar for a tiny glowing sigil.', lore: 'Third seal woven into the invocation tray.' },
  { id: 'egg-rn-04', num: 104, title: 'Rune IV — Codex Seal', category: 'RUNE_HIDDEN', rarity: 'EPIC', hint: 'Click the tiny diamond emblem inside the Relic Codex header.', lore: 'Fourth seal hidden inside the ledger itself.' },
  { id: 'egg-rn-05', num: 105, title: 'Rune V — Menu Eclipse', category: 'RUNE_HIDDEN', rarity: 'EPIC', hint: 'Spot the secret glyph at the bottom of the Fullscreen Index Menu.', lore: 'Fifth seal lurking between chapters.' },
  { id: 'egg-rn-06', num: 106, title: 'Rune VI — Version Stamp', category: 'RUNE_HIDDEN', rarity: 'RARE', hint: 'Click the tiny "π 3.14" build mark inside the Secret Console.', lore: 'Sixth seal etched by the compilers.' },
  { id: 'egg-rn-07', num: 107, title: 'Rune VII — End Credits', category: 'RUNE_HIDDEN', rarity: 'LEGENDARY', hint: 'Click the hidden rune at the end of the leadership billing block.', lore: 'Seventh seal honoring everyone who ships craft.' },
  { id: 'egg-rn-08', num: 108, title: 'Rune VIII — Omega Sanctum', category: 'RUNE_HIDDEN', rarity: 'MYTHIC', hint: 'A final golden star floats right at the exact center of the Final Gate.', lore: '108 of 108. You mastered the entire MONOLITH universe.' },
];

export const TOTAL_EASTER_EGGS = EASTER_EGGS.length; // 108
