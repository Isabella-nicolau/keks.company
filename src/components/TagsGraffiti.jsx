/* ==========================================================================
   Textura de fundo: tags de graffiti desenhadas à mão.
   Fica em opacidade baixa atrás do conteúdo. Puramente decorativo.
   ========================================================================== */
export default function TagsGraffiti({ className = '', opacidade = 0.09 }) {
  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
      style={{ opacity: opacidade }}
    >
      <g fill="none" stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round">
        {/* tag "KEKS" corrida */}
        <g strokeWidth="9" transform="translate(60 120) rotate(-6)">
          <path d="M0 90 L0 0 M0 48 L58 0 M0 48 L62 96" />
          <path d="M96 8 L150 8 M96 8 L96 92 L152 92 M96 50 L138 50" />
          <path d="M186 8 L186 92 M186 50 L240 4 M186 50 L246 96" />
          <path d="M336 14 Q286 -6 282 26 Q280 52 322 56 Q360 60 356 82 Q350 106 288 88" />
        </g>

        {/* rabisco tipo throw-up */}
        <g strokeWidth="14" opacity="0.75" transform="translate(760 60) rotate(8)">
          <path d="M0 60 Q30 -10 70 40 Q100 82 130 30 Q160 -14 196 54" />
          <path d="M8 96 Q60 130 120 92 Q170 60 200 100" />
        </g>

        {/* setas de rua */}
        <g strokeWidth="8" transform="translate(140 560)">
          <path d="M0 40 L150 40 M118 10 L152 40 L118 70" />
        </g>
        <g strokeWidth="8" transform="translate(880 620) rotate(-14)">
          <path d="M0 30 L120 30 M92 4 L122 30 L92 56" />
        </g>

        {/* "FEEL THE STREET" riscado à mão */}
        <g strokeWidth="7" opacity="0.6" transform="translate(420 700) rotate(-3)">
          <path d="M0 0 L0 60 M0 0 L38 0 M0 30 L30 30" />
          <path d="M62 0 L62 60 L98 60 M62 30 L92 30 M62 0 L98 0" />
          <path d="M122 0 L122 60 L158 60 M122 30 L152 30 M122 0 L158 0" />
          <path d="M182 0 L182 60 L218 60" />
          <path d="M262 60 L262 0 M240 0 L286 0" />
          <path d="M312 0 L312 60 M312 28 Q352 28 352 14 Q352 0 312 0 M330 28 L356 60" />
        </g>

        {/* pingos de spray */}
        <g strokeWidth="6" opacity="0.5">
          <path d="M300 200 L300 250" />
          <path d="M340 214 L340 268" />
          <path d="M1020 320 L1020 380" />
          <path d="M1060 336 L1060 400" />
        </g>

        {/* coroa de writer */}
        <g strokeWidth="9" transform="translate(1000 140) rotate(10)">
          <path d="M0 70 L14 0 L46 44 L78 0 L92 70 Z" />
        </g>
      </g>
    </svg>
  )
}
