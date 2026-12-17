import { useEffect, useRef, useState } from 'react';
import './PaperPlane.css';

/**
 * Converts a sequence of (x, y) points into a silky C1-continuous
 * Catmull-Rom -> Cubic Bezier SVG path string.
 */
function pointsToSmoothPath(pts) {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;

  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }

  return d;
}

/**
 * Generates a continuous, rhythmic wavy S-curve path from right near the
 * header all the way down to the bottom of the page.
 */
function buildWavyFlightPath(w, h) {
  const isMobile = w < 768;
  const startY = isMobile ? 88 : 112;
  const endY = Math.max(startY + 500, h - 140);
  const span = endY - startY;

  const centerX = w * 0.5;
  const amplitude = isMobile
    ? Math.min(w * 0.34, 150)
    : Math.min(w * 0.36, 440);

  const waveLength = isMobile ? 640 : 820;
  const stepY = 64;
  const steps = Math.max(14, Math.ceil(span / stepY));
  const startPhase = Math.PI * 0.62;

  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const y = startY + (span * i) / steps;
    const theta = startPhase + ((y - startY) / waveLength) * Math.PI * 2;
    const x = centerX + Math.sin(theta) * amplitude;
    pts.push({ x, y });
  }

  return pointsToSmoothPath(pts);
}

/** Shortest-angle interpolation in degrees so rotation never snaps across ±180° */
function lerpAngle(current, target, factor) {
  const diff = ((target - current + 540) % 360) - 180;
  return current + diff * factor;
}

