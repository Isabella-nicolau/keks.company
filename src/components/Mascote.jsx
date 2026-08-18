/* ==========================================================================
   Mascote da KEKS — o moleque de gorro azul fazendo sinal de rock.
   Desenhado em SVG (leve e nítido em qualquer tela).
   ========================================================================== */
export default function Mascote({ className = '', comAdesivo = true }) {
  return (
    <svg
      viewBox="0 0 320 380"
      className={className}
      role="img"
      aria-label="Mascote da KEKS fazendo sinal de rock"
    >
      <defs>
        {/* contorno branco grosso, tipo adesivo */}
        <filter id="mascote-adesivo" x="-25%" y="-25%" width="150%" height="150%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="7" result="grosso" />
          <feFlood floodColor="#ffffff" result="branco" />
          <feComposite in="branco" in2="grosso" operator="in" result="borda" />
          <feMerge>
            <feMergeNode in="borda" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g
        filter={comAdesivo ? 'url(#mascote-adesivo)' : undefined}
        stroke="#0d0d0d"
        strokeWidth="8"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* ----- corpo: camiseta vermelha + manga amarela ----- */}
        <path d="M96 268 L128 246 Q160 262 192 246 L226 268 L240 372 L80 372 Z" fill="#d8342c" />
        <path d="M96 268 L64 300 L52 356 L96 366 L104 300 Z" fill="#f2c530" />
        <path d="M226 268 L258 300 L268 352 L232 362 L222 300 Z" fill="#f2c530" />

        {/* ----- pescoço ----- */}
        <path d="M130 240 L190 240 L190 268 Q160 282 130 268 Z" fill="#e8b07e" />

        {/* ----- cabeça ----- */}
        <path
          d="M74 148 Q74 62 160 62 Q246 62 246 148 Q246 222 202 254 Q160 274 118 254 Q74 222 74 148 Z"
          fill="#f2c08a"
        />

        {/* ----- boca escancarada ----- */}
        <path d="M112 196 Q160 186 208 196 Q206 254 160 260 Q114 254 112 196 Z" fill="#1c1c1c" />
        <path d="M120 200 Q160 191 200 200 L195 218 L125 218 Z" fill="#ffffff" strokeWidth="4" />
        <path d="M132 232 Q160 218 190 232 Q182 256 160 256 Q138 256 132 232 Z" fill="#d8342c" strokeWidth="4" />

        {/* ----- gorro azul puxado até os olhos ----- */}
        <path d="M68 138 Q62 40 160 40 Q258 40 252 138 Q160 160 68 138 Z" fill="#3f92e0" />
        <path d="M62 130 Q160 154 258 130 L262 168 Q160 192 58 168 Z" fill="#2f7cc7" />
        <g stroke="#1d4f80" strokeWidth="5" fill="none" opacity="0.85">
          <path d="M100 50 L94 142" />
          <path d="M130 43 L127 150" />
          <path d="M160 40 L160 154" />
          <path d="M190 43 L193 150" />
          <path d="M220 50 L226 142" />
        </g>

        {/* ----- mão fazendo o sinal de rock ----- */}
        <g fill="#f2c08a" transform="translate(28 10)">
          <path d="M232 208 Q248 200 254 216 L256 262 Q252 300 214 304 Q184 306 176 282 L172 254 Q176 240 190 244 L200 250 L200 232 Q206 218 218 224 Z" />
          <path d="M234 206 L230 152 Q234 138 246 140 Q256 142 256 156 L258 206" />
          <path d="M188 246 L178 200 Q176 186 188 184 Q200 182 202 196 L208 240" />
        </g>
      </g>
    </svg>
  )
}
