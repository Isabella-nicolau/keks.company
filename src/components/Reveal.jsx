import { useEffect, useRef, useState } from 'react'

/* ==========================================================================
   Anima o elemento surgindo quando ele entra na tela (sutil, sem exagero).
   ========================================================================== */
export default function Reveal({ children, atraso = 0, className = '', as: Tag = 'div' }) {
  const ref = useRef(null)
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const alvo = ref.current
    if (!alvo) return

    /* navegador antigo (ou sem suporte): mostra tudo direto */
    if (typeof IntersectionObserver === 'undefined') {
      setVisivel(true)
      return
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true)
          observador.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    observador.observe(alvo)
    return () => observador.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`${className} transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(.2,.9,.2,1)] ${
        visivel ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
      style={{ transitionDelay: `${atraso}ms` }}
    >
      {children}
    </Tag>
  )
}
