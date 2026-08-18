import { supabase, temSupabase } from './supabase'
import { PRODUTOS } from '../data/produtos'
import { LIMITE_ESTOQUE_BAIXO } from '../config/loja'

/* ==========================================================================
   Camada de dados do catálogo.
   Com Supabase configurado: lê do banco (estoque em tempo real).
   Sem Supabase: usa a lista fixa de src/data/produtos.js.
   ========================================================================== */

/* Transforma as linhas do banco no mesmo formato do arquivo local */
function normalizar(linha) {
  const estoque = {}
  for (const item of linha.estoque ?? []) {
    estoque[item.tamanho] = item.quantidade
  }

  return {
    id: linha.id,
    nome: linha.nome,
    preco: Number(linha.preco),
    categoria: linha.categoria,
    descricao: linha.descricao ?? '',
    cores: linha.cores ?? [],
    fotos: linha.fotos?.length ? linha.fotos : ['/produtos/camiseta-preta-frente.svg'],
    estoque,
    destaque: Boolean(linha.destaque),
  }
}

export async function buscarProdutos() {
  if (!temSupabase) {
    /* clona pra ninguém alterar a lista original sem querer */
    return PRODUTOS.map((p) => ({ ...p, estoque: { ...p.estoque } }))
  }

  const { data, error } = await supabase
    .from('produtos')
    .select('id, nome, preco, categoria, descricao, cores, fotos, destaque, criado_em, estoque(tamanho, quantidade)')
    .eq('ativo', true)
    .order('criado_em', { ascending: false })

  if (error) throw error

  return (data ?? []).map(normalizar)
}

/* --------------------------------------------------------------------------
   Baixa de estoque: roda ANTES de abrir o WhatsApp.
   No banco isso é feito por uma função SQL (ver supabase/schema.sql) que
   desconta tudo de uma vez e recusa o pedido se faltar peça.
   No modo simples não existe baixa automática — retorna 'sem-backend'.
   -------------------------------------------------------------------------- */
export async function baixarEstoque(itens) {
  if (!temSupabase) return { status: 'sem-backend' }

  const payload = itens.map((item) => ({
    produto_id: item.produtoId,
    tamanho: item.tamanho,
    quantidade: item.quantidade,
  }))

  const { error } = await supabase.rpc('baixar_estoque', { p_itens: payload })

  if (error) {
    return { status: 'erro', mensagem: traduzirErro(error.message) }
  }

  return { status: 'ok' }
}

function traduzirErro(mensagem = '') {
  if (mensagem.includes('ESTOQUE_INSUFICIENTE')) {
    return 'Alguém foi mais rápido: uma das peças acabou enquanto você escolhia. Confere o carrinho.'
  }
  return 'Deu ruim ao dar baixa no estoque. Tenta de novo em instantes.'
}

/* --------------------------------------------------------------------------
   Utilitários de estoque usados na tela
   -------------------------------------------------------------------------- */
export const totalEmEstoque = (produto) =>
  Object.values(produto.estoque ?? {}).reduce((soma, qtd) => soma + Number(qtd || 0), 0)

export const estaEsgotado = (produto) => totalEmEstoque(produto) === 0

export const estoqueBaixo = (produto) => {
  const total = totalEmEstoque(produto)
  return total > 0 && total <= LIMITE_ESTOQUE_BAIXO
}

export const tamanhosDoProduto = (produto) => Object.keys(produto.estoque ?? {})
