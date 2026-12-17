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
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          className="wave-transition__back-path"
          d="M0,110 C180,45 360,122 560,78 C760,36 940,116 1140,68 C1280,38 1380,68 1440,82 L1440,240 L0,240 Z"
        />
      </svg>

      {/* Primary organic cloud wave */}
      <svg
        className="wave-transition__main"
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          className="wave-transition__main-path"
          d="M-10,122 C155,62 315,112 495,90 C675,68 815,132 1005,84 C1185,42 1325,84 1450,68 L1450,260 L-10,260 Z"
        />
      </svg>
    </div>
  );
}
