/* ==========================================================================
   ► ARQUIVO 1 DE 2 QUE VOCÊ MEXE PRA CONFIGURAR A LOJA
   Aqui ficam WhatsApp, redes sociais e os textos fixos do site.
   ========================================================================== */

export const LOJA = {
  /* ------------------------------------------------------------------
     WHATSAPP DA LOJA  ►►► TROQUE O NÚMERO AQUI ◄◄◄
     Formato: 55 (Brasil) + DDD + número, SÓ NÚMEROS, sem espaço,
     sem parêntese, sem traço e sem o "+".
     Exemplo: (11) 91234-5678  ->  "5511912345678"
     ------------------------------------------------------------------ */
  whatsapp: '5511999999999',

  nome: 'KEKS COMPANY',
  slogan: 'FEEL THE STREET.',
  registro: '®',

  /* Redes sociais (deixe '' pra esconder o link) */
  instagram: 'https://instagram.com/kekscompany',
  tiktok: 'https://tiktok.com/@kekscompany',
  email: 'contato@keks.company',

  /* Cidade/base da marca — aparece no rodapé e no Sobre */
  base: 'São Paulo — SP',

  /* Frete/retirada: texto curto que aparece no carrinho */
  avisoEntrega: 'Combina frete e pagamento direto no zap. Retirada na mão também rola.',
}

/* Categorias do catálogo (o filtro do site é montado a partir daqui).
   'valor' precisa bater com o campo "categoria" do produto. */
export const CATEGORIAS = [
  { valor: 'todos', rotulo: 'TUDO' },
  { valor: 'camiseta', rotulo: 'CAMISETA' },
  { valor: 'moletom', rotulo: 'MOLETOM' },
  { valor: 'calca', rotulo: 'CALÇA' },
  { valor: 'acessorio', rotulo: 'ACESSÓRIO' },
]

/* Tamanhos usados no filtro e na grade de estoque */
export const TAMANHOS = ['P', 'M', 'G', 'GG']

/* Quando o estoque de um tamanho fica igual ou abaixo disso,
   o card mostra a tag "ÚLTIMAS PEÇAS". */
export const LIMITE_ESTOQUE_BAIXO = 3
