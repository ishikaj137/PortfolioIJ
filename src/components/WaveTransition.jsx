import './WaveTransition.css';

/**
 * WaveTransition — Smooth, organic layered paper-wave foreground transition.
 * Rises gracefully over the bottom of the sticky blue sky hero and joins
 * seamlessly into the warm cream Work section.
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
          d="M0,115 C180,55 360,125 560,85 C760,45 940,120 1140,75 C1280,45 1380,72 1440,86 L1440,220 L0,220 Z"
          fill="#FFFDF8"
          opacity="0.32"
        />
      </svg>

      {/* Primary translucent cream paper wave */}
      <svg
        className="wave-transition__main"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M-10,125 C150,70 310,115 490,95 C670,75 810,135 1000,90 C1180,48 1320,88 1450,74 L1450,240 L-10,240 Z"
          fill="rgba(255, 253, 248, 0.46)"
        />
      </svg>
    </div>
  );
}
