import './WaveTransition.css';

/**
 * WaveTransition — Smooth, organic layered cloud-wave foreground transition.
 * Day mode: airy translucent cream-white clouds.
 * Night mode: deep moonlit twilight dark clouds.
 */
export default function WaveTransition() {
  return (
    <div className="wave-transition" aria-hidden="true">
      {/* Soft back cloud ridge */}
      <svg
        className="wave-transition__back"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          className="wave-transition__back-path"
          d="M0,115 C180,55 360,125 560,85 C760,45 940,120 1140,75 C1280,45 1380,72 1440,86 L1440,220 L0,220 Z"
        />
      </svg>

      {/* Primary cloud wave */}
      <svg
        className="wave-transition__main"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          className="wave-transition__main-path"
          d="M-10,125 C150,70 310,115 490,95 C670,75 810,135 1000,90 C1180,48 1320,88 1450,74 L1450,240 L-10,240 Z"
        />
      </svg>
    </div>
  );
}
