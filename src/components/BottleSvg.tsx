export function BottleSvg() {
  return (
    <svg viewBox="0 0 200 520" width="170" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1a0a0d" />
          <stop offset=".3" stopColor="#3a1219" />
          <stop offset=".5" stopColor="#5a1d28" />
          <stop offset=".7" stopColor="#3a1219" />
          <stop offset="1" stopColor="#150609" />
        </linearGradient>
        <linearGradient id="gc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F0D890" />
          <stop offset=".5" stopColor="#C9A84C" />
          <stop offset="1" stopColor="#7A5A1A" />
        </linearGradient>
        <linearGradient id="hl" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="rgba(255,255,255,0)" />
          <stop offset=".5" stopColor="rgba(255,255,255,.12)" />
          <stop offset="1" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>
      <path d="M84 38 Q80 44 80 54 L120 54 Q120 44 116 38 Z" fill="url(#gc)" />
      <ellipse cx="100" cy="38" rx="16" ry="3.5" fill="url(#gc)" />
      <path d="M84 54 Q80 84 78 112 L122 112 Q120 84 116 54 Z" fill="url(#bg)" />
      <rect x="78" y="110" width="44" height="4" rx="2" fill="#C9A84C" opacity=".5" />
      <path
        d="M78 114 Q62 134 58 164 L58 466 Q58 496 80 504 L120 504 Q142 496 142 466 L142 164 Q138 134 122 114 Z"
        fill="url(#bg)"
      />
      <path
        d="M78 114 Q62 134 58 164 L58 466 Q58 496 80 504 L120 504 Q142 496 142 466 L142 164 Q138 134 122 114 Z"
        fill="url(#hl)"
      />
      <rect x="64" y="210" width="72" height="120" rx="2" fill="#0c0906" stroke="#C9A84C" strokeWidth=".6" opacity=".95" />
      <text x="100" y="228" textAnchor="middle" fontFamily="Georgia,serif" fontSize="6" fill="#C9A84C" opacity=".7">
        ✦ ✦ ✦
      </text>
      <text x="100" y="242" textAnchor="middle" fontFamily="Georgia,serif" fontSize="5" fill="#E8D49A" letterSpacing="1.5" fontWeight="bold">
        COOPERATIVA
      </text>
      <text x="100" y="258" textAnchor="middle" fontFamily="Georgia,serif" fontSize="6.5" fill="#F0C040" fontStyle="italic">
        Ntra. Sra.
      </text>
      <text x="100" y="268" textAnchor="middle" fontFamily="Georgia,serif" fontSize="6.5" fill="#F0C040" fontStyle="italic">
        de la Soledad
      </text>
      <text x="100" y="292" textAnchor="middle" fontFamily="Georgia,serif" fontSize="15" fill="#C9A84C" fontWeight="bold">
        50
      </text>
      <text x="100" y="304" textAnchor="middle" fontFamily="Georgia,serif" fontSize="4" fill="#E8D49A" letterSpacing="3" opacity=".7">
        COSECHAS
      </text>
      <text x="100" y="320" textAnchor="middle" fontFamily="Georgia,serif" fontSize="4.2" fill="#C9A84C" letterSpacing="1.5" opacity=".5">
        AÑADA 2026
      </text>
      <rect x="58" y="164" width="3" height="340" fill="rgba(255,255,255,.04)" />
    </svg>
  )
}
