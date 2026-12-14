export default function SteppingStones({ direction = 'left-to-right', showLantern = false }) {
  const stones =
    direction === 'left-to-right'
      ? [
          { cx: 140, cy: 18, rx: 18, ry: 8, rot: -8 },
          { cx: 175, cy: 42, rx: 20, ry: 9, rot: 4 },
          { cx: 220, cy: 66, rx: 22, ry: 9, rot: 10 },
          { cx: 268, cy: 90, rx: 21, ry: 8, rot: 6 },
          { cx: 312, cy: 114, rx: 19, ry: 8, rot: -4 },
        ]
      : [
          { cx: 312, cy: 18, rx: 18, ry: 8, rot: 8 },
          { cx: 268, cy: 42, rx: 20, ry: 9, rot: -4 },
          { cx: 220, cy: 66, rx: 22, ry: 9, rot: -10 },
          { cx: 175, cy: 90, rx: 21, ry: 8, rot: -6 },
          { cx: 140, cy: 114, rx: 19, ry: 8, rot: 4 },
        ];

  return (
    <div className="pathway-connector" aria-hidden="true">
      <svg viewBox="0 0 460 132" className="pathway-connector-svg">
        <defs>
          <radialGradient id="stoneLanternGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#07112b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {showLantern && (
          <g transform="translate(88, 68)">
            <circle cx="38" cy="-10" r="42" fill="url(#stoneLanternGlow)" className="animate-lantern" />
            <path d="M0,44 L0,-36 L38,-36 L38,-22" fill="none" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
            <path d="M0,-12 L22,-36" fill="none" stroke="#334155" strokeWidth="3.5" />
            <rect x="29" y="-22" width="18" height="24" rx="4" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.8" />
            <rect x="33" y="-17" width="10" height="14" rx="2" fill="#fde047" className="animate-lantern" />
          </g>
        )}

        {stones.map((s, idx) => (
          <g key={idx} transform={`translate(${s.cx}, ${s.cy}) rotate(${s.rot})`}>
            <ellipse cx="0" cy="4" rx={s.rx} ry={s.ry} fill="#091126" opacity="0.85" />
            <ellipse
              cx="0"
              cy="0"
              rx={s.rx}
              ry={s.ry}
              fill="#334155"
              stroke="#60a5fa"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />
            <ellipse cx="-4" cy="-2" rx={s.rx * 0.55} ry={s.ry * 0.4} fill="#64748b" opacity="0.4" />
          </g>
        ))}
      </svg>
    </div>
  );
}
