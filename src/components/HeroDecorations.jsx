import { useParallax } from '../hooks/useParallax';

/**
 * HeroDecorations — Clean, intentional hand-drawn editorial doodles:
 * - Playful handwritten "tune in ♫" with a sketched curved arrow pointing to the player
 * - Floating musical notes (♪, ♫) beside the cassette deck
 * - Small hand-drawn stars, sparkles, and subtle accent dots
 * - Extra clutter, extra lines, and heavy brush marks removed for an art-directed feel
 */
export default function HeroDecorations() {
  const slowRef = useParallax(0.08);
  const fastRef = useParallax(0.16);

  return (
    <>
      {/* ── Layer A: Slow-moving hand-drawn accents ── */}
      <div ref={slowRef} className="hero-deco hero-deco--slow" aria-hidden="true">

        {/* Small hand-drawn sparkle — upper left near 'I Build' */}
        <svg className="doodle doodle--sparkle-left" style={{ top: '18%', left: '4%' }}
          width="24" height="24" viewBox="0 0 24 24">
          <path
            d="M12,2 Q13,10 21,12 Q13,14 12,22 Q11,14 3,12 Q11,10 12,2 Z"
            fill="#FFF9E9"
            opacity="0.8"
          />
        </svg>

        {/* Small warm yellow dot — between headline lines */}
        <div className="deco-dot deco-dot--yellow" style={{ top: '39%', left: '40%' }} />

        {/* Small sparkle near the Sun and Clouds */}
        <svg className="doodle doodle--star-sun" style={{ top: '12%', right: '20%' }}
          width="18" height="18" viewBox="0 0 18 18">
          <path
            d="M9,1 Q10,7 16,9 Q10,11 9,17 Q8,11 2,9 Q8,7 9,1 Z"
            fill="#F9D342"
            opacity="0.85"
          />
        </svg>

      </div>

      {/* ── Layer B: Music Player Doodles ── */}
      <div ref={fastRef} className="hero-deco hero-deco--fast" aria-hidden="true">

        {/* Hand-drawn cursive 'tune in ♫' + sketched curly arrow pointing to the vinyl player */}
        <div className="doodle-tune-in" style={{ top: '30%', right: '31%' }}>
          <span className="doodle-tune-text">tune in ♫</span>
          <svg className="doodle-tune-arrow" width="55" height="42" viewBox="0 0 55 42">
            <path
              d="M8,8 C18,4 36,8 42,28"
              fill="none"
              stroke="#FFF9E9"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.85"
            />
            {/* Arrowhead */}
            <path
              d="M32,24 L43,30 L45,18"
              fill="none"
              stroke="#FFF9E9"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.9"
            />
          </svg>
        </div>

        {/* Floating musical notes beside the vinyl disc */}
        <div className="doodle-music-note doodle-music-note--1" style={{ top: '48%', right: '32%' }}>
          ♪
        </div>
        <div className="doodle-music-note doodle-music-note--2" style={{ top: '42%', right: '34%' }}>
          ♫
        </div>

        {/* Small gold accent dot near player */}
        <div className="deco-dot deco-dot--yellow" style={{ top: '60%', right: '6%' }} />

      </div>
    </>
  );
}
