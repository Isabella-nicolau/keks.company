import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Catalogo from './components/Catalogo'
import Sobre from './components/Sobre'
import Contato from './components/Contato'
import Footer from './components/Footer'
import ProdutoModal from './components/ProdutoModal'
import CarrinhoDrawer from './components/CarrinhoDrawer'
import { CarrinhoProvider, useCarrinho } from './context/CarrinhoContext'
import useProdutos from './hooks/useProdutos'
import useRota from './hooks/useRota'
import Admin from './admin/Admin'
import { temSupabase } from './lib/supabase'

function Loja() {
  const { produtos, carregando, erro, recarregar } = useProdutos()
  const [produtoAberto, setProdutoAberto] = useState(null)
  const { sincronizar } = useCarrinho()

  /* Sempre que o catálogo muda, ajusta o carrinho (preço, estoque, peça que sumiu) */
  useEffect(() => {
    if (produtos.length > 0) sincronizar(produtos)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [produtos])

  /* Se a peça aberta no modal for atualizada, reflete o estoque novo */
  useEffect(() => {
    if (!produtoAberto) return
    const atualizado = produtos.find((p) => p.id === produtoAberto.id)
    if (atualizado && atualizado !== produtoAberto) setProdutoAberto(atualizado)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [produtos])

  return (
    <>
      <Header />

      <main>
        <Hero />
        <Catalogo
          produtos={produtos}
          carregando={carregando}
          erro={erro}
          aoAbrirProduto={setProdutoAberto}
        />
        <Sobre />
        <Contato />
      </main>

      <Footer />

      <ProdutoModal produto={produtoAberto} aoFechar={() => setProdutoAberto(null)} />
      <CarrinhoDrawer aoAtualizarEstoque={recarregar} />

      {/* Avisinho só em desenvolvimento, pra você lembrar que está sem banco */}
      {!temSupabase && import.meta.env.DEV && (
        <p className="fixed bottom-2 left-2 z-90 border-2 border-fumaca-2 bg-preto/90 px-3 py-2 text-[10px] font-black tracking-wider text-branco/50">
          MODO SIMPLES — sem Supabase, a baixa de estoque está desligada
        </p>
      )}
    </>
  )
}

export default function App() {
  const rota = useRota()

  return (
    <CarrinhoProvider>{rota.startsWith('/admin') ? <Admin /> : <Loja />}</CarrinhoProvider>
  )
}
