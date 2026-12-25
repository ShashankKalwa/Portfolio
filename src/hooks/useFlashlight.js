import { useEffect, useRef } from 'react';

/**
 * Zero-rerender pointer/touch flashlight hook.
 * Attaches passive native listeners to `containerRef` and mutates CSS custom
 * properties (`--fx`, `--fy`) and opacity on `overlayRef` inside one rAF per frame.
 */
export default function useFlashlight({ disabled = false } = {}) {
  const containerRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const overlay = overlayRef.current;
    if (!container || !overlay) return undefined;

    if (disabled) {
      overlay.style.opacity = '';
      return undefined;
    }

    let rafId = 0;
    let pending = null;

    const flush = () => {
      rafId = 0;
      const point = pending;
      if (!point) return;

      if (!point.active) {
        overlay.style.opacity = '0';
        return;
      }

      const rect = overlay.getBoundingClientRect();
      overlay.style.setProperty('--fx', `${(point.clientX - rect.left).toFixed(1)}px`);
      overlay.style.setProperty('--fy', `${(point.clientY - rect.top).toFixed(1)}px`);
      overlay.style.opacity = '1';
    };

    const schedule = (clientX, clientY, active) => {
      pending = { clientX, clientY, active };
      if (!rafId) {
        rafId = requestAnimationFrame(flush);
      }
    };

    const onPointerMove = (e) => schedule(e.clientX, e.clientY, true);
    const onPointerLeave = () => schedule(0, 0, false);
    const onTouchMove = (e) => {
      const touch = e.touches?.[0];
      if (touch) schedule(touch.clientX, touch.clientY, true);
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    container.addEventListener('touchend', onPointerLeave, { passive: true });
    container.addEventListener('touchcancel', onPointerLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      overlay.style.opacity = '';
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('touchend', onPointerLeave);
      container.removeEventListener('touchcancel', onPointerLeave);
    };
  }, [disabled]);

  return { containerRef, overlayRef };
}
