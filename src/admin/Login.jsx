import { useState } from 'react'
import { supabase } from '../lib/supabase'
import Logo from '../components/Logo'

export default function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function entrar(e) {
    e.preventDefault()
    setEnviando(true)
    setErro('')

    const { error } = await supabase.auth.signInWithPassword({ email, password: senha })

    if (error) setErro('E-mail ou senha errados.')
    setEnviando(false)
  }

  return (
    <div className="flex min-h-dvh items-center justify-center px-4">
      <form onSubmit={entrar} className="w-full max-w-sm border-2 border-branco bg-fumaca p-6">
        <Logo tamanho="sm" />
        <h1 className="display mt-5 text-[30px] leading-none">PAINEL DA LOJA</h1>
        <p className="mt-1 mb-5 text-[12px] text-branco/45">Área restrita. Entra com teu acesso.</p>

        <label className="mb-3 block">
          <span className="mb-1 block text-[10px] font-black tracking-[0.2em] text-branco/40">E-MAIL</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border-2 border-fumaca-2 bg-preto px-3 py-3 text-[14px] focus:border-branco focus:outline-none"
          />
        </label>

        <label className="mb-4 block">
          <span className="mb-1 block text-[10px] font-black tracking-[0.2em] text-branco/40">SENHA</span>
          <input
            type="password"
            required
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="w-full border-2 border-fumaca-2 bg-preto px-3 py-3 text-[14px] focus:border-branco focus:outline-none"
          />
        </label>

        {erro && (
          <p className="mb-3 border-2 border-spray bg-spray/10 px-3 py-2 text-[12px] font-bold text-spray">
            {erro}
          </p>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="w-full bg-spray px-4 py-4 text-[13px] font-black tracking-[0.16em] disabled:opacity-60"
        >
          {enviando ? 'ENTRANDO...' : 'ENTRAR'}
        </button>

        <a
          href="#/"
          className="mt-4 block text-center text-[11px] font-black tracking-[0.16em] text-branco/35 hover:text-branco"
        >
          ← VOLTAR PRA LOJA
        </a>
      </form>
    </div>
  )
}
