/* ==========================================================================
   Logotipo KEKS ® COMPANY — feito em texto (não é imagem), então fica
   nítido em qualquer tamanho de tela.
   tamanho: 'sm' (header) | 'md' | 'xl' (hero)
   ========================================================================== */
export default function Logo({ tamanho = 'sm', className = '', comCompany = true }) {
  const escalas = {
    sm: 'text-[28px] sm:text-[34px]',
    md: 'text-[64px] sm:text-[92px]',
    xl: 'text-[19vw] sm:text-[17vw] lg:text-[15vw]',
  }

  const companySizes = {
    sm: 'text-[6px] sm:text-[7px]',
    md: 'text-[11px]',
    xl: 'text-[2.2vw] sm:text-[1.7vw] lg:text-[1.5vw]',
  }

  return (
    <span className={`inline-flex flex-col ${className}`} aria-label="KEKS COMPANY">
      <span className={`display obliqua leading-[0.8] ${escalas[tamanho]}`} aria-hidden="true">
        KEKS
        <sup className="ml-[0.06em] align-super text-[0.28em] tracking-normal">®</sup>
      </span>
      {comCompany && (
        <span
          className={`company mt-[0.35em] leading-none opacity-90 ${companySizes[tamanho]}`}
          aria-hidden="true"
        >
          Company
        </span>
      )}
    </span>
  )
}
