import { useCallback, useEffect, useState } from 'react'
import { buscarProdutos } from '../lib/catalogo'

/* Carrega o catálogo (Supabase ou arquivo local) e expõe um "recarregar". */
export default function useProdutos() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)

  const recarregar = useCallback(async () => {
    try {
      setErro(null)
      const lista = await buscarProdutos()
      setProdutos(lista)
      return lista
    } catch (e) {
      console.error('[KEKS] falha ao carregar produtos:', e)
      setErro(e)
      return []
    } finally {
      setCarregando(false)
    }
  }, [])

  useEffect(() => {
    recarregar()
  }, [recarregar])

  return { produtos, carregando, erro, recarregar }
}
