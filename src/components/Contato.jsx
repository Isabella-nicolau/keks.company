import Reveal from './Reveal'
import Mascote from './Mascote'
import Grao from './Grao'
import { LOJA } from '../config/loja'
import { linkWhatsapp } from '../lib/whatsapp'

export default function Contato() {
  const link = linkWhatsapp('Fala, KEKS! Tô vindo pelo site 👊')

  return (
    <section id="contato" className="grao relative overflow-hidden bg-preto py-16 sm:py-24">
      <Grao />

      <div className="relative mx-auto grid max-w-[1600px] grid-cols-12 items-center gap-8 px-4 sm:px-8">
        <div className="col-span-12 md:col-span-7">
          <Reveal>
            <span className="mb-2 block text-[10px] font-black tracking-[0.24em] text-spray">
              / 03 — CONTATO
            </span>
            <h2 className="display obliqua text-[15vw] leading-[0.8] sm:text-[9vw] lg:text-[6.5vw]">
              CHAMA NO ZAP
            </h2>
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-branco/60">
              Dúvida de tamanho, peça personalizada, pedido em quantidade pro time?
              Manda mensagem que a gente responde — é gente de verdade do outro lado.
            </p>
          </Reveal>

          <Reveal atraso={100} className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="sticker bg-spray px-6 py-4 text-[14px] font-black tracking-[0.14em] transition-transform duration-200 hover:-translate-x-1 hover:-translate-y-1"
            >
              FALAR NO WHATSAPP
            </a>
            {LOJA.instagram && (
              <a
                href={LOJA.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-branco/30 px-5 py-4 text-[13px] font-black tracking-[0.14em] text-branco/70 transition-colors hover:border-branco hover:text-branco"
              >
                INSTAGRAM
              </a>
            )}
          </Reveal>
        </div>

        <div className="col-span-12 md:col-span-5">
          <Reveal atraso={120} className="relative mx-auto w-[55%] max-w-[280px] md:w-full">
            <div className="absolute inset-0 rotate-6 border-[3px] border-spray/50" aria-hidden="true" />
            <Mascote className="relative w-full" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
