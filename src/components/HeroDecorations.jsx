import { useParallax } from '../hooks/useParallax';

/**
 * HeroDecorations — Subtle hand-drawn sparkles floating in the sky.
 * Player-specific doodles now live inside HeroObjects so they stay anchored
 * directly to the vinyl player across all screen sizes.
 */
export default function HeroDecorations() {
  const slowRef = useParallax(0.07);

  return (
    <div ref={slowRef} className="hero-deco hero-deco--slow" aria-hidden="true">
      {/* Small hand-drawn sparkle — upper left */}
      <svg
        className="doodle doodle--sparkle-left"
        style={{ top: '20%', left: '3.5%' }}
        width="22"
        height="22"
        viewBox="0 0 24 24"
      >
        <path
          d="M12,2 Q13,10 21,12 Q13,14 12,22 Q11,14 3,12 Q11,10 12,2 Z"
          fill="#FFF9E9"
          opacity="0.78"
        />
      </svg>

      {/* Warm yellow sparkle near the sun */}
      <svg
        className="doodle doodle--star-sun"
        style={{ top: '14%', right: '22%' }}
        width="18"
        height="18"
        viewBox="0 0 18 18"
      >
        <path
          d="M9,1 Q10,7 16,9 Q10,11 9,17 Q8,11 2,9 Q8,7 9,1 Z"
          fill="#F9D342"
          opacity="0.88"
        />
      </svg>
    </div>
  );
}
