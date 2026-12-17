import { useEffect, useRef, useState } from 'react';
import './PaperPlane.css';

/**
 * Generates a graceful, hand-drawn flight path down the entire document
 * with gentle editorial curves and a playful little loop-de-loop.
 */
function buildFlightPath(w, h) {
  const isMobile = w < 768;
  const leftEdge = isMobile ? Math.max(18, w * 0.06) : Math.max(36, Math.min(w * 0.065, 92));
  const rightEdge = w - leftEdge;
  const midX = w * 0.5;

  const startY = Math.min(window.innerHeight * 0.72, 620);
  const endY = Math.max(startY + 400, h - 180);
  const span = endY - startY;

  const y = (t) => Math.round(startY + span * t);

  // Cute small loop-de-loop around ~44% down the page on desktop
  const loopCx = rightEdge - (isMobile ? 26 : 58);
  const loopCy = y(0.44);
  const loopR = isMobile ? 22 : 38;

  if (isMobile) {
    // Simpler, ultra-clean edge-hugging flight on mobile so text stays uncluttered
    return [
      `M ${rightEdge - 12} ${y(0)}`,
      `C ${rightEdge + 6} ${y(0.08)}, ${leftEdge + 10} ${y(0.16)}, ${leftEdge} ${y(0.24)}`,
      `C ${leftEdge - 8} ${y(0.34)}, ${rightEdge + 4} ${y(0.42)}, ${rightEdge} ${y(0.52)}`,
      `C ${rightEdge - 4} ${y(0.62)}, ${leftEdge + 8} ${y(0.72)}, ${leftEdge} ${y(0.82)}`,
      `C ${leftEdge + 4} ${y(0.9)}, ${rightEdge - 24} ${y(0.95)}, ${rightEdge - 14} ${y(1)}`,
    ].join(' ');
  }

  return [
    // Start gracefully below the vinyl player on the right
    `M ${rightEdge - 30} ${y(0)}`,
    // Swoop gently across toward the left margin above Featured Projects
    `C ${rightEdge + 10} ${y(0.06)}, ${midX + w * 0.12} ${y(0.1)}, ${leftEdge + 18} ${y(0.16)}`,
    // Glide down the left margin alongside Project 01
    `C ${leftEdge - 24} ${y(0.22)}, ${leftEdge + 38} ${y(0.28)}, ${leftEdge + 12} ${y(0.33)}`,
    // Drift smoothly across to the right margin into a cute loop-de-loop
    `C ${leftEdge + 10} ${y(0.38)}, ${loopCx - loopR * 1.4} ${loopCy + loopR * 0.6}, ${loopCx + loopR} ${loopCy}`,
    // The artistic little loop-de-loop
    `C ${loopCx + loopR * 1.15} ${loopCy - loopR * 1.25}, ${loopCx - loopR * 1.1} ${loopCy - loopR * 1.15}, ${loopCx - loopR * 0.65} ${loopCy + loopR * 0.15}`,
    `C ${loopCx - loopR * 0.25} ${loopCy + loopR * 1.2}, ${rightEdge + 12} ${y(0.52)}, ${rightEdge - 16} ${y(0.58)}`,
    // Sweep smoothly toward the left side through Expertise & Experience
    `C ${rightEdge - 36} ${y(0.65)}, ${leftEdge + 54} ${y(0.7)}, ${leftEdge + 14} ${y(0.77)}`,
    // Gentle arc across to settle near Contact
    `C ${leftEdge - 16} ${y(0.84)}, ${midX - w * 0.08} ${y(0.9)}, ${rightEdge - 64} ${y(0.95)}`,
    `C ${rightEdge - 22} ${y(0.975)}, ${rightEdge - 18} ${y(0.99)}, ${rightEdge - 38} ${y(1)}`,
  ].join(' ');
}

