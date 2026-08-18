import { useEffect, useState } from 'react'
import Logo from './Logo'
import { useCarrinho } from '../context/CarrinhoContext'

const LINKS = [
  { href: '#inicio', rotulo: 'INÍCIO' },
  { href: '#colecao', rotulo: 'COLEÇÃO' },
  { href: '#sobre', rotulo: 'SOBRE' },
  { href: '#contato', rotulo: 'CONTATO' },
]

export default function Header() {
  const { quantidadeTotal, abrir, pulso } = useCarrinho()
  const [menuAberto, setMenuAberto] = useState(false)
  const [rolou, setRolou] = useState(false)
  const [balanca, setBalanca] = useState(false)

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  /* mini animação quando cai peça no carrinho */
  useEffect(() => {
    if (pulso === 0) return
    setBalanca(true)
    const t = setTimeout(() => setBalanca(false), 380)
    return () => clearTimeout(t)
  }, [pulso])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-100 transition-colors duration-300 ${
        rolou || menuAberto ? 'bg-preto/95 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-3 sm:px-8 ${
          rolou ? 'border-b-2 border-fumaca-2' : 'border-b-2 border-transparent'
        }`}
      >
        <a href="#inicio" className="shrink-0" onClick={() => setMenuAberto(false)}>
          <Logo tamanho="sm" />
        </a>

        {/* menu desktop */}
        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative px-3 py-2 text-[13px] font-black tracking-[0.14em] text-branco/80 transition-colors hover:text-branco"
            >
              {link.rotulo}
              <span className="absolute bottom-1 left-3 h-[3px] w-0 bg-spray transition-all duration-300 group-hover:w-[calc(100%-24px)]" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* carrinho */}
          <button
            type="button"
            onClick={abrir}
            className={`relative flex items-center gap-2 border-2 border-branco px-3 py-2 text-[12px] font-black tracking-[0.14em] transition-colors hover:bg-branco hover:text-preto ${
              balanca ? 'animate-tremida' : ''
            }`}
            aria-label={`Abrir carrinho, ${quantidadeTotal} ${quantidadeTotal === 1 ? 'item' : 'itens'}`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M3 4h2.2l2.2 11h10.4l2.2-8H6.4" strokeLinecap="square" />
              <circle cx="9.5" cy="19.5" r="1.6" fill="currentColor" stroke="none" />
              <circle cx="17.5" cy="19.5" r="1.6" fill="currentColor" stroke="none" />
            </svg>
            <span className="hidden sm:inline">CARRINHO</span>
            <span
              className={`grid h-5 min-w-5 place-items-center px-1 text-[11px] leading-none font-black transition-colors ${
                quantidadeTotal > 0 ? 'bg-spray text-branco' : 'bg-fumaca-2 text-branco/60'
              }`}
            >
              {quantidadeTotal}
            </span>
          </button>

          {/* hambúrguer (mobile) */}
          <button
            type="button"
            onClick={() => setMenuAberto((v) => !v)}
            className="flex h-[42px] w-[42px] flex-col items-center justify-center gap-[5px] border-2 border-branco md:hidden"
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuAberto}
          >
            <span
              className={`block h-[3px] w-5 bg-branco transition-transform duration-200 ${
                menuAberto ? 'translate-y-[8px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[3px] w-5 bg-branco transition-opacity duration-200 ${
                menuAberto ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-[3px] w-5 bg-branco transition-transform duration-200 ${
                menuAberto ? '-translate-y-[8px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* menu mobile */}
      <div
        className={`overflow-hidden border-b-2 border-fumaca-2 bg-preto transition-[max-height] duration-300 md:hidden ${
          menuAberto ? 'max-h-80' : 'max-h-0 border-b-0'
        }`}
        inert={!menuAberto}
      >
        <nav className="flex flex-col px-4 pb-4">
          {LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuAberto(false)}
              className="display obliqua border-b border-fumaca-2 py-4 text-[34px] text-branco/90 active:text-spray"
            >
              <span className="mr-3 font-corpo text-[12px] tracking-normal text-spray not-italic">
                0{i + 1}
              </span>
              {link.rotulo}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
