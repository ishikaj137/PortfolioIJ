import { useEffect, useRef, useState } from 'react';

export function useInView(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const threshold = options.threshold ?? 0.01;
  const rootMargin = options.rootMargin ?? '0px 0px 80px 0px';

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Immediately show if user prefers reduced motion or IntersectionObserver is unsupported
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    // Check if already in or above the viewport on mount
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight + 80) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, isVisible];
}
