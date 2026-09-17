import './WaveTransition.css';

/**
 * WaveTransition — Organic SVG paper-wave foreground transition.
 * Sits at the very top of the scrollable main content, overlapping the bottom
 * of the sticky hero scene.
 *
 * When scrolling down:
 * - The wave slides naturally upward like a rising paper landscape layer.
 * - Its organic curved top edge remains visible throughout the scroll.
 * - The blue hero sky is revealed above the curve, while Featured Projects
 *   emerges through the curve.
 * - Never a straight horizontal edge.
 */
export default function WaveTransition() {
  return (
    <div className="wave-transition" aria-hidden="true">
      {/* Back cloud/wave layer — softer, lighter, peeking slightly above */}
      <svg
        className="wave-transition__back"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,180 
             C160,110 320,170 480,130 
             C640,90 740,160 920,120 
             C1100,80 1260,150 1440,110 
             L1440,320 L0,320 Z"
          fill="#EDE9E0"
          opacity="0.65"
        />
      </svg>

      {/* Main primary cream wave — completely fills into the body background */}
      <svg
        className="wave-transition__main"
        viewBox="0 0 1440 380"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main sweeping organic curve */}
        <path
          d="M-20,180 
             C100,80 240,140 380,110 
             C520,80 600,180 760,130 
             C920,80 1020,40 1180,90 
             C1320,130 1400,85 1460,95 
             L1460,380 L-20,380 Z"
          fill="#F7F4EE"
        />
        {/* Overlapping secondary wave crest for paper depth */}
        <path
          d="M-20,230 
             C110,180 220,210 340,190 
             C460,170 540,130 660,160 
             C760,185 840,210 940,195 
             L940,380 L-20,380 Z"
          fill="#F7F4EE"
        />
        {/* Right side wave crest */}
        <path
          d="M1060,200 
             C1160,165 1280,185 1380,160 
             C1420,150 1460,165 1460,165 
             L1460,380 L1060,380 Z"
          fill="#F7F4EE"
        />
      </svg>

      {/* ── Hand-drawn curvy figures: broken parts of the wave (Reference 2) ── */}
      <svg
        className="wave-transition__broken-crests"
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <filter id="wave-chalk-texture" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>

        <g filter="url(#wave-chalk-texture)">
          {/* 1. Far-left floating curved splash dash */}
          <path
            d="M 50,60 C 68,48 95,50 112,65 C 98,70 72,66 50,60 Z"
            fill="#FFFDF8"
            opacity="0.9"
          />

          {/* 2. Mid-left detached cloud/foam crest with curved tail */}
          <path
            d="M 330,118 
               C 390,118 450,112 485,100 
               C 525,82 540,30 488,24 
               C 440,18 412,65 355,75 
               C 290,86 265,108 330,118 Z"
            fill="#FFFDF8"
          />

          {/* 2b. Small curved wisp above the mid-left crest */}
          <path
            d="M 388,38 C 408,18 432,20 448,32 C 435,38 412,36 388,38 Z"
            fill="#FFFDF8"
            opacity="0.88"
          />

          {/* 3. Center-right curving wave curl / foam hook */}
          <path
            d="M 855,95 
               C 920,68 995,72 1032,105 
               C 1055,128 1028,155 1000,150 
               C 972,144 972,118 995,106 
               C 1016,95 1034,112 1026,124 
               C 1010,86 935,78 855,95 Z"
            fill="#FFFDF8"
            opacity="0.95"
          />

          {/* 4. Far-right upward sweeping spray stroke */}
          <path
            d="M 1235,20 
               C 1275,68 1310,115 1332,162 
               C 1322,168 1295,122 1260,80 
               C 1238,52 1224,32 1235,20 Z"
            fill="#FFFDF8"
            opacity="0.92"
          />
        </g>
      </svg>
    </div>
  );
}
