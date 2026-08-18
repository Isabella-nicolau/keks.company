/* ==========================================================================
   Fita rolante (marquee) — aquela faixa com texto passando.
   cor: 'spray' (vermelha) | 'branca' | 'fumaca'
   ========================================================================== */
export default function Fita({
  texto = 'FEEL THE STREET.',
  cor = 'spray',
  velocidade = 'normal',
  inclinacao = 0,
  className = '',
}) {
  const estilos = {
    spray: 'bg-spray text-branco border-y-[3px] border-preto',
    branca: 'bg-branco text-preto border-y-[3px] border-preto',
    fumaca: 'bg-fumaca text-branco border-y-[3px] border-fumaca-2',
  }

  const repeticoes = Array.from({ length: 12 })

  return (
    <div
      className={`relative w-full overflow-hidden select-none ${estilos[cor]} ${className}`}
      style={{ transform: inclinacao ? `rotate(${inclinacao}deg)` : undefined }}
      aria-hidden="true"
    >
      <div
        className={`flex w-max ${
          velocidade === 'lento' ? 'animate-marquee-lento' : 'animate-marquee'
        }`}
      >
        {[0, 1].map((bloco) => (
          <div key={bloco} className="flex shrink-0">
            {repeticoes.map((_, i) => (
              <span
                key={i}
                className="display obliqua flex items-center gap-4 px-4 py-2 text-[26px] sm:text-[34px]"
              >
                {texto}
                <span className="text-[0.5em] opacity-70">✕</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
