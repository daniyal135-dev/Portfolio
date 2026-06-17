export default function RobotFace() {
  return (
    <svg
      className="bot-face-svg"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Antenna left */}
      <line x1="28" y1="42" x2="18" y2="28" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      <circle cx="18" cy="26" r="4" fill="#ef4444" />
      {/* Antenna right */}
      <line x1="92" y1="42" x2="102" y2="28" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
      <circle cx="102" cy="26" r="4" fill="#ef4444" />
      {/* Top cap */}
      <rect x="52" y="18" width="16" height="10" rx="2" fill="#eab308" />
      {/* Head */}
      <rect x="22" y="32" width="76" height="72" rx="18" fill="#f1f5f9" />
      <rect x="22" y="32" width="76" height="72" rx="18" stroke="#cbd5e1" strokeWidth="2" />
      {/* Face screen */}
      <rect x="32" y="48" width="56" height="44" rx="10" fill="#1e293b" />
      {/* Eyes */}
      <rect x="40" y="58" width="18" height="8" rx="4" fill="#38bdf8" />
      <rect x="62" y="58" width="18" height="8" rx="4" fill="#38bdf8" />
      {/* Mouth */}
      <rect x="50" y="74" width="20" height="6" rx="3" fill="#475569" />
    </svg>
  )
}
