/**
 * Live Optical Data-Prism Canvas for Capability 06 (Data & Real-Time Analytics)
 * Renders flowing tungsten & anamorphic cyan refractive signal ribbons.
 */
export function startDataPrismCanvas(canvas: HTMLCanvasElement, reducedMotion: boolean): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  let rafId = 0;
  let disposed = false;
  let width = 640;
  let height = 360;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(100, rect.width || 640);
    height = Math.max(100, rect.height || 360);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  const ribbons = Array.from({ length: 14 }, (_, i) => ({
    offset: i * 0.48,
    amp: 18 + (i % 5) * 14,
    freq: 0.0045 + (i % 4) * 0.0012,
    speed: 0.65 + (i % 3) * 0.25,
    isAmber: i % 3 !== 0,
    yBase: 0.16 + (i / 14) * 0.68,
    alpha: 0.22 + (i % 4) * 0.14,
  }));

  let t = 0;

  const draw = () => {
    if (disposed) return;
    t += reducedMotion ? 0.003 : 0.018;

    // Obsidian acoustic chamber backdrop
    const bg = ctx.createRadialGradient(
      width * 0.62,
      height * 0.42,
      10,
      width * 0.5,
      height * 0.5,
      width * 0.8
    );
    bg.addColorStop(0, '#161412');
    bg.addColorStop(0.55, '#0b0c10');
    bg.addColorStop(1, '#050507');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Subtle prism glass pillars
    for (let i = 0; i < 6; i++) {
      const px = width * (0.14 + i * 0.145);
      const pw = width * 0.045;
      const g = ctx.createLinearGradient(px, 0, px + pw, 0);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.45, 'rgba(242,239,233,0.055)');
      g.addColorStop(0.52, 'rgba(232,163,61,0.08)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(px, 0, pw, height);
    }

    // Flowing refractive light ribbons
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const r of ribbons) {
      ctx.beginPath();
      const baseY = height * r.yBase;
      for (let x = -10; x <= width + 10; x += 12) {
        const wave =
          Math.sin(x * r.freq + t * r.speed + r.offset) * r.amp +
          Math.cos(x * r.freq * 2.1 - t * 0.45 + r.offset) * (r.amp * 0.35);
        const y = baseY + wave;
        if (x === -10) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = r.isAmber
        ? `rgba(232, 163, 61, ${r.alpha})`
        : `rgba(115, 173, 199, ${r.alpha * 0.85})`;
      ctx.lineWidth = r.isAmber ? 1.8 : 1.2;
      ctx.stroke();

      // Traveling telemetry photon pulse
      const pulseX = ((t * 115 * r.speed + r.offset * 190) % (width + 120)) - 60;
      const pulseY =
        baseY +
        Math.sin(pulseX * r.freq + t * r.speed + r.offset) * r.amp +
        Math.cos(pulseX * r.freq * 2.1 - t * 0.45 + r.offset) * (r.amp * 0.35);
      const pg = ctx.createRadialGradient(pulseX, pulseY, 0, pulseX, pulseY, 16);
      pg.addColorStop(0, r.isAmber ? 'rgba(255,220,150,0.9)' : 'rgba(165,225,250,0.8)');
      pg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(pulseX, pulseY, 16, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    if (!reducedMotion) {
      rafId = requestAnimationFrame(draw);
    }
  };

  draw();

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    ro.disconnect();
  };
}
