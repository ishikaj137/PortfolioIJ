import { useRef, useEffect } from 'react';
import HeroObjects from './HeroObjects';
import HeroDecorations from './HeroDecorations';
import './Hero.css';

function AnimatedLine({ text, className }) {
  return (
    <span className={`hero__line ${className}`}>
      {text.split('').map((char, i) => (
        <span key={i} className="hero-char">
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}

export default function Hero({ theme = 'day' }) {
  const cloudsRef = useRef(null);
  const sunRef = useRef(null);
  const copyRef = useRef(null);

  // Subtle, reduced-motion-safe scroll parallax
  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          const maxScroll = window.innerHeight * 1.2;
          const y = Math.min(window.scrollY, maxScroll);
          if (cloudsRef.current) {
            cloudsRef.current.style.transform = `translate3d(0, ${(y * 0.08).toFixed(1)}px, 0)`;
          }
          if (sunRef.current) {
            sunRef.current.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
          }
          if (copyRef.current) {
            copyRef.current.style.transform = `translate3d(0, ${(y * 0.16).toFixed(1)}px, 0)`;
          }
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

      {/* ── Layer 2: Subtle atmospheric sky wisp ── */}
      <div ref={cloudsRef} className="hero__clouds-back" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <g opacity="0.14" fill="#E2EDFB">
            <path d="M620,145 C690,120 770,132 840,126 C910,120 980,136 1030,130 C1050,148 980,168 910,162 C840,168 760,158 690,162 Z" />
          </g>
        </svg>
      </div>

      {/* ── Layer 3: Celestial Body (Striped Sun ⇄ Luminous White Moon) & Clouds ── */}
      <div ref={sunRef} className="hero__sun-wrap" aria-hidden="true">
        <div className="hero__sun-glow" />
        <div className="hero__sun-haze" />

        {/* Day: 3D Illustrated Striped Sun */}
        <div className="hero__sun">
          <svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">
            <defs>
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

              <radialGradient id="sun-3d-light" cx="38%" cy="32%" r="70%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                <stop offset="45%" stopColor="#FFF9E0" stopOpacity="0.1" />
                <stop offset="85%" stopColor="#D99414" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#9C5E00" stopOpacity="0.48" />
              </radialGradient>

              <radialGradient id="sun-rim" cx="49%" cy="49%" r="50%">
                <stop offset="86%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="95%" stopColor="#FFFFFF" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#D4A017" stopOpacity="0.55" />
              </radialGradient>
            </defs>

            <path
              d="M120,18 C175,19 221,63 222,118 C223,174 178,221 121,222 C65,223 18,177 17,121 C16,66 64,17 120,18 Z"
              fill="url(#sun-stripes)"
            />
            <path
              d="M120,18 C175,19 221,63 222,118 C223,174 178,221 121,222 C65,223 18,177 17,121 C16,66 64,17 120,18 Z"
              fill="url(#sun-3d-light)"
            />
            <path
              d="M120,18 C175,19 221,63 222,118 C223,174 178,221 121,222 C65,223 18,177 17,121 C16,66 64,17 120,18 Z"
              fill="url(#sun-rim)"
              stroke="rgba(255, 255, 255, 0.45)"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Night: Illustrated Luminous White Moon */}
        <div className="hero__moon">
          <svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="moon-surface" cx="38%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="52%" stopColor="#F1F5FF" />
                <stop offset="86%" stopColor="#D7E0F2" />
                <stop offset="100%" stopColor="#B8C5DF" />
              </radialGradient>

              <radialGradient id="moon-rim" cx="50%" cy="50%" r="50%">
                <stop offset="84%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="96%" stopColor="#FFFFFF" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#DCE8FF" stopOpacity="0.8" />
              </radialGradient>
            </defs>

            {/* Organic hand-drawn circular moon body */}
            <path
              d="M120,18 C175,19 221,63 222,118 C223,174 178,221 121,222 C65,223 18,177 17,121 C16,66 64,17 120,18 Z"
              fill="url(#moon-surface)"
            />

            {/* Soft illustrated lunar craters */}
            <circle cx="86" cy="88" r="19" fill="#CBD5EA" opacity="0.42" />
            <circle cx="82" cy="85" r="14" fill="#E3EAF8" opacity="0.4" />
            <circle cx="152" cy="76" r="12" fill="#C7D2E8" opacity="0.38" />
            <circle cx="136" cy="146" r="24" fill="#C4CFE6" opacity="0.36" />
            <circle cx="131" cy="142" r="18" fill="#DCE5F7" opacity="0.34" />
            <circle cx="72" cy="152" r="10" fill="#C8D3E9" opacity="0.35" />
            <circle cx="170" cy="120" r="8" fill="#C4CFE6" opacity="0.32" />

            {/* Crisp luminous rim */}
            <path
              d="M120,18 C175,19 221,63 222,118 C223,174 178,221 121,222 C65,223 18,177 17,121 C16,66 64,17 120,18 Z"
              fill="url(#moon-rim)"
              stroke="rgba(255, 255, 255, 0.72)"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Left fluffy cloud */}
        <div className="hero__sun-cloud hero__sun-cloud--left">
          <svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg">
            <path
              className="hero__cloud-shadow"
              d="M25,85 C25,65 42,50 62,55 C70,35 98,28 116,42 C132,40 148,54 145,72 C154,78 152,94 138,98 L25,98 Z"
              fill="#E5DFD4"
              opacity="0.4"
            />
            <path
              className="hero__cloud-body"
              d="M20,80 C20,60 38,46 58,50 C66,30 94,22 112,38 C128,35 144,50 140,68 C150,74 148,90 134,92 L20,92 Z"
              fill="#FFFDF8"
            />
            <path
              className="hero__cloud-rim"
              d="M75,26 C90,20 108,26 118,40"
              fill="none"
              stroke="#FFF9E9"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Right fluffy cloud */}
        <div className="hero__sun-cloud hero__sun-cloud--right">
          <svg viewBox="0 0 170 120" xmlns="http://www.w3.org/2000/svg">
            <path
              className="hero__cloud-shadow"
              d="M22,88 C22,68 40,55 60,60 C70,42 96,38 112,50 C128,48 144,60 140,78 C152,82 152,100 138,104 L22,104 Z"
              fill="#E5DFD4"
              opacity="0.4"
            />
            <path
              className="hero__cloud-body"
              d="M18,82 C18,62 36,50 56,54 C66,36 92,32 108,44 C124,42 140,54 136,72 C148,76 148,94 134,98 L18,98 Z"
              fill="#FFFDF8"
            />
            <path
              className="hero__cloud-rim"
              d="M22,62 C34,48 50,46 62,54"
              fill="none"
              stroke="#FFF9E9"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Upper-left wispy cloud */}
        <div className="hero__sun-cloud hero__sun-cloud--top">
          <svg viewBox="0 0 110 50" xmlns="http://www.w3.org/2000/svg">
            <path
              className="hero__cloud-body"
              d="M10,35 C10,22 24,14 36,18 C44,8 60,8 70,16 C80,14 92,22 90,32 C98,35 96,44 88,46 L10,46 Z"
              fill="#FFFDF8"
              opacity="0.92"
            />
          </svg>
        </div>
      </div>

      {/* ── Layer 4: Subtle background sparkles ── */}
      <HeroDecorations />

      {/* ── Layer 5: Responsive Editorial Stage (never overlaps at any aspect ratio) ── */}
      <div className="hero__inner">
        <div ref={copyRef} className="hero__copy">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            <span>
              HELLO, I&apos;M <span className="hero__name">ISHIKA JAIN</span> - AI ENGINEER
            </span>
          </div>

          <h1 className="hero__headline" aria-label="I Build AI That Understands.">
            <AnimatedLine text="I Build" className="hero__line--1" />
            <AnimatedLine text="AI That" className="hero__line--2" />
            <AnimatedLine text="Understands." className="hero__line--3" />
          </h1>
        </div>

        <div className="hero__stage">
          <HeroObjects theme={theme} />
        </div>
      </div>
    </section>
  );
}
