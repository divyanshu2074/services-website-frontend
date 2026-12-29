import { useEffect, useRef } from 'react';
import { gsap } from '../../engine/gsapSetup';

interface CinemaCursorProps {
  enabled: boolean;
}

export function CinemaCursor({ enabled }: CinemaCursorProps) {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canHover =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      window.innerWidth > 768;
    if (!enabled || !canHover) {
      document.body.classList.remove('has-cinema-cursor');
      return;
    }

    document.body.classList.add('has-cinema-cursor');
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!ring || !dot || !label) return;

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.34, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.34, ease: 'power3.out' });
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' });

    const onMove = (e: MouseEvent) => {
      ring.classList.remove('is-hidden');
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor], a, button, [role="button"]');
      if (!target) {
        ring.classList.remove('is-hover', 'is-labeled');
        label.textContent = '';
        return;
      }

      const customLabel = target.dataset.cursor;
      if (customLabel) {
        ring.classList.add('is-labeled');
        ring.classList.remove('is-hover');
        label.textContent = customLabel;
      } else {
        ring.classList.add('is-hover');
        ring.classList.remove('is-labeled');
        label.textContent = '';
      }
    };

    const onLeave = () => ring.classList.add('is-hidden');

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('has-cinema-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} className="cinema-cursor is-hidden" aria-hidden="true">
        <span ref={labelRef} className="cinema-cursor__label" />
      </div>
      <div ref={dotRef} className="cinema-cursor__dot" aria-hidden="true" />
    </>
  );
}
