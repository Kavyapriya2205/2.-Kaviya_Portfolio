export default function HeroScene({ onScrollDown }) {
  return (
    <div className="hero-scene" aria-hidden="true">
      {/* Floating Glowing Crystals */}
      <svg className="hero-crystal hero-crystal--left animate-float-slow" viewBox="0 0 80 110">
        <defs>
          <linearGradient id="hcLeft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="55%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
        </defs>
        <polygon points="40,4 72,38 56,104 24,104 8,38" fill="url(#hcLeft)" />
        <polygon points="40,4 56,38 40,104 24,38" fill="#60a5fa" opacity="0.45" />
        <polygon points="40,4 72,38 56,38" fill="#bae6fd" opacity="0.7" />
      </svg>

      <svg className="hero-crystal hero-crystal--right animate-float-delayed" viewBox="0 0 70 96">
        <defs>
          <linearGradient id="hcRight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="60%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#172554" />
          </linearGradient>
        </defs>
        <polygon points="35,4 64,34 50,92 20,92 6,34" fill="url(#hcRight)" />
        <polygon points="35,4 50,34 35,92 20,34" fill="#93c5fd" opacity="0.4" />
      </svg>

      {/* Main 3D Snowy Mountain & Icy Lake Landscape */}
      <svg
        className="hero-landscape-svg"
        viewBox="0 0 1440 560"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <radialGradient id="skyAura" cx="50%" cy="28%" r="55%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#1d4ed8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#060e24" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="mtnLight" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#dbeafe" />
            <stop offset="45%" stopColor="#93c5fd" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
          <linearGradient id="mtnShadow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="45%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#091534" />
          </linearGradient>
          <linearGradient id="snowGround" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bfdbfe" />
            <stop offset="40%" stopColor="#60a5fa" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#07122c" />
          </linearGradient>
          <linearGradient id="icyLake" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#1d4ed8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <radialGradient id="portalGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#a5f3fc" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="torchGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="35%" stopColor="#fb923c" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1440" height="560" fill="url(#skyAura)" />

        {/* Distant Misty Mountains */}
        <polygon points="0,360 150,180 310,360" fill="#172554" opacity="0.8" />
        <polygon points="1130,360 1290,170 1440,360" fill="#172554" opacity="0.8" />

        {/* Left Hero 3D Mountain Range */}
        <polygon points="-40,420 190,105 380,420" fill="url(#mtnShadow)" />
        <polygon points="190,105 90,260 175,245 215,285 260,235 190,105" fill="url(#mtnLight)" />
        <polygon points="220,420 390,175 560,420" fill="url(#mtnShadow)" />
        <polygon points="390,175 315,285 380,265 425,300 450,260" fill="url(#mtnLight)" />

        {/* Right Hero 3D Mountain Range */}
        <polygon points="880,420 1070,175 1250,420" fill="url(#mtnShadow)" />
        <polygon points="1070,175 995,280 1060,265 1105,295 1135,260" fill="url(#mtnLight)" />
        <polygon points="1060,420 1265,95 1480,420" fill="url(#mtnShadow)" />
        <polygon points="1265,95 1165,250 1250,235 1295,280 1350,225" fill="url(#mtnLight)" />

        {/* Snowy Valley Floor */}
        <path
          d="M0,375 Q360,320 720,365 T1440,355 L1440,560 L0,560 Z"
          fill="url(#snowGround)"
        />

        {/* Frozen Icy Lake */}
        <ellipse cx="910" cy="405" rx="235" ry="52" fill="url(#icyLake)" stroke="#7dd3fc" strokeOpacity="0.45" strokeWidth="2" />
        <ellipse cx="890" cy="398" rx="140" ry="18" fill="#bae6fd" opacity="0.18" />

        {/* Glowing Left Pedestal & Portal Ring */}
        <circle cx="430" cy="335" r="88" fill="url(#portalGlow)" />
        <ellipse cx="430" cy="395" rx="76" ry="20" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2" />
        <ellipse cx="430" cy="390" rx="58" ry="14" fill="#38bdf8" opacity="0.45" />
        <circle
          cx="430"
          cy="322"
          r="52"
          fill="none"
          stroke="#bae6fd"
          strokeWidth="12"
          strokeDasharray="245 48"
          strokeLinecap="round"
        />
        <circle cx="430" cy="322" r="36" fill="none" stroke="#67e8f9" strokeWidth="3" opacity="0.7" />

        {/* Snow-covered Pine Trees */}
        {[
          { x: 165, y: 370, s: 1.0 },
          { x: 220, y: 385, s: 0.8 },
          { x: 285, y: 360, s: 0.9 },
          { x: 1110, y: 368, s: 0.95 },
          { x: 1175, y: 382, s: 1.1 },
          { x: 1245, y: 372, s: 0.82 },
        ].map((t, idx) => (
          <g key={idx} transform={`translate(${t.x}, ${t.y}) scale(${t.s})`}>
            <rect x="-4" y="18" width="8" height="16" fill="#0f172a" />
            <polygon points="0,-34 -22,6 22,6" fill="#0f4c5c" />
            <polygon points="0,-34 -13,-12 13,-12" fill="#e0f2fe" opacity="0.85" />
            <polygon points="0,-16 -26,20 26,20" fill="#0c3b47" />
            <polygon points="0,-16 -15,0 15,0" fill="#bae6fd" opacity="0.65" />
          </g>
        ))}

        {/* Wooden "SCROLL DOWN" Signpost */}
        <g
          transform="translate(555, 392)"
          className="cursor-pointer"
          onClick={onScrollDown}
        >
          <rect x="-4" y="18" width="8" height="32" rx="2" fill="#475569" />
          <rect x="-38" y="-12" width="76" height="34" rx="6" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" />
          <text x="0" y="3" textAnchor="middle" fill="#e0f2fe" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            SCROLL
          </text>
          <text x="0" y="15" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            DOWN
          </text>
        </g>

        {/* Fantasy Adventurer Silhouette with Glowing Torch */}
        <g transform="translate(715, 365)">
          <circle cx="34" cy="-34" r="34" fill="url(#torchGlow)" className="animate-lantern" />
          {/* Cloak / Body */}
          <path d="M-12,48 L-6,8 L10,8 L16,48 Z" fill="#091128" />
          <path d="M-8,10 L12,10 L18,38 L-14,38 Z" fill="#111d3d" />
          {/* Head */}
          <circle cx="2" cy="-2" r="10" fill="#091128" />
          {/* Staff & Torch Arm */}
          <line x1="-10" y1="18" x2="-22" y2="48" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          <line x1="10" y1="14" x2="32" y2="-16" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
          {/* Flame */}
          <path
            d="M34,-42 C41,-32 42,-22 34,-18 C26,-22 27,-32 34,-42 Z"
            fill="#fb923c"
            className="animate-lantern"
          />
          <path d="M34,-35 C38,-28 38,-22 34,-20 C30,-22 30,-28 34,-35 Z" fill="#fef08a" />
        </g>

        {/* Foreground Dark Snowy Rocks */}
        <path d="M0,455 Q190,415 350,485 L350,560 L0,560 Z" fill="#07122c" />
        <path d="M1080,475 Q1260,415 1440,455 L1440,560 L1080,560 Z" fill="#07122c" />
        <path d="M0,505 Q720,445 1440,515 L1440,560 L0,560 Z" fill="#050c1f" />
      </svg>
    </div>
  );
}
