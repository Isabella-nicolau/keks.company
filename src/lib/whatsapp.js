import { LOJA } from '../config/loja'
import { moeda } from './format'

/* ==========================================================================
   Monta a mensagem do pedido e devolve o link do WhatsApp já pronto.
   ========================================================================== */

export function montarMensagem(itens, { nome = '', observacao = '' } = {}) {
  const linhas = []

  linhas.push('🛒 *NOVO PEDIDO — KEKS COMPANY*')
  linhas.push('')
  linhas.push('*Produtos:*')

  for (const item of itens) {
    const variacao = [item.tamanho, item.cor].filter(Boolean).join(' / ')
    linhas.push(
      `• ${item.nome}${variacao ? ` — Tam ${variacao}` : ''} — ${item.quantidade}x — ${moeda(
        item.preco * item.quantidade,
      )}`,
    )
  }

  const total = itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0)

  linhas.push('')
  linhas.push(`*Total: ${moeda(total)}*`)
  linhas.push('')
  linhas.push(`*Cliente:* ${nome.trim() || 'não informado'}`)

  if (observacao.trim()) {
    linhas.push(`*Obs:* ${observacao.trim()}`)
  }

  return linhas.join('\n')
}

export function linkWhatsapp(mensagem) {
  /* só números no telefone, por segurança */
  const numero = String(LOJA.whatsapp).replace(/\D/g, '')
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`
}
