import { useEffect, useRef } from 'react';

/**
 * Parallax hook — applies subtle, GPU-accelerated scroll-based translateY
 * while respecting prefers-reduced-motion and capping offset past the hero.
 * @param {number} speed — multiplier (0.08 = subtle, 0.25 = noticeable)
 * @returns {React.RefObject}
 */
export function useParallax(speed = 0.2) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;

    function update() {
      const maxScroll = window.innerHeight * 1.25;
      const y = Math.min(window.scrollY, maxScroll);
      el.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`;
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      el.style.transform = '';
    };
  }, [speed]);

  return ref;
}
