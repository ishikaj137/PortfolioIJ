import { useEffect, useRef } from 'react';

/**
 * Parallax hook — applies scroll-based translateY to an element.
 * @param {number} speed — multiplier (0.1 = slow, 0.5 = fast)
 * @returns {React.RefObject}
 */
export function useParallax(speed = 0.3) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let ticking = false;

    function update() {
      const y = window.scrollY;
      el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    update(); // initial position
    return () => window.removeEventListener('scroll', onScroll);
  }, [speed]);

  return ref;
}
