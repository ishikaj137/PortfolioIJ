import { useEffect } from 'react';

/**
 * Lightweight, Lenis-inspired inertial smooth scroll for desktop wheel & anchor links.
 * - Uses frame-rate independent exponential damping (silky on 60Hz, 120Hz, 144Hz+)
 * - Leaves native touch & scrollbar dragging untouched and in sync
 * - Respects prefers-reduced-motion: reduce
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // Leave touch-first devices with their native momentum scrolling
    const isCoarsePointer =
      window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    if (isCoarsePointer) return;

    const html = document.documentElement;
    html.classList.add('has-smooth-scroll');

    let current = window.scrollY;
    let target = window.scrollY;
    let rafId = null;
    let lastTime = 0;
    let isAnimating = false;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const clampTarget = (val) => Math.max(0, Math.min(getMaxScroll(), val));

    const tick = (now) => {
      if (!lastTime) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Frame-rate independent silky damping
      const ease = 1 - Math.exp(-8.5 * dt);
      const diff = target - current;

      if (Math.abs(diff) < 0.35) {
        current = target;
        window.scrollTo(0, current);
        isAnimating = false;
        rafId = null;
        lastTime = 0;
        return;
      }

      current += diff * ease;
      window.scrollTo(0, current);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!isAnimating) {
        isAnimating = true;
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onWheel = (e) => {
      // Allow zoom (Ctrl+wheel) or scrollable nested containers if any
      if (e.ctrlKey || e.metaKey) return;
      if (document.body.style.overflow === 'hidden') return;

      e.preventDefault();

      // Normalize deltaMode (pixels vs lines vs pages)
      let deltaY = e.deltaY;
      if (e.deltaMode === 1) deltaY *= 32;
      else if (e.deltaMode === 2) deltaY *= window.innerHeight;

      if (!isAnimating) {
        current = window.scrollY;
        target = window.scrollY;
      }

      target = clampTarget(target + deltaY * 0.92);
      startLoop();
    };

    // Sync if user drags scrollbar, uses keyboard, or jumps via browser
    const onNativeScroll = () => {
      if (!isAnimating) {
        current = window.scrollY;
        target = window.scrollY;
      }
    };

    // Smoothly glide to anchor links (#work, #expertise, #experience, #contact, #hero)
    const onClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;

      const dest = document.querySelector(hash);
      if (!dest) return;

      e.preventDefault();
      const destTop =
        hash === '#hero'
          ? 0
          : dest.getBoundingClientRect().top + window.scrollY;

      current = window.scrollY;
      target = clampTarget(destTop);
      startLoop();
    };

    const onKeyDown = (e) => {
      if (
        ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(
          e.key
        )
      ) {
        // Cancel any active wheel glide so keyboard scroll responds immediately
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
          isAnimating = false;
        }
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    document.addEventListener('click', onClick);
    window.addEventListener('keydown', onKeyDown, { passive: true });

    return () => {
      html.classList.remove('has-smooth-scroll');
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onNativeScroll);
      document.removeEventListener('click', onClick);
      window.removeEventListener('keydown', onKeyDown);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);
}