export default function PaperPlane() {
  const [dims, setDims] = useState({ width: 0, height: 0, d: '' });
  const [zone, setZone] = useState('sky'); // 'sky' | 'cream' | 'dark'
  const [isFlowing, setIsFlowing] = useState(false);

  const pathRef = useRef(null);
  const maskPathRef = useRef(null);
  const planeWrapRef = useRef(null);
  const restTimerRef = useRef(null);
  const stateRef = useRef({
    current: 0,
    target: 0,
    angle: null,
    rafId: null,
    lastTime: 0,
    totalLen: 0,
    contactTop: Infinity,
  });

  // Measure document dimensions and rebuild responsive wavy path
  useEffect(() => {
    const updateDims = () => {
      const w = document.documentElement.clientWidth;
      const h = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      );
      const contactEl = document.getElementById('contact');
      stateRef.current.contactTop = contactEl
        ? contactEl.getBoundingClientRect().top + window.scrollY
        : Infinity;

      if (w > 0 && h > 0) {
        setDims({ width: w, height: h, d: buildWavyFlightPath(w, h) });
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

  // Frame-rate independent silky GPU-accelerated flight + flowing dashed wake
  useEffect(() => {
    const pathEl = pathRef.current;
    const maskEl = maskPathRef.current;
    const planeEl = planeWrapRef.current;
    if (!pathEl || !maskEl || !planeEl || !dims.d) return;

    const totalLen = pathEl.getTotalLength();
    if (!totalLen) return;

    stateRef.current.totalLen = totalLen;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const computeTarget = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      return Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const renderAt = (progress, dt = 0.016, snapAngle = false) => {
      const len = totalLen * progress;
      const pt = pathEl.getPointAtLength(len);

      const sampleDelta = 8;
      const p1 = pathEl.getPointAtLength(Math.max(0, len - sampleDelta));
      const p2 = pathEl.getPointAtLength(Math.min(totalLen, len + sampleDelta));
      const targetAngle = Math.atan2(p2.y - p1.y, p2.x - p1.x) * (180 / Math.PI);

      // Frame-rate independent smooth banking rotation
      const angleEase = 1 - Math.exp(-10 * dt);
      if (snapAngle || stateRef.current.angle === null) {
        stateRef.current.angle = targetAngle;
      } else {
        stateRef.current.angle = lerpAngle(stateRef.current.angle, targetAngle, angleEase);
      }

      // GPU-composited translate3d + rotate on the HTML wrapper (zero SVG repaint jitter)
      planeEl.style.transform = `translate3d(${pt.x.toFixed(2)}px, ${pt.y.toFixed(2)}px, 0) rotate(${stateRef.current.angle.toFixed(2)}deg)`;

      // Flowing dashed wake: reveal a graceful ~340px ribbon directly behind the tail
      const tailEnd = Math.max(0, len - 24);
      const wakeLength = 340;
      const wakeStart = Math.max(0, tailEnd - wakeLength);
      const visibleLen = Math.max(0, tailEnd - wakeStart);

      if (visibleLen <= 1) {
        maskEl.style.strokeDasharray = `0 ${totalLen}`;
      } else if (wakeStart <= 0.5) {
        maskEl.style.strokeDasharray = `${visibleLen.toFixed(1)} ${totalLen.toFixed(1)}`;
      } else {
        maskEl.style.strokeDasharray = `0 ${wakeStart.toFixed(1)} ${visibleLen.toFixed(1)} ${totalLen.toFixed(1)}`;
      }

      // Adapt trail color smoothly to current background zone
      const heroEnd = window.innerHeight * 0.85;
      if (pt.y < heroEnd) {
        setZone((prev) => (prev === 'sky' ? prev : 'sky'));
      } else if (pt.y >= stateRef.current.contactTop - 20) {
        setZone((prev) => (prev === 'dark' ? prev : 'dark'));
      } else {
        setZone((prev) => (prev === 'cream' ? prev : 'cream'));
      }
    };

    // Initial resting placement near the header (trail hidden at rest)
    const initial = computeTarget();
    stateRef.current.current = initial;
    stateRef.current.target = initial;
    stateRef.current.angle = null;
    stateRef.current.lastTime = 0;
    renderAt(initial, 0.016, true);

    const scheduleRest = () => {
      if (restTimerRef.current) clearTimeout(restTimerRef.current);
      restTimerRef.current = setTimeout(() => {
        setIsFlowing(false);
      }, 480);
    };

    const tick = (now) => {
      const s = stateRef.current;
      if (!s.lastTime) s.lastTime = now;
      const dt = Math.min((now - s.lastTime) / 1000, 0.05);
      s.lastTime = now;

      const diff = s.target - s.current;

      if (prefersReduced || Math.abs(diff) < 0.00018) {
        s.current = s.target;
        renderAt(s.current, dt);
        s.rafId = null;
        s.lastTime = 0;
        scheduleRest();
        return;
      }

      // Silky frame-rate independent exponential glide
      const posEase = 1 - Math.exp(-5.2 * dt);
      s.current += diff * posEase;
      renderAt(s.current, dt);
      s.rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const nextTarget = computeTarget();
      const moved = Math.abs(nextTarget - stateRef.current.target) > 0.00008;
      stateRef.current.target = nextTarget;

      if (moved && window.scrollY > 4) {
        if (restTimerRef.current) clearTimeout(restTimerRef.current);
        setIsFlowing(true);
      } else if (window.scrollY <= 4) {
        scheduleRest();
      }

      if (!stateRef.current.rafId) {
        stateRef.current.lastTime = 0;
        stateRef.current.rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (restTimerRef.current) clearTimeout(restTimerRef.current);
      if (stateRef.current.rafId) {
        cancelAnimationFrame(stateRef.current.rafId);
        stateRef.current.rafId = null;
      }
    };
  }, [dims.d]);

  if (!dims.width || !dims.height || !dims.d) return null;

  return (
    <div
      className={`paper-plane-layer paper-plane-layer--${zone}${isFlowing ? ' is-flowing' : ''}`}
      style={{ height: `${dims.height}px` }}
      aria-hidden="true"
    >
      {/* Flowing dashed trail SVG */}
      <svg
        className="paper-plane-svg"
        width={dims.width}
        height={dims.height}
        viewBox={`0 0 ${dims.width} ${dims.height}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <mask id="paper-plane-trail-mask" maskUnits="userSpaceOnUse">
            <path
              ref={maskPathRef}
              d={dims.d}
              stroke="#FFFFFF"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
          </mask>
        </defs>

        {/* Hidden geometry path */}
        <path ref={pathRef} d={dims.d} fill="none" stroke="none" />

        {/* Flowing dashed trail — visible ONLY while actively flowing */}
        <path
          className="paper-plane-trail"
          d={dims.d}
          strokeDasharray="6 8"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
          mask="url(#paper-plane-trail-mask)"
        />
      </svg>

      {/* GPU-composited Origami Paper Airplane (moves via translate3d for 120fps smoothness) */}
      <div ref={planeWrapRef} className="paper-plane-craft">
        <div className="paper-plane-bob">
          <svg
            className="paper-plane-icon"
            width="52"
            height="36"
            viewBox="-24 -17 50 34"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Far upper wing */}
            <path
              d="M 22 0 L -19 -13.5 L -11.5 -1.5 Z"
              className="paper-plane__far-wing"
              strokeWidth="0.9"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {/* Folded inner center valley shadow */}
            <path
              d="M 22 0 L -11.5 -1.5 L -13.5 6.8 L -5 2.4 Z"
              className="paper-plane__inner-fold"
              strokeWidth="0.85"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {/* Lower tucked belly keel */}
            <path
              d="M -11.5 -1.5 L -13.5 6.8 L -7.8 3.2 Z"
              className="paper-plane__keel"
              strokeWidth="0.8"
              strokeLinejoin="round"
            />

            {/* Main sweeping foreground wing */}
            <path
              d="M 22 0 L -17 12 L -5 2.4 L -11.5 -1.5 Z"
              className="paper-plane__near-wing"
              strokeWidth="0.95"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {/* Delicate paper ridge highlight */}
            <path
              d="M 21 0 L -11.5 -1.5"
              className="paper-plane__spine"
              strokeWidth="0.85"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
