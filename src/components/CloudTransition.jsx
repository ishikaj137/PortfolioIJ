/**
 * CloudTransition — Organic SVG wave shapes that transition
 * from the blue hero sky into the cream body background.
 * Sits at the very bottom of the hero, overlapping both.
 */
export default function CloudTransition() {
  return (
    <div className="cloud-transition" aria-hidden="true">
      {/* Back cloud layer — lighter, wider */}
      <svg
        className="cloud-transition__back"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,224 C120,180 240,200 360,190 C480,180 540,140 720,160 C900,180 1020,120 1140,150 C1260,180 1380,200 1440,180 L1440,320 L0,320 Z"
          fill="#EDE9E0"
          opacity="0.5"
        />
      </svg>

      {/* Main cloud layer — the primary cream wave */}
      <svg
        className="cloud-transition__main"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Wide organic curve */}
        <path
          d="M-20,300 C60,200 180,250 300,220 C420,190 480,280 600,240 C720,200 800,160 960,200 C1120,240 1200,180 1320,220 C1380,240 1460,200 1460,200 L1460,400 L-20,400 Z"
          fill="#F7F4EE"
        />
        {/* Overlapping accent cloud — left */}
        <path
          d="M-20,340 C80,290 160,310 260,300 C360,290 420,260 500,280 C580,300 640,320 720,310 L720,400 L-20,400 Z"
          fill="#F7F4EE"
        />
        {/* Small cloud wisp — right */}
        <path
          d="M900,320 C960,280 1040,300 1120,290 C1200,280 1280,260 1340,280 C1400,300 1460,290 1460,290 L1460,400 L900,400 Z"
          fill="#F7F4EE"
        />
      </svg>

      {/* Small decorative wisps floating above the main wave */}
      <svg
        className="cloud-transition__wisps"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left wisp */}
        <path
          d="M60,180 C100,160 140,150 180,160 C220,170 240,180 260,175 C280,170 300,180 320,180"
          fill="none"
          stroke="#EDE9E0"
          strokeWidth="2"
          opacity="0.5"
        />
        {/* Right wisp */}
        <path
          d="M1000,170 C1040,150 1080,160 1120,155 C1160,150 1200,165 1240,160"
          fill="none"
          stroke="#EDE9E0"
          strokeWidth="2"
          opacity="0.4"
        />
      </svg>
    </div>
  );
}
