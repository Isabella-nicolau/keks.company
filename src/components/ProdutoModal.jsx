import { useEffect, useMemo, useState } from 'react'
import { moeda } from '../lib/format'
import { estaEsgotado, tamanhosDoProduto } from '../lib/catalogo'
import { LIMITE_ESTOQUE_BAIXO } from '../config/loja'
import { useCarrinho } from '../context/CarrinhoContext'

export default function ProdutoModal({ produto, aoFechar }) {
  const { adicionar, abrir, itens } = useCarrinho()

  const tamanhos = useMemo(() => (produto ? tamanhosDoProduto(produto) : []), [produto])
  const [tamanho, setTamanho] = useState(null)
  const [cor, setCor] = useState(null)
  const [quantidade, setQuantidade] = useState(1)
  const [fotoAtiva, setFotoAtiva] = useState(0)
  const [aviso, setAviso] = useState('')

  /* reseta a seleção sempre que abre outra peça */
  useEffect(() => {
    if (!produto) return
    const primeiroDisponivel = tamanhosDoProduto(produto).find(
      (t) => Number(produto.estoque[t]) > 0,
    )
    setTamanho(primeiroDisponivel ?? null)
    /* só guarda a cor quando existe escolha de verdade (mais de uma) */
    setCor(produto.cores?.length > 1 ? produto.cores[0] : null)
    setQuantidade(1)
    setFotoAtiva(0)
    setAviso('')
  }, [produto])

  /* fecha no ESC e trava o scroll do fundo */
  useEffect(() => {
    if (!produto) return
    const aoTeclar = (e) => e.key === 'Escape' && aoFechar()
    document.addEventListener('keydown', aoTeclar)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', aoTeclar)
      document.body.style.overflow = ''
    }
  }, [produto, aoFechar])

  if (!produto) return null

  const esgotado = estaEsgotado(produto)
  const disponivel = Number(produto.estoque?.[tamanho] ?? 0)

  /* o que já está no carrinho desse mesmo tamanho conta pro limite */
  const jaNoCarrinho =
    itens.find((i) => i.produtoId === produto.id && i.tamanho === tamanho && i.cor === cor)
      ?.quantidade ?? 0
  const maximo = Math.max(0, disponivel - jaNoCarrinho)

  function adicionarAoCarrinho() {
    if (!tamanho || disponivel <= 0) return
    if (maximo <= 0) {
      setAviso('Você já colocou tudo que tem em estoque desse tamanho no carrinho.')
      return
    }

    adicionar({
      produtoId: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      foto: produto.fotos?.[0],
      tamanho,
      cor,
      quantidade: Math.min(quantidade, maximo),
      estoqueDisponivel: disponivel,
    })

    aoFechar()
    abrir()
  }

  return (
    <div
      className="fixed inset-0 z-110 flex items-end justify-center overflow-y-auto bg-preto/85 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={produto.nome}
      onClick={(e) => e.target === e.currentTarget && aoFechar()}
    >
      <div className="relative w-full max-w-5xl border-t-2 border-branco bg-fumaca sm:border-2">
        {/* fechar */}
        <button
          type="button"
          onClick={aoFechar}
          className="absolute top-3 right-3 z-10 grid h-11 w-11 place-items-center border-2 border-branco bg-preto text-[18px] font-black transition-colors hover:bg-spray"
          aria-label="Fechar"
        >
          ✕
        </button>

        <div className="grid gap-0 md:grid-cols-2">
          {/* ---------------- galeria ---------------- */}
          <div className="border-b-2 border-fumaca-2 md:border-r-2 md:border-b-0">
            <div className="relative aspect-square bg-[#1f1f1f]">
              <img
                src={produto.fotos?.[fotoAtiva]}
                alt={produto.nome}
                className={`h-full w-full object-cover ${esgotado ? 'grayscale' : ''}`}
              />
              {esgotado && (
                <span className="display absolute top-1/2 left-1/2 w-[120%] -translate-x-1/2 -translate-y-1/2 -rotate-12 border-y-4 border-branco bg-preto/80 py-2 text-center text-[13vw] sm:text-[52px]">
                  ESGOTADO
                </span>
              )}
            </div>

            {produto.fotos?.length > 1 && (
              <div className="flex gap-2 p-2">
                {produto.fotos.map((foto, i) => (
                  <button
                    key={foto}
                    type="button"
                    onClick={() => setFotoAtiva(i)}
                    className={`h-16 w-16 shrink-0 overflow-hidden border-2 transition-colors ${
                      i === fotoAtiva ? 'border-spray' : 'border-fumaca-2 hover:border-branco'
                    }`}
                    aria-label={`Foto ${i + 1}`}
                  >
                    <img src={foto} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ---------------- informações ---------------- */}
          <div className="flex flex-col gap-5 p-5 sm:p-7">
            <div>
              <span className="text-[10px] font-black tracking-[0.22em] text-spray uppercase">
                {produto.categoria}
              </span>
              <h2 className="display mt-1 text-[34px] leading-[0.9] sm:text-[42px]">{produto.nome}</h2>
              <p className="display mt-2 text-[30px] text-spray">{moeda(produto.preco)}</p>
            </div>

            {produto.descricao && (
              <p className="border-l-2 border-fumaca-2 pl-3 text-[13px] leading-relaxed text-branco/60">
                {produto.descricao}
              </p>
            )}

            {/* cores */}
            {produto.cores?.length > 1 && (
              <div>
                <p className="mb-2 text-[10px] font-black tracking-[0.2em] text-branco/40">COR</p>
                <div className="flex flex-wrap gap-2">
                  {produto.cores.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCor(c)}
                      className={`border-2 px-3 py-2 text-[12px] font-black tracking-wider transition-colors ${
                        cor === c
                          ? 'border-branco bg-branco text-preto'
                          : 'border-fumaca-2 text-branco/60 hover:border-branco'
                      }`}
                    >
                      {c.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* tamanhos */}
            <div>
              <p className="mb-2 text-[10px] font-black tracking-[0.2em] text-branco/40">TAMANHO</p>
              <div className="flex flex-wrap gap-2">
                {tamanhos.map((tam) => {
                  const qtd = Number(produto.estoque[tam] ?? 0)
                  const semEstoque = qtd <= 0
                  return (
                    <button
                      key={tam}
                      type="button"
                      disabled={semEstoque}
                      onClick={() => {
                        setTamanho(tam)
                        setQuantidade(1)
                        setAviso('')
                      }}
                      className={`relative min-w-14 border-2 px-3 py-3 text-[13px] font-black tracking-wider transition-colors ${
                        semEstoque
                          ? 'cursor-not-allowed border-fumaca-2 text-branco/20'
                          : tamanho === tam
                            ? 'border-spray bg-spray text-branco'
                            : 'border-fumaca-2 text-branco/70 hover:border-branco hover:text-branco'
                      }`}
                    >
                      {tam}
                      {semEstoque && (
                        <span className="absolute inset-0 grid place-items-center">
                          <span className="h-[2px] w-full rotate-[-24deg] bg-branco/25" />
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>

              {/* estoque daquele tamanho */}
              {tamanho && (
                <p className="mt-2 text-[11px] font-bold tracking-wider">
                  {disponivel <= 0 ? (
                    <span className="text-branco/40">Esse tamanho zerou.</span>
                  ) : disponivel <= LIMITE_ESTOQUE_BAIXO ? (
                    <span className="text-spray">
                      Só {disponivel} {disponivel === 1 ? 'peça' : 'peças'} no {tamanho}. Corre.
                    </span>
                  ) : (
                    <span className="text-branco/45">{disponivel} peças disponíveis no {tamanho}.</span>
                  )}
                </p>
              )}
            </div>

            {/* quantidade */}
            {!esgotado && disponivel > 0 && (
              <div>
                <p className="mb-2 text-[10px] font-black tracking-[0.2em] text-branco/40">QUANTIDADE</p>
                <div className="inline-flex items-stretch border-2 border-fumaca-2">
                  <button
                    type="button"
                    onClick={() => setQuantidade((q) => Math.max(1, q - 1))}
                    className="w-12 text-[20px] font-black transition-colors hover:bg-fumaca-2"
                    aria-label="Diminuir"
                  >
                    −
                  </button>
                  <span className="grid w-14 place-items-center border-x-2 border-fumaca-2 text-[15px] font-black">
                    {quantidade}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantidade((q) => Math.min(Math.max(maximo, 1), q + 1))}
                    className="w-12 text-[20px] font-black transition-colors hover:bg-fumaca-2"
                    aria-label="Aumentar"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {aviso && (
              <p className="border-2 border-spray bg-spray/10 px-3 py-2 text-[12px] font-bold text-spray">
                {aviso}
              </p>
            )}

            {/* botão principal */}
            <button
              type="button"
              disabled={esgotado || disponivel <= 0}
              onClick={adicionarAoCarrinho}
              className={`sticker w-full px-6 py-5 text-[15px] font-black tracking-[0.16em] transition-transform duration-200 ${
                esgotado || disponivel <= 0
                  ? 'cursor-not-allowed border-fumaca-2 bg-fumaca-2 text-branco/40 shadow-none'
                  : 'bg-spray hover:-translate-x-1 hover:-translate-y-1'
              }`}
            >
              {esgotado || disponivel <= 0 ? 'PEÇA ESGOTADA' : 'ADICIONAR AO CARRINHO'}
            </button>

            <p className="text-[11px] leading-relaxed text-branco/35">
              O pedido é fechado no WhatsApp da loja. Frete e pagamento a gente combina lá.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
