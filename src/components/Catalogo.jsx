import { Fragment, useMemo, useState } from 'react'
import ProdutoCard from './ProdutoCard'
import Reveal from './Reveal'
import Grao from './Grao'
import Mascote from './Mascote'
import { CATEGORIAS, TAMANHOS } from '../config/loja'

export default function Catalogo({ produtos, carregando, erro, aoAbrirProduto }) {
  const [categoria, setCategoria] = useState('todos')
  const [tamanho, setTamanho] = useState('todos')

  const filtrados = useMemo(() => {
    return produtos.filter((produto) => {
      const bateCategoria = categoria === 'todos' || produto.categoria === categoria
      const bateTamanho =
        tamanho === 'todos' || Number(produto.estoque?.[tamanho] ?? 0) > 0
      return bateCategoria && bateTamanho
    })
  }, [produtos, categoria, tamanho])

  return (
    <section id="colecao" className="grao relative border-t-2 border-fumaca-2 bg-preto py-14 sm:py-20">
      <Grao />

      <div className="relative mx-auto max-w-[1600px] px-4 sm:px-8">
        {/* ---------- cabeçalho da seção ---------- */}
        <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <span className="mb-2 block text-[10px] font-black tracking-[0.24em] text-spray">
              / 01 — CATÁLOGO
            </span>
            <h2 className="display obliqua text-[15vw] leading-[0.8] sm:text-[9vw] lg:text-[7vw]">
              A COLEÇÃO
            </h2>
          </Reveal>

          <Reveal atraso={80} className="max-w-xs text-[13px] leading-relaxed text-branco/55">
            Tudo em quantidade curta. Quando acaba, acabou — a gente não repõe drop antigo.
          </Reveal>
        </div>

        {/* ---------- filtros ---------- */}
        <div className="sticky top-[68px] z-40 -mx-4 mb-8 border-y-2 border-fumaca-2 bg-preto/95 px-4 py-3 backdrop-blur-sm sm:-mx-8 sm:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* categorias */}
            <div className="sem-barra sem-barra-webkit -mb-1 flex gap-2 overflow-x-auto pb-1">
              {CATEGORIAS.map((cat) => (
                <button
                  key={cat.valor}
                  type="button"
                  onClick={() => setCategoria(cat.valor)}
                  className={`shrink-0 border-2 px-3 py-2 text-[11px] font-black tracking-[0.16em] transition-colors ${
                    categoria === cat.valor
                      ? 'border-spray bg-spray text-branco'
                      : 'border-fumaca-2 text-branco/60 hover:border-branco hover:text-branco'
                  }`}
                >
                  {cat.rotulo}
                </button>
              ))}
            </div>

            {/* tamanhos */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black tracking-[0.18em] text-branco/35">TAM</span>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => setTamanho('todos')}
                  className={`border-2 px-2.5 py-2 text-[11px] font-black transition-colors ${
                    tamanho === 'todos'
                      ? 'border-branco bg-branco text-preto'
                      : 'border-fumaca-2 text-branco/60 hover:border-branco'
                  }`}
                >
                  TODOS
                </button>
                {TAMANHOS.map((tam) => (
                  <button
                    key={tam}
                    type="button"
                    onClick={() => setTamanho(tam)}
                    className={`min-w-9 border-2 px-2 py-2 text-[11px] font-black transition-colors ${
                      tamanho === tam
                        ? 'border-branco bg-branco text-preto'
                        : 'border-fumaca-2 text-branco/60 hover:border-branco'
                    }`}
                  >
                    {tam}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ---------- grade ---------- */}
        {carregando && (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse border-2 border-fumaca-2 bg-fumaca">
                <div className="aspect-square bg-fumaca-2/50" />
                <div className="space-y-2 border-t-2 border-fumaca-2 p-3">
                  <div className="h-4 w-2/3 bg-fumaca-2/60" />
                  <div className="h-3 w-1/3 bg-fumaca-2/40" />
                </div>
              </div>
            ))}
          </div>
        )}

        {erro && !carregando && (
          <div className="sticker flex flex-col items-start gap-2 bg-fumaca p-6">
            <p className="display text-[28px]">DEU RUIM NA CONEXÃO</p>
            <p className="text-[13px] text-branco/60">
              Não rolou carregar as peças agora. Recarrega a página ou chama no zap que a gente resolve.
            </p>
          </div>
        )}

        {!carregando && !erro && filtrados.length === 0 && (
          <div className="flex flex-col items-center gap-4 border-2 border-dashed border-fumaca-2 px-6 py-16 text-center">
            <Mascote className="w-28 opacity-70" comAdesivo={false} />
            <p className="display text-[30px]">NADA POR AQUI, MANO</p>
            <p className="max-w-sm text-[13px] text-branco/55">
              Esse filtro não tem peça nenhuma no estoque. Tira o filtro e olha o resto.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategoria('todos')
                setTamanho('todos')
              }}
              className="border-2 border-branco px-4 py-3 text-[12px] font-black tracking-[0.16em] transition-colors hover:bg-branco hover:text-preto"
            >
              LIMPAR FILTROS
            </button>
          </div>
        )}

        {!carregando && !erro && filtrados.length > 0 && (
          <div className="grid grid-cols-2 gap-3 [grid-auto-flow:dense] sm:gap-4 lg:grid-cols-4">
            {filtrados.map((produto, i) => (
              <Fragment key={produto.id}>
                <Reveal
                  atraso={(i % 4) * 60}
                  className={produto.destaque ? 'sm:col-span-2' : ''}
                >
                  <ProdutoCard
                    produto={produto}
                    indice={i}
                    largo={produto.destaque}
                    aoAbrir={aoAbrirProduto}
                  />
                </Reveal>

                {/* tijolo de recado no meio da grade, pra quebrar a simetria */}
                {i === 3 && filtrados.length > 5 && (
                  <Reveal atraso={80}>
                    <div className="relative flex h-full min-h-[180px] flex-col justify-between overflow-hidden border-2 border-spray bg-spray p-4">
                      <span className="text-[10px] font-black tracking-[0.22em]">DROP 01</span>
                      <p className="display obliqua relative z-10 text-[7.5vw] leading-[0.85] break-words sm:text-[30px]">
                        PEÇA
                        <br />
                        POUCA,
                        <br />
                        TINTA
                        <br />
                        PESADA.
                      </p>
                      <Mascote
                        className="pointer-events-none absolute -right-8 -bottom-6 w-28 opacity-90 sm:w-32"
                        comAdesivo={false}
                      />
                    </div>
                  </Reveal>
                )}
              </Fragment>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
