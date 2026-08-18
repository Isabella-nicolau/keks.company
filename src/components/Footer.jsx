import Logo from './Logo'
import Fita from './Fita'
import { LOJA } from '../config/loja'

export default function Footer() {
  const ano = new Date().getFullYear()

  return (
    <footer className="border-t-2 border-fumaca-2 bg-preto">
      <Fita texto={`${LOJA.slogan} KEKS COMPANY ®`} cor="fumaca" velocidade="lento" />

      <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo tamanho="md" />
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-branco/45">
              Streetwear feito por quem vive a rua. {LOJA.base}.
            </p>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
            <nav>
              <p className="mb-3 text-[10px] font-black tracking-[0.2em] text-branco/35">LOJA</p>
              <ul className="space-y-2 text-[13px] font-bold">
                <li><a href="#colecao" className="text-branco/70 hover:text-spray">Coleção</a></li>
                <li><a href="#sobre" className="text-branco/70 hover:text-spray">Sobre a marca</a></li>
                <li><a href="#contato" className="text-branco/70 hover:text-spray">Contato</a></li>
              </ul>
            </nav>

            <div>
              <p className="mb-3 text-[10px] font-black tracking-[0.2em] text-branco/35">REDES</p>
              <ul className="space-y-2 text-[13px] font-bold">
                {LOJA.instagram && (
                  <li>
                    <a
                      href={LOJA.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-branco/70 hover:text-spray"
                    >
                      Instagram
                    </a>
                  </li>
                )}
                {LOJA.tiktok && (
                  <li>
                    <a
                      href={LOJA.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-branco/70 hover:text-spray"
                    >
                      TikTok
                    </a>
                  </li>
                )}
                {LOJA.email && (
                  <li>
                    <a href={`mailto:${LOJA.email}`} className="text-branco/70 hover:text-spray">
                      {LOJA.email}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t-2 border-fumaca-2 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="display obliqua text-[18px] text-branco/70">
            KEKS COMPANY {LOJA.registro} — {LOJA.slogan}
          </p>
          <div className="flex items-center gap-4 text-[10px] font-black tracking-[0.16em] text-branco/25">
            <span>© {ano} TODOS OS DIREITOS RESERVADOS</span>
            {/* acesso discreto ao painel da loja */}
            <a href="#/admin" className="hover:text-branco/60">
              PAINEL
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
