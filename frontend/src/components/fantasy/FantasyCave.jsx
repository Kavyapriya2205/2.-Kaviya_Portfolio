const CAVE_PALETTES = {
  purple: {
    core: '#e9d5ff',
    mid: '#a855f7',
    outer: '#6b21a8',
    crystal: '#c084fc',
  },
  blue: {
    core: '#cffafe',
    mid: '#0ea5e9',
    outer: '#1d4ed8',
    crystal: '#38bdf8',
  },
  orange: {
    core: '#fef08a',
    mid: '#f97316',
    outer: '#9a3412',
    crystal: '#fbbf24',
  },
  green: {
    core: '#bbf7d0',
    mid: '#22c55e',
    outer: '#14532d',
    crystal: '#4ade80',
  },
};

export default function FantasyCave({
  glowColor = 'purple',
  levelLabel = 'LEVEL 01',
  variant = 'cave',
  align = 'left',
  onClick,
}) {
  const palette = CAVE_PALETTES[glowColor] || CAVE_PALETTES.purple;
  const uid = `cave-${glowColor}-${variant}-${align}`;

  if (variant === 'crystal-shrine') {
    return (
      <div
        className={`fantasy-landmark fantasy-landmark--${align}`}
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
      >
        <svg viewBox="0 0 360 280" className="fantasy-landmark-svg">
          <defs>
            <radialGradient id={`${uid}-aura`} cx="55%" cy="46%" r="48%">
              <stop offset="0%" stopColor="#e879f9" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#9333ea" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#07112b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-rock`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="60%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#091128" />
            </linearGradient>
            <linearGradient id={`${uid}-blade`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fdf4ff" />
              <stop offset="45%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#6b21a8" />
            </linearGradient>
          </defs>

          <circle cx="205" cy="130" r="115" fill={`url(#${uid}-aura)`} />

          {/* Pine trees */}
          <g transform="translate(290, 175)">
            <polygon points="0,-52 -24,0 24,0" fill="#0f4c5c" />
            <polygon points="0,-52 -13,-24 13,-24" fill="#bae6fd" opacity="0.7" />
            <polygon points="0,-24 -30,28 30,28" fill="#0b3642" />
            <rect x="-5" y="28" width="10" height="16" fill="#0f172a" />
          </g>

          {/* Stone Pedestal */}
          <ellipse cx="205" cy="212" rx="82" ry="22" fill="#0f172a" />
          <path d="M140,208 L156,178 L254,178 L270,208 Z" fill={`url(#${uid}-rock)`} stroke="#475569" strokeWidth="1.5" />
          <ellipse cx="205" cy="178" rx="49" ry="12" fill="#334155" />

          {/* Glowing Purple Crystal Formation */}
          <polygon points="175,180 154,125 186,138" fill="#9333ea" opacity="0.85" />
          <polygon points="236,180 258,128 224,142" fill="#a855f7" opacity="0.85" />

          {/* Illuminated Crystal Sword / Obelisk */}
          <g className="animate-float-slow">
            <polygon points="205,34 214,62 211,158 199,158 196,62" fill={`url(#${uid}-blade)`} />
            <polygon points="205,34 210,62 205,158 200,62" fill="#fae8ff" opacity="0.6" />
            <rect x="184" y="152" width="42" height="8" rx="4" fill="#e9d5ff" />
            <rect x="201" y="158" width="8" height="22" rx="2" fill="#7e22ce" />
          </g>

          {/* Level Signpost */}
          <g transform="translate(88, 212)">
            <rect x="-4" y="14" width="8" height="28" rx="2" fill="#334155" />
            <rect x="-44" y="-14" width="88" height="32" rx="7" fill="#1e293b" stroke="#c084fc" strokeWidth="1.8" />
            <text x="0" y="6" textAnchor="middle" fill="#f3e8ff" fontSize="12" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              {levelLabel}
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'final-lantern') {
    return (
      <div className={`fantasy-landmark fantasy-landmark--${align}`}>
        <svg viewBox="0 0 340 240" className="fantasy-landmark-svg">
          <defs>
            <radialGradient id={`${uid}-lamp`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#07112b" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Rocky outcrop */}
          <path d="M25,205 Q100,150 185,205 Z" fill="#1e293b" />
          <path d="M55,205 Q120,168 170,205 Z" fill="#0f172a" />

          {/* Hanging Lantern on Rock */}
          <g transform="translate(115, 165)">
            <circle cx="0" cy="0" r="56" fill={`url(#${uid}-lamp)`} className="animate-lantern" />
            <path d="M-2,-40 L-2,-18 L12,-18" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
            <rect x="-12" y="-14" width="24" height="30" rx="5" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
            <rect x="-7" y="-9" width="14" height="20" rx="3" fill="#fde047" className="animate-lantern" />
          </g>

          {/* Final Level Signpost */}
          <g transform="translate(235, 168)">
            <rect x="-5" y="18" width="10" height="36" rx="2" fill="#334155" />
            <rect x="-52" y="-18" width="104" height="42" rx="8" fill="#1e293b" stroke="#60a5fa" strokeWidth="2" />
            <text x="0" y="-1" textAnchor="middle" fill="#e0f2fe" fontSize="11.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              FINAL
            </text>
            <text x="0" y="14" textAnchor="middle" fill="#93c5fd" fontSize="11.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
              LEVEL
            </text>
          </g>
        </svg>
      </div>
    );
  }

  // Standard 3D Rocky Mountain Cave
  return (
    <div
      className={`fantasy-landmark fantasy-landmark--${align}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      <svg viewBox="0 0 380 280" className="fantasy-landmark-svg">
        <defs>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="62%" r="48%">
            <stop offset="0%" stopColor={palette.core} stopOpacity="1" />
            <stop offset="38%" stopColor={palette.mid} stopOpacity="0.88" />
            <stop offset="72%" stopColor={palette.outer} stopOpacity="0.4" />
            <stop offset="100%" stopColor="#07112b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-rockA`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="45%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#09132b" />
          </linearGradient>
          <linearGradient id={`${uid}-rockB`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="40%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id={`${uid}-snow`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Ambient Cave Light Spill */}
        <ellipse cx="195" cy="182" rx="145" ry="72" fill={`url(#${uid}-glow)`} className="cave-ambient-glow" />

        {/* Small Background Pine Trees */}
        <g transform="translate(54, 148)">
          <polygon points="0,-42 -20,0 20,0" fill="#0f4c5c" />
          <polygon points="0,-42 -11,-18 11,-18" fill="#bae6fd" opacity="0.7" />
          <polygon points="0,-18 -24,22 24,22" fill="#0b3642" />
        </g>
        <g transform="translate(328, 155)">
          <polygon points="0,-38 -18,0 18,0" fill="#0f4c5c" />
          <polygon points="0,-38 -10,-16 10,-16" fill="#bae6fd" opacity="0.7" />
          <polygon points="0,-16 -22,20 22,20" fill="#0b3642" />
        </g>

        {/* Cave Outer Rock Mass */}
        <polygon points="58,225 96,105 162,72 238,76 298,118 332,225" fill={`url(#${uid}-rockA)`} />
        <polygon points="96,105 162,72 195,112 135,148" fill={`url(#${uid}-rockB)`} />
        <polygon points="238,76 298,118 260,152 210,115" fill="#1e293b" />

        {/* Snow Dusting on Cave Ridge */}
        <path d="M122,94 Q165,68 232,78 Q258,86 244,98 Q192,88 122,94 Z" fill={`url(#${uid}-snow)`} />

        {/* Glowing Cave Mouth */}
        <path
          d="M128,222 C128,142 156,118 195,118 C234,118 262,142 262,222 Z"
          fill="#060d21"
          stroke="#334155"
          strokeWidth="4"
        />
        <path
          d="M136,222 C136,152 160,128 195,128 C230,128 254,152 254,222 Z"
          fill={`url(#${uid}-glow)`}
        />

        {/* Interior Glowing Crystals */}
        <polygon points="154,220 144,182 164,194" fill={palette.crystal} opacity="0.9" />
        <polygon points="236,220 248,184 226,196" fill={palette.crystal} opacity="0.9" />
        <polygon points="195,216 184,174 206,174" fill={palette.core} opacity="0.85" />

        {/* Foreground Boulders */}
        <polygon points="48,228 84,188 126,228" fill="#0f172a" />
        <polygon points="268,228 302,190 340,228" fill="#0f172a" />

        {/* Wooden / Stone Level Signpost */}
        <g transform={align === 'left' ? 'translate(84, 212)' : 'translate(298, 212)'}>
          <rect x="-4" y="14" width="8" height="28" rx="2" fill="#334155" />
          <rect
            x="-46"
            y="-14"
            width="92"
            height="32"
            rx="7"
            fill="#1e293b"
            stroke={palette.crystal}
            strokeWidth="1.8"
          />
          <text
            x="0"
            y="6"
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="12"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {levelLabel}
          </text>
        </g>
      </svg>
    </div>
  );
}
