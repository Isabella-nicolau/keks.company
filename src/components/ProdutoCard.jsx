import { moeda } from '../lib/format'
import { estaEsgotado, estoqueBaixo, totalEmEstoque } from '../lib/catalogo'
import { CATEGORIAS } from '../config/loja'

export default function ProdutoCard({ produto, indice, largo = false, aoAbrir }) {
  const esgotado = estaEsgotado(produto)
  const acabando = estoqueBaixo(produto)
  const capa = produto.fotos?.[0]
  const rotuloCategoria =
    CATEGORIAS.find((c) => c.valor === produto.categoria)?.rotulo ?? produto.categoria
  const verso = produto.fotos?.[1] ?? capa

  return (
    <article className="group relative flex h-full border-2 border-fumaca-2 bg-fumaca transition-colors duration-200 hover:border-branco">
      <button
        type="button"
        onClick={() => aoAbrir(produto)}
        className="flex w-full cursor-pointer flex-col text-left"
        aria-label={`Ver ${produto.nome}`}
      >
        {/* ---------- foto ---------- */}
        <div
          className={`relative w-full grow basis-auto overflow-hidden bg-[#1f1f1f] ${
            largo ? 'aspect-square sm:aspect-[16/11]' : 'aspect-square'
          }`}
        >
          <img
            src={capa}
            alt={produto.nome}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.06] group-hover:opacity-0 ${
              esgotado ? 'grayscale' : ''
            }`}
          />
          <img
            src={verso}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full scale-[1.06] object-cover opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 ${
              esgotado ? 'grayscale' : ''
            }`}
          />

          {/* número da peça, tipo catálogo de zine */}
          <span className="absolute top-2 right-3 font-display text-[13px] tracking-widest text-branco/35">
            {String(indice + 1).padStart(2, '0')}
          </span>

          {/* tags de estoque */}
          <div className="absolute top-2 left-2 flex flex-col items-start gap-1">
            {esgotado && (
              <span className="border-2 border-branco bg-preto px-2 py-1 text-[10px] font-black tracking-[0.18em]">
                ESGOTADO
              </span>
            )}
            {!esgotado && acabando && (
              <span className="bg-spray px-2 py-1 text-[10px] font-black tracking-[0.18em]">
                ÚLTIMAS PEÇAS
              </span>
            )}
            {!esgotado && produto.destaque && !acabando && (
              <span className="border-2 border-branco bg-preto px-2 py-1 text-[10px] font-black tracking-[0.18em]">
                DESTAQUE
              </span>
            )}
          </div>

          {/* faixa que sobe no hover */}
          <div
            className={`absolute inset-x-0 bottom-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0 ${
              esgotado ? 'bg-fumaca-2' : 'bg-spray'
            }`}
          >
            <span className="block px-3 py-3 text-center text-[12px] font-black tracking-[0.2em]">
              {esgotado ? 'ME AVISA QUANDO VOLTAR' : 'ESCOLHER TAMANHO +'}
            </span>
          </div>
        </div>

        {/* ---------- informações ---------- */}
        <div className="flex shrink-0 flex-col gap-1 border-t-2 border-fumaca-2 px-3 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
          <div className="min-w-0 order-2 sm:order-1">
            <h3 className="display text-[16px] leading-[1.05] sm:truncate sm:text-[19px]">
              {produto.nome}
            </h3>
            <p className="mt-1 text-[9px] font-black tracking-[0.16em] text-branco/40 uppercase sm:text-[10px] sm:tracking-[0.18em]">
              {rotuloCategoria}
              {!esgotado && ` · ${totalEmEstoque(produto)} EM ESTOQUE`}
            </p>
          </div>
          <span
            className={`display order-1 shrink-0 text-[17px] sm:order-2 sm:text-[19px] ${
              esgotado ? 'text-branco/30 line-through' : 'text-spray'
            }`}
          >
            {moeda(produto.preco)}
          </span>
        </div>
      </button>
    </article>
  )
}
