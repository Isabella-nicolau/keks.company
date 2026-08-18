import Mascote from './Mascote'
import TagsGraffiti from './TagsGraffiti'
import Grao from './Grao'
import Fita from './Fita'
import { LOJA } from '../config/loja'

export default function Hero() {
  return (
    <section id="inicio" className="grao relative overflow-hidden bg-preto pt-24 sm:pt-28">
      <Grao />

      {/* pichação de fundo */}
      <TagsGraffiti className="pointer-events-none absolute inset-0 h-full w-full" opacidade={0.1} />

      {/* mancha vermelha fora de centro */}
      <div
        className="pointer-events-none absolute -top-32 -right-24 h-[420px] w-[420px] rounded-full bg-spray/25 blur-[90px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1600px] grid-cols-12 items-end gap-x-4 px-4 pb-6 sm:px-8">
        {/* ---------- coluna do texto ---------- */}
        <div className="col-span-12 lg:col-span-8">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="border-2 border-spray bg-spray px-2 py-1 text-[10px] font-black tracking-[0.22em]">
              DROP 01
            </span>
            <span className="text-[10px] font-black tracking-[0.22em] text-branco/50">
              {LOJA.base} — DESDE 2019
            </span>
          </div>

          {/* tipografia gigante, sangrando pra fora da tela */}
          <h1 className="display obliqua -ml-[2vw] text-[27vw] leading-[0.76] sm:text-[24vw] lg:text-[20vw]">
            <span className="block">KEKS</span>
            <span className="vazado -mt-[0.06em] block">STREET</span>
          </h1>

          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-[15px] leading-relaxed text-branco/70">
              Roupa pra quem tá na rua de verdade — não pra quem posta foto de rua.
              Peça pouca, corte largo, tinta pesada.{' '}
              <span className="font-bold text-branco">Comprou, chega no zap.</span>
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#colecao"
                className="sticker group inline-flex items-center gap-3 bg-spray px-6 py-4 text-[15px] font-black tracking-[0.14em] transition-transform duration-200 hover:-translate-x-1 hover:-translate-y-1"
              >
                VER COLEÇÃO
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#sobre"
                className="border-2 border-branco/30 px-5 py-4 text-[13px] font-black tracking-[0.14em] text-branco/70 transition-colors hover:border-branco hover:text-branco"
              >
                QUEM SOMOS
              </a>
            </div>
          </div>
        </div>

        {/* ---------- mascote ---------- */}
        <div className="relative col-span-12 mt-8 lg:col-span-4 lg:mt-0">
          {/* slogan girado, colado na lateral */}
          <span
            className="company absolute -top-2 left-0 hidden text-[11px] text-branco/45 lg:block lg:[writing-mode:vertical-rl]"
            aria-hidden="true"
          >
            {LOJA.slogan}
          </span>

          <div className="relative mx-auto w-[62%] max-w-[340px] lg:mr-0 lg:ml-auto lg:w-full">
            <div
              className="absolute inset-x-2 bottom-4 top-10 -rotate-3 border-[3px] border-branco/15"
              aria-hidden="true"
            />
            <Mascote className="relative w-full drop-shadow-[10px_10px_0_rgba(228,50,43,0.55)]" />
          </div>
        </div>
      </div>

      {/* fita rolante embaixo do hero */}
      <Fita texto={LOJA.slogan} cor="spray" className="mt-2" />
    </section>
  )
}
