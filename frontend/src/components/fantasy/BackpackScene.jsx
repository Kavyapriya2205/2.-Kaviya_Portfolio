export default function BackpackScene() {
  return (
    <svg viewBox="0 0 320 220" className="footer-backpack-svg" aria-hidden="true">
      <defs>
        <radialGradient id="footerLampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#050c1f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="packBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b4d7a" />
          <stop offset="55%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="scrollGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
      </defs>

      {/* Pine Trees behind */}
      <g transform="translate(275, 118)">
        <polygon points="0,-46 -22,0 22,0" fill="#0f4c5c" />
        <polygon points="0,-46 -12,-20 12,-20" fill="#bae6fd" opacity="0.6" />
        <polygon points="0,-20 -26,24 26,24" fill="#0b3642" />
      </g>

      {/* Snowy Rocks */}
      <ellipse cx="160" cy="196" rx="135" ry="20" fill="#09132b" />
      <path d="M35,190 Q80,152 130,190 Z" fill="#1e293b" />

      {/* Rolled Adventure Map / Scroll peeking out */}
      <g transform="translate(132, 65) rotate(14)">
        <rect x="-12" y="-22" width="24" height="56" rx="8" fill="url(#scrollGrad)" />
        <ellipse cx="0" cy="-22" rx="12" ry="5" fill="#fef3c7" />
      </g>

      {/* Fantasy Developer Backpack */}
      <g transform="translate(105, 86)">
        <rect x="-42" y="10" width="84" height="92" rx="22" fill="url(#packBody)" stroke="#475569" strokeWidth="2" />
        {/* Top Flap */}
        <path d="M-42,26 C-42,0 42,0 42,26 L38,52 L-38,52 Z" fill="#293548" stroke="#64748b" strokeWidth="1.5" />
        {/* Leather Straps & Buckles */}
        <rect x="-24" y="18" width="10" height="44" rx="4" fill="#92400e" />
        <rect x="14" y="18" width="10" height="44" rx="4" fill="#92400e" />
        <rect x="-26" y="42" width="14" height="10" rx="2" fill="#fbbf24" />
        <rect x="12" y="42" width="14" height="10" rx="2" fill="#fbbf24" />
        {/* Front Pocket */}
        <rect x="-26" y="64" width="52" height="30" rx="10" fill="#172554" stroke="#3b82f6" strokeOpacity="0.4" />
      </g>

      {/* Glowing Brass Lantern */}
      <g transform="translate(210, 152)">
        <circle cx="0" cy="0" r="64" fill="url(#footerLampGlow)" className="animate-lantern" />
        <path d="M-12,-24 C-12,-38 12,-38 12,-24" fill="none" stroke="#94a3b8" strokeWidth="3" />
        <rect x="-18" y="-22" width="36" height="8" rx="4" fill="#334155" />
        <rect x="-15" y="-14" width="30" height="38" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
        <rect x="-9" y="-8" width="18" height="26" rx="3" fill="#fde047" className="animate-lantern" />
        <rect x="-20" y="24" width="40" height="8" rx="4" fill="#334155" />
      </g>
    </svg>
  );
}
