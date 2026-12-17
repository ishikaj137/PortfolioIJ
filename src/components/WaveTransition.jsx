import './WaveTransition.css';

/**
 * WaveTransition — Artistic hand-drawn billowy cloud wave & painterly
 * chalky cloud-wisp doodles rising along the bottom of the hero.
 * Day mode: warm cream clouds & dry-brush wisps.
 * Night mode: deep twilight dark clouds & subtle moonlit wisps.
 */
export default function WaveTransition() {
  return (
    <div className="wave-transition" aria-hidden="true">
      {/* Layer 1: Soft background cloud ridge */}
      <svg
        className="wave-transition__back"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          className="wave-transition__back-path"
          d="M0,128 C160,65 340,140 530,96 C720,52 920,132 1120,86 C1270,52 1375,78 1440,94 L1440,240 L0,240 Z"
        />
      </svg>

      {/* Layer 2: Primary organic billowy cloud wave */}
      <svg
        className="wave-transition__main"
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          className="wave-transition__main-path"
          d="M-10,95
             C75,72 155,95 178,136
             C196,166 135,172 148,186
             C162,202 255,192 355,182
             C465,170 430,214 550,206
             C675,198 765,160 915,164
             C1045,168 1110,192 1085,214
             C1062,232 1150,234 1235,202
             C1318,170 1375,134 1450,126
             L1450,260 L-10,260 Z"
        />
      </svg>

      {/* Layer 3: Sculptural floating cloud puffs & painterly dry-brush wisps (keeps exact aspect ratio) */}
      <svg
        className="wave-transition__doodles"
        viewBox="0 0 1440 240"
        preserveAspectRatio="xMidYMax slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Subtle painterly chalky/dry-brush edge texture */}
          <filter id="cloud-chalk" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.45" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>

        <g filter="url(#cloud-chalk)">
          {/* 1. Far-left upper curving brush stroke */}
          <path
            className="wave-transition__wisp"
            d="M 88,36 C 142,32 204,48 258,78 C 238,84 185,62 128,52 C 102,48 82,44 88,36 Z"
          />

          {/* 2. Mid-left small floating cloud dash */}
          <path
            className="wave-transition__wisp"
            d="M 278,108 C 296,98 326,104 344,122 C 334,132 302,128 282,120 C 272,116 272,111 278,108 Z"
          />

          {/* 3. Center sculptural floating cloud puff with sweeping tail (like 2nd reference) */}
          <path
            className="wave-transition__puff"
            d="M 556,166
               C 596,162 638,154 662,144
               C 672,102 722,74 764,90
               C 796,102 806,138 794,158
               C 760,164 686,166 618,176
               C 572,182 528,178 556,166 Z"
          />

          {/* 3b. Curved painterly wisp hugging the left side of the center puff */}
          <path
            className="wave-transition__wisp"
            d="M 594,132 C 618,124 644,106 668,94 C 674,98 654,118 626,134 C 608,144 588,140 594,132 Z"
          />

          {/* 4. Right-center twin curling wind/cloud brush strokes */}
          <path
            className="wave-transition__wisp"
            d="M 1014,138 C 1068,128 1134,138 1172,164 C 1158,170 1114,148 1062,146 C 1034,145 1004,146 1014,138 Z"
          />
          <path
            className="wave-transition__wisp"
            d="M 1142,164 C 1116,174 1118,200 1152,208 C 1180,214 1204,202 1212,188 C 1196,198 1168,202 1148,194 C 1132,186 1134,174 1142,164 Z"
          />

          {/* 5. Far-right sweeping upward brush arc */}
          <path
            className="wave-transition__wisp"
            d="M 1296,132 C 1326,96 1368,66 1418,58 C 1424,68 1384,82 1348,108 C 1322,126 1306,144 1296,132 Z"
          />
        </g>
      </svg>
    </div>
  );
}
