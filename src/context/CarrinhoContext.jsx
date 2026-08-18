import { createContext, useContext, useEffect, useMemo, useReducer, useState, useCallback } from 'react'

/* ==========================================================================
   Carrinho — guarda os itens no localStorage pra não sumir se recarregar.
   ========================================================================== */

const CHAVE_STORAGE = 'keks:carrinho:v1'

const CarrinhoContext = createContext(null)

const chaveDoItem = (produtoId, tamanho, cor) => `${produtoId}::${tamanho ?? ''}::${cor ?? ''}`

function carregar() {
  try {
    const bruto = localStorage.getItem(CHAVE_STORAGE)
    const itens = bruto ? JSON.parse(bruto) : []
    return Array.isArray(itens) ? itens : []
  } catch {
    return []
  }
}

function reducer(itens, acao) {
  switch (acao.tipo) {
    case 'adicionar': {
      const novo = acao.item
      const chave = chaveDoItem(novo.produtoId, novo.tamanho, novo.cor)
      const existente = itens.find((i) => i.chave === chave)

      if (existente) {
        return itens.map((i) =>
          i.chave === chave
            ? {
                ...i,
                /* nunca deixa passar do estoque disponível daquele tamanho */
                quantidade: Math.min(i.quantidade + novo.quantidade, novo.estoqueDisponivel),
                estoqueDisponivel: novo.estoqueDisponivel,
              }
            : i,
        )
      }

      return [...itens, { ...novo, chave }]
    }

    case 'quantidade': {
      return itens.map((i) =>
        i.chave === acao.chave
          ? { ...i, quantidade: Math.max(1, Math.min(acao.quantidade, i.estoqueDisponivel)) }
          : i,
      )
    }

    case 'remover':
      return itens.filter((i) => i.chave !== acao.chave)

    case 'limpar':
      return []

    /* Depois de ler o estoque de novo, corta o que não existe mais */
    case 'sincronizar': {
      const produtos = acao.produtos
      return itens
        .map((item) => {
          const produto = produtos.find((p) => p.id === item.produtoId)
          if (!produto) return null
          const disponivel = Number(produto.estoque?.[item.tamanho] ?? 0)
          if (disponivel <= 0) return null
          return {
            ...item,
            preco: produto.preco,
            nome: produto.nome,
            foto: produto.fotos?.[0] ?? item.foto,
            estoqueDisponivel: disponivel,
            quantidade: Math.min(item.quantidade, disponivel),
          }
        })
        .filter(Boolean)
    }

    default:
      return itens
  }
}

export function CarrinhoProvider({ children }) {
  const [itens, despachar] = useReducer(reducer, undefined, carregar)
  const [aberto, setAberto] = useState(false)
  /* usado pra animar o ícone do carrinho quando entra peça nova */
  const [pulso, setPulso] = useState(0)

  useEffect(() => {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(itens))
  }, [itens])

  /* Trava o scroll do fundo quando o carrinho está aberto */
  useEffect(() => {
    document.body.style.overflow = aberto ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [aberto])

  const adicionar = useCallback((item) => {
    despachar({ tipo: 'adicionar', item })
    setPulso((n) => n + 1)
  }, [])

  const valor = useMemo(() => {
    const quantidadeTotal = itens.reduce((soma, i) => soma + i.quantidade, 0)
    const subtotal = itens.reduce((soma, i) => soma + i.preco * i.quantidade, 0)

    return {
      itens,
      quantidadeTotal,
      subtotal,
      aberto,
      pulso,
      abrir: () => setAberto(true),
      fechar: () => setAberto(false),
      adicionar,
      mudarQuantidade: (chave, quantidade) => despachar({ tipo: 'quantidade', chave, quantidade }),
      remover: (chave) => despachar({ tipo: 'remover', chave }),
      limpar: () => despachar({ tipo: 'limpar' }),
      sincronizar: (produtos) => despachar({ tipo: 'sincronizar', produtos }),
    }
  }, [itens, aberto, pulso, adicionar])

  return <CarrinhoContext.Provider value={valor}>{children}</CarrinhoContext.Provider>
}

export function useCarrinho() {
  const contexto = useContext(CarrinhoContext)
  if (!contexto) throw new Error('useCarrinho precisa estar dentro de <CarrinhoProvider>')
  return contexto
}
