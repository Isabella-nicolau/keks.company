/* Formatação de valores em real brasileiro. */
const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export const moeda = (valor) => brl.format(Number(valor) || 0)

/* "R$ 89,90" sem o símbolo, pra usar em tipografia grande */
export const numero = (valor) =>
  (Number(valor) || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
