import { useRef, useEffect } from 'react';
import HeroObjects from './HeroObjects';
import HeroDecorations from './HeroDecorations';
import './Hero.css';

export default function Hero() {
  const cloudsRef = useRef(null);
  const sunRef = useRef(null);
  const headlineRef = useRef(null);

  // Single scroll listener for parallax layers
  useEffect(() => {
    let ticking = false;

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY;
          if (cloudsRef.current) cloudsRef.current.style.transform = `translate3d(0, ${y * 0.1}px, 0)`;
          if (sunRef.current) sunRef.current.style.transform = `translate3d(0, ${y * 0.16}px, 0)`;
          if (headlineRef.current) headlineRef.current.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="hero" id="hero">

      {/* ── Layer 1: SVG noise grain for painterly texture ── */}
      <div className="hero__noise" aria-hidden="true">
        <svg width="100%" height="100%">
          <filter id="hero-noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#hero-noise)" />
        </svg>
      </div>

      {/* ── Layer 2: Subtle mid-sky wisps (clean left side, no extra clouds behind text) ── */}
      <div ref={cloudsRef} className="hero__clouds-back" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          {/* Subtle soft upper-mid wisp */}
          <g opacity="0.16" fill="#E2EDFB">
            <path d="M680,140 C740,120 800,130 860,125 C920,120 980,135 1020,130 C1040,145 980,165 920,160 C860,165 800,155 740,160 Z" />
          </g>
        </svg>
      </div>

      {/* ── Layer 3: Dimensional Striped Sun with Yellow Glow & Surrounding Clouds ── */}
      <div ref={sunRef} className="hero__sun-wrap" aria-hidden="true">
        {/* Warm golden-yellow ambient light spreading onto the blue sky */}
        <div className="hero__sun-glow" />

        {/* Soft atmospheric cloud haze behind the sun */}
        <div className="hero__sun-haze" />

        {/* 3D Illustrated Striped Sun with warm yellow shadow */}
        <div className="hero__sun">
          <svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">
            <defs>
              {/* Crisp diagonal striped pattern */}
              <pattern
                id="sun-stripes"
                patternUnits="userSpaceOnUse"
                width="14"
                height="14"
                patternTransform="rotate(45)"
              >
                <rect width="7" height="14" fill="#F9D342" />
                <rect x="7" width="7" height="14" fill="#FCEAA0" />
              </pattern>

              {/* 3D sphere volume lighting overlay */}
              <radialGradient id="sun-3d-light" cx="38%" cy="32%" r="70%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                <stop offset="45%" stopColor="#FFF9E0" stopOpacity="0.1" />
                <stop offset="85%" stopColor="#D99414" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#9C5E00" stopOpacity="0.52" />
              </radialGradient>

              {/* Inner rim bevel highlight */}
              <radialGradient id="sun-rim" cx="49%" cy="49%" r="50%">
                <stop offset="86%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="95%" stopColor="#FFFFFF" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#D4A017" stopOpacity="0.6" />
              </radialGradient>
            </defs>

            {/* Organic, slightly imperfect hand-drawn circular path */}
            <path
              d="M120,18 
                 C175,19 221,63 222,118 
                 C223,174 178,221 121,222 
                 C65,223 18,177 17,121 
                 C16,66 64,17 120,18 Z"
              fill="url(#sun-stripes)"
            />

            {/* 3D Sphere Volume Shading */}
            <path
              d="M120,18 
                 C175,19 221,63 222,118 
                 C223,174 178,221 121,222 
                 C65,223 18,177 17,121 
                 C16,66 64,17 120,18 Z"
              fill="url(#sun-3d-light)"
            />

            {/* Inner rim definition */}
            <path
              d="M120,18 
                 C175,19 221,63 222,118 
                 C223,174 178,221 121,222 
                 C65,223 18,177 17,121 
                 C16,66 64,17 120,18 Z"
              fill="url(#sun-rim)"
              stroke="rgba(255, 255, 255, 0.45)"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* ── Proper illustrated clouds hugging the sun ── */}
        {/* Left fluffy cloud — partially overlapping the left edge of the sun */}
        <div className="hero__sun-cloud hero__sun-cloud--left">
          <svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg">
            {/* Cloud shadow */}
            <path
              d="M25,85 C25,65 42,50 62,55 C70,35 98,28 116,42 C132,40 148,54 145,72 C154,78 152,94 138,98 L25,98 Z"
              fill="#E5DFD4"
              opacity="0.4"
            />
            {/* Cloud body */}
            <path
              d="M20,80 C20,60 38,46 58,50 C66,30 94,22 112,38 C128,35 144,50 140,68 C150,74 148,90 134,92 L20,92 Z"
              fill="#FFFDF8"
            />
            {/* Warm sunlight edge highlight */}
            <path
              d="M75,26 C90,20 108,26 118,40"
              fill="none"
              stroke="#FFF9E9"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Right fluffy cloud — resting at lower-right edge of the sun */}
        <div className="hero__sun-cloud hero__sun-cloud--right">
          <svg viewBox="0 0 170 120" xmlns="http://www.w3.org/2000/svg">
            {/* Cloud shadow */}
            <path
              d="M22,88 C22,68 40,55 60,60 C70,42 96,38 112,50 C128,48 144,60 140,78 C152,82 152,100 138,104 L22,104 Z"
              fill="#E5DFD4"
              opacity="0.4"
            />
            {/* Cloud body */}
            <path
              d="M18,82 C18,62 36,50 56,54 C66,36 92,32 108,44 C124,42 140,54 136,72 C148,76 148,94 134,98 L18,98 Z"
              fill="#FFFDF8"
            />
            {/* Sunlight highlight */}
            <path
              d="M22,62 C34,48 50,46 62,54"
              fill="none"
              stroke="#FFF9E9"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Upper-left small wispy cloud */}
        <div className="hero__sun-cloud hero__sun-cloud--top">
          <svg viewBox="0 0 110 50" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M10,35 C10,22 24,14 36,18 C44,8 60,8 70,16 C80,14 92,22 90,32 C98,35 96,44 88,46 L10,46 Z"
              fill="#FFFDF8"
              opacity="0.9"
            />
          </svg>
        </div>
      </div>

      {/* ── Layer 4: Eyebrow label ── */}
      <div className="hero__eyebrow">
        <span className="hero__eyebrow-dot" />
        <span>HELLO, I'M <span className="hero__name">ISHIKA JAIN</span> — AI ENGINEER</span>
      </div>

      {/* ── Layer 5: Main headline with per-letter interactive hover-yellow effect ── */}
      <div ref={headlineRef} className="hero__headline">
        <span className="hero__line hero__line--1">
          {'I Build'.split('').map((char, i) => (
            <span key={i} className="hero-char">{char === ' ' ? '\u00A0' : char}</span>
          ))}
        </span>
        <span className="hero__line hero__line--2">
          {'AI That'.split('').map((char, i) => (
            <span key={i} className="hero-char">{char === ' ' ? '\u00A0' : char}</span>
          ))}
        </span>
        <span className="hero__line hero__line--3">
          {'Understands.'.split('').map((char, i) => (
            <span key={i} className="hero-char">{char === ' ' ? '\u00A0' : char}</span>
          ))}
        </span>
      </div>

      {/* Accessible h1 */}
      <h1 className="sr-only" style={{
        position: 'absolute', width: 1, height: 1, overflow: 'hidden',
        clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap'
      }}>
        Ishika Jain - AI/ML Engineer. I build AI that understands.
      </h1>

      {/* ── Layer 6: Floating object (Retro Vinyl Music Player ONLY) ── */}
      <HeroObjects />

      {/* ── Layer 8: Hand-drawn editorial doodles ── */}
      <HeroDecorations />

    </section>
  );
}
