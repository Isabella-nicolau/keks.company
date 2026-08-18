import { useEffect, useState } from 'react'

/* ==========================================================================
   Rota simples por hash (#/admin). Usar hash evita ter que configurar
   redirecionamento no servidor de hospedagem.
   ========================================================================== */
export default function useRota() {
  const ler = () => window.location.hash.replace(/^#/, '') || '/'
  const [rota, setRota] = useState(ler)

  useEffect(() => {
    const aoMudar = () => setRota(ler())
    window.addEventListener('hashchange', aoMudar)
    return () => window.removeEventListener('hashchange', aoMudar)
  }, [])

  return rota
}
