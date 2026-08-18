/* ==========================================================================
   ► ARQUIVO 2 DE 2 QUE VOCÊ MEXE: O CATÁLOGO
   Este arquivo só é usado no MODO SIMPLES (sem Supabase configurado).
   Se você conectar o Supabase (ver README), o site ignora esta lista e
   puxa tudo do banco em tempo real.

   COMO EDITAR:
   • preco       -> em reais, com ponto:  89.9  = R$ 89,90
   • fotos       -> arquivos dentro de /public/produtos/ (a 2ª foto aparece no hover)
   • estoque     -> quantidade por tamanho. 0 = ESGOTADO.
                    Acessório sem tamanho? Use { 'ÚNICO': 10 }.
   • cores       -> opcional. Deixe [] se a peça só tem uma cor.
   ========================================================================== */

export const PRODUTOS = [
  {
    id: 'cam-keks-preta',
    nome: 'Camiseta KEKS Preta',
    preco: 89.9,
    categoria: 'camiseta',
    descricao:
      'Malha pesada 100% algodão, corte oversized. Estampa em silk de alta densidade que não racha na primeira lavada.',
    cores: ['Preto'],
    fotos: ['/produtos/camiseta-preta-frente.svg', '/produtos/camiseta-preta-costas.svg'],
    estoque: { P: 6, M: 9, G: 4, GG: 2 },
    destaque: true,
  },
  {
    id: 'cam-feel-branca',
    nome: 'Camiseta Feel The Street',
    preco: 89.9,
    categoria: 'camiseta',
    descricao:
      'Branca suja de propósito. Gola reforçada, caimento reto, estampa nas costas em vermelho spray.',
    cores: ['Off-White'],
    fotos: ['/produtos/camiseta-branca-frente.svg', '/produtos/camiseta-branca-costas.svg'],
    estoque: { P: 3, M: 2, G: 7, GG: 5 },
  },
  {
    id: 'cam-tag-vermelha',
    nome: 'Camiseta Tag Spray',
    preco: 99.9,
    categoria: 'camiseta',
    descricao:
      'A peça mais barulhenta da coleção. Vermelho spray com tag pintada à mão digitalizada.',
    cores: ['Vermelho'],
    fotos: ['/produtos/camiseta-spray-frente.svg', '/produtos/camiseta-spray-costas.svg'],
    estoque: { P: 2, M: 1, G: 0, GG: 0 },
  },
  {
    id: 'mol-feel-preto',
    nome: 'Moletom Feel The Street',
    preco: 199.9,
    categoria: 'moletom',
    descricao:
      'Moletom flanelado por dentro, capuz duplo e cordão chapado. Aguenta madrugada fria no rolê.',
    cores: ['Preto'],
    fotos: ['/produtos/moletom-preto-frente.svg', '/produtos/moletom-preto-costas.svg'],
    estoque: { P: 4, M: 6, G: 3, GG: 1 },
    destaque: true,
  },
  {
    id: 'mol-keks-cinza',
    nome: 'Moletom KEKS Co. Cinza',
    preco: 189.9,
    categoria: 'moletom',
    descricao: 'Cinza mescla clássico com bordado no peito. O básico que nunca falha.',
    cores: ['Cinza'],
    fotos: ['/produtos/moletom-cinza-frente.svg', '/produtos/moletom-cinza-costas.svg'],
    estoque: { P: 0, M: 0, G: 0, GG: 0 },
  },
  {
    id: 'cal-baggy-preta',
    nome: 'Calça Baggy Preta',
    preco: 229.9,
    categoria: 'calca',
    descricao: 'Baggy de verdade, sarja pesada, bolsos fundos. Cai bem no skate e no rolê.',
    cores: ['Preto'],
    fotos: ['/produtos/calca-preta-frente.svg', '/produtos/calca-preta-costas.svg'],
    estoque: { P: 3, M: 5, G: 5, GG: 2 },
  },
  {
    id: 'cal-cargo-verde',
    nome: 'Calça Cargo Militar',
    preco: 249.9,
    categoria: 'calca',
    descricao: 'Seis bolsos, ajuste no tornozelo e tecido que aguenta tombo.',
    cores: ['Verde Militar'],
    fotos: ['/produtos/calca-cargo-frente.svg', '/produtos/calca-cargo-costas.svg'],
    estoque: { P: 1, M: 3, G: 2, GG: 0 },
  },
  {
    id: 'ace-bone-preto',
    nome: 'Boné KEKS Dad Hat',
    preco: 79.9,
    categoria: 'acessorio',
    descricao: 'Dad hat de aba curva, fecho metálico e logo bordado. Tamanho único, ajustável.',
    cores: ['Preto'],
    fotos: ['/produtos/bone-preto-frente.svg', '/produtos/bone-preto-costas.svg'],
    estoque: { 'ÚNICO': 12 },
    destaque: true,
  },
  {
    id: 'ace-gorro-spray',
    nome: 'Gorro Spray Vermelho',
    preco: 69.9,
    categoria: 'acessorio',
    descricao: 'O gorro do mascote, igualzinho. Tricô grosso, punho dobrado.',
    cores: ['Vermelho'],
    fotos: ['/produtos/gorro-spray-frente.svg', '/produtos/gorro-spray-costas.svg'],
    estoque: { 'ÚNICO': 2 },
  },
]
