import Reveal from './Reveal'
import Grao from './Grao'
import TagsGraffiti from './TagsGraffiti'
import Fita from './Fita'
import { LOJA } from '../config/loja'

const NUMEROS = [
  { valor: '2019', rotulo: 'PRIMEIRA CAMISETA' },
  { valor: '+3K', rotulo: 'PEÇAS NA RUA' },
  { valor: '100%', rotulo: 'FEITO NO BRASIL' },
]

export default function Sobre() {
  return (
    <section id="sobre" className="grao relative overflow-hidden border-t-2 border-fumaca-2 bg-fumaca">
      <Grao />
      <TagsGraffiti
        className="pointer-events-none absolute inset-0 h-full w-full"
        opacidade={0.07}
      />

      <div className="relative mx-auto max-w-[1600px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-10">
          {/* título */}
          <div className="col-span-12 lg:col-span-5">
            <Reveal>
              <span className="mb-2 block text-[10px] font-black tracking-[0.24em] text-spray">
                / 02 — A MARCA
              </span>
              <h2 className="display obliqua text-[17vw] leading-[0.78] sm:text-[11vw] lg:text-[7.5vw]">
                DA RUA
                <span className="vazado block">PRA RUA</span>
              </h2>
            </Reveal>

            <Reveal atraso={120} className="mt-8 hidden lg:block">
              <div className="grid grid-cols-3 border-2 border-fumaca-2">
                {NUMEROS.map((n) => (
                  <div key={n.rotulo} className="border-r-2 border-fumaca-2 p-4 last:border-r-0">
                    <p className="display text-[28px] leading-none text-spray">{n.valor}</p>
                    <p className="mt-2 text-[9px] leading-tight font-black tracking-[0.14em] text-branco/40">
                      {n.rotulo}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* texto */}
          <div className="col-span-12 flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
            <Reveal atraso={60}>
              <p className="display text-[26px] leading-[1.05] sm:text-[34px]">
                COMEÇOU COMO <span className="text-spray">KEKS STREETWEAR</span>, EM UMA GARAGEM,
                COM UMA PRENSA EMPRESTADA.
              </p>
            </Reveal>

            <Reveal atraso={120} className="space-y-4 text-[14px] leading-relaxed text-branco/65">
              <p>
                Era 2019 e a ideia era simples: fazer camiseta pros amigos do pico, com a
                tag que a gente já pintava no muro. Vendia na mão, na pista, no bairro.
                Sem loja, sem catálogo, sem enrolação.
              </p>
              <p>
                O nome cresceu junto com a rua. A tag virou logo, o logo virou marca
                registrada, e a{' '}
                <span className="font-bold text-branco">
                  Keks Streetwear virou KEKS COMPANY {LOJA.registro}
                </span>
                . Mudou o nome, mudou a estrutura — mas o corte, a tinta e a atitude
                continuam os mesmos.
              </p>
              <p>
                A gente não faz coleção pra encher prateleira. Faz drop curto, produzido
                aqui, com tecido que aguenta o rolê. Quem veste sabe. Quem não sabe,{' '}
                <span className="font-bold text-branco">sente na rua.</span>
              </p>
            </Reveal>

            <Reveal atraso={180}>
              <div className="sticker-spray inline-block bg-preto px-5 py-4">
                <p className="display obliqua text-[26px] leading-none">{LOJA.slogan}</p>
                <p className="company mt-2 text-[8px] text-branco/50">Keks Company {LOJA.registro}</p>
              </div>
            </Reveal>

            {/* números no mobile */}
            <Reveal atraso={200} className="lg:hidden">
              <div className="grid grid-cols-3 border-2 border-fumaca-2">
                {NUMEROS.map((n) => (
                  <div key={n.rotulo} className="border-r-2 border-fumaca-2 p-3 last:border-r-0">
                    <p className="display text-[22px] leading-none text-spray">{n.valor}</p>
                    <p className="mt-2 text-[8px] leading-tight font-black tracking-[0.12em] text-branco/40">
                      {n.rotulo}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <Fita texto="KEKS COMPANY ®" cor="branca" velocidade="lento" />
    </section>
  )
}