export default function PaperPlane() {
  const [dims, setDims] = useState({ width: 0, height: 0, d: '' });
  const [zone, setZone] = useState('sky'); // 'sky' | 'cream' | 'dark'

  const pathRef = useRef(null);
  const maskPathRef = useRef(null);
  const planeRef = useRef(null);
  const stateRef = useRef({
    current: 0.008,
    target: 0.008,
    rafId: null,
    totalLen: 0,
  });

  // Measure document dimensions and rebuild responsive path
  useEffect(() => {
    const updateDims = () => {
      const w = document.documentElement.clientWidth;
      const h = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      );
      if (w > 0 && h > 0) {
        setDims({ width: w, height: h, d: buildFlightPath(w, h) });
      }
    };

    updateDims();

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateDims);
      resizeObserver.observe(document.body);
    }
    window.addEventListener('resize', updateDims, { passive: true });
    window.addEventListener('load', updateDims);

    return () => {
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', updateDims);
      window.removeEventListener('load', updateDims);
    };
  }, []);

  // Animate plane & dashed trail smoothly on scroll
  useEffect(() => {
    const pathEl = pathRef.current;
    const maskEl = maskPathRef.current;
    const planeEl = planeRef.current;
    if (!pathEl || !maskEl || !planeEl || !dims.d) return;

    const totalLen = pathEl.getTotalLength();
    if (!totalLen) return;

    stateRef.current.totalLen = totalLen;
    maskEl.style.strokeDasharray = `${totalLen}`;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const computeTarget = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const raw = window.scrollY / maxScroll;
      // Keep a tiny initial progress so the plane is visible at rest in the hero
      return Math.min(1, Math.max(0.006, raw));
    };

    const renderAt = (progress) => {
      const len = totalLen * progress;
      const pt = pathEl.getPointAtLength(len);
      const lookAhead = Math.min(totalLen, len + 3);
      const lookBehind = Math.max(0, len - 3);
      const p1 = pathEl.getPointAtLength(lookBehind);
      const p2 = pathEl.getPointAtLength(lookAhead);
      const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x) * (180 / Math.PI);

      // Reveal dashed trail cleanly up to just behind the paper plane
      const trailLen = Math.max(0, len - 14);
      maskEl.style.strokeDashoffset = `${totalLen - trailLen}`;

      // Position and orient the paper plane along the tangent
      planeEl.setAttribute(
        'transform',
        `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${angle.toFixed(1)})`
      );

      // Detect background zone for harmonious trail contrast
      const heroEnd = window.innerHeight * 0.85;
      const contactEl = document.getElementById('contact');
      const contactTop = contactEl
        ? contactEl.getBoundingClientRect().top + window.scrollY
        : Infinity;

      if (pt.y < heroEnd) {
        setZone((prev) => (prev === 'sky' ? prev : 'sky'));
      } else if (pt.y >= contactTop - 20) {
        setZone((prev) => (prev === 'dark' ? prev : 'dark'));
      } else {
        setZone((prev) => (prev === 'cream' ? prev : 'cream'));
      }
    };

    // Initial placement
    const initial = computeTarget();
    stateRef.current.current = initial;
    stateRef.current.target = initial;
    renderAt(initial);

    const tick = () => {
      const s = stateRef.current;
      const diff = s.target - s.current;

      if (prefersReduced || Math.abs(diff) < 0.0003) {
        s.current = s.target;
        renderAt(s.current);
        s.rafId = null;
        return;
      }

      // Smooth inertial glide
      s.current += diff * 0.1;
      renderAt(s.current);
      s.rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      stateRef.current.target = computeTarget();
      if (!stateRef.current.rafId) {
        stateRef.current.rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (stateRef.current.rafId) {
        cancelAnimationFrame(stateRef.current.rafId);
        stateRef.current.rafId = null;
      }
    };
  }, [dims.d]);

  if (!dims.width || !dims.height || !dims.d) return null;

  return (
    <div
      className={`paper-plane-layer paper-plane-layer--${zone}`}
      style={{ height: `${dims.height}px` }}
      aria-hidden="true"
    >
      <svg
        className="paper-plane-svg"
        width={dims.width}
        height={dims.height}
        viewBox={`0 0 ${dims.width} ${dims.height}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Mask that reveals the anchored dashed line cleanly behind the plane */}
          <mask id="paper-plane-trail-mask" maskUnits="userSpaceOnUse">
            <path
              ref={maskPathRef}
              d={dims.d}
              stroke="#FFFFFF"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
          </mask>

          <filter id="paper-plane-shadow" x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#1A1A1A" floodOpacity="0.16" />
          </filter>
        </defs>

        {/* Hidden geometry path used for getPointAtLength */}
        <path ref={pathRef} d={dims.d} fill="none" stroke="none" />

        {/* Soft faint guide trail (barely-there paper sketch feel) */}
        <path
          className="paper-plane-trail-ghost"
          d={dims.d}
          strokeDasharray="4 9"
          strokeWidth="1.25"
          strokeLinecap="round"
          fill="none"
        />

        {/* Active drawn dashed trail behind the flying plane */}
        <path
          className="paper-plane-trail"
          d={dims.d}
          strokeDasharray="6 8"
          strokeWidth="1.75"
          strokeLinecap="round"
          fill="none"
          mask="url(#paper-plane-trail-mask)"
        />

        {/* Cute, minimal, hand-illustrated Origami Paper Plane */}
        <g ref={planeRef} className="paper-plane-craft" filter="url(#paper-plane-shadow)">
          <g className="paper-plane-bob">
            {/* Tiny playful sparkle dot trailing behind the tail */}
            <circle cx="-21" cy="0" r="1.6" className="paper-plane-spark" />

            {/* Lower wing */}
            <path
              d="M 16 0 L -13 11 L -7 2 Z"
              className="paper-plane__wing-bottom"
              strokeWidth="1.35"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {/* Inner shadowed origami crease */}
            <path
              d="M 16 0 L -7 2 L -10 7.5 L -3.5 3.5 Z"
              className="paper-plane__fold"
              strokeWidth="1.2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {/* Main top wing */}
            <path
              d="M 16 0 L -14 -10.5 L -7 2 Z"
              className="paper-plane__wing-top"
              strokeWidth="1.35"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {/* Delicate center fold highlight line */}
            <path
              d="M 15.5 0 L -7 2"
              className="paper-plane__crease-line"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
