import { useCallback, useEffect, useState } from 'react'
import { supabase, temSupabase } from '../lib/supabase'
import Login from './Login'
import FormProduto from './FormProduto'
import Logo from '../components/Logo'
import { moeda } from '../lib/format'

/* ==========================================================================
   Painel da loja (#/admin) — só funciona com Supabase configurado.
   Aqui você cadastra peça, sobe foto e mexe no estoque na mão.
   ========================================================================== */
export default function Admin() {
  const [sessao, setSessao] = useState(null)
  const [checando, setChecando] = useState(true)
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [editando, setEditando] = useState(null) // objeto = editar, 'novo' = criar
  const [erro, setErro] = useState('')

  /* ---------- sessão ---------- */
  useEffect(() => {
    if (!temSupabase) {
      setChecando(false)
      return
    }

    supabase.auth.getSession().then(({ data }) => {
      setSessao(data.session)
      setChecando(false)
    })

    const { data: sub } = supabase.auth.onAuthStateChange((_evento, novaSessao) =>
      setSessao(novaSessao),
    )
    return () => sub.subscription.unsubscribe()
  }, [])

  /* ---------- dados ---------- */
  const carregar = useCallback(async () => {
    setCarregando(true)
    const { data, error } = await supabase
      .from('produtos')
      .select('id, nome, preco, categoria, descricao, cores, fotos, destaque, ativo, estoque(tamanho, quantidade)')
      .order('criado_em', { ascending: false })

    if (error) {
      setErro(error.message)
    } else {
      setProdutos(
        (data ?? []).map((p) => ({
          ...p,
          estoque: Object.fromEntries((p.estoque ?? []).map((e) => [e.tamanho, e.quantidade])),
        })),
      )
      setErro('')
    }
    setCarregando(false)
  }, [])

  useEffect(() => {
    if (sessao) carregar()
  }, [sessao, carregar])

  async function excluir(produto) {
    if (!confirm(`Excluir "${produto.nome}" de vez? Não tem como voltar atrás.`)) return
    const { error } = await supabase.from('produtos').delete().eq('id', produto.id)
    if (error) setErro(error.message)
    else carregar()
  }

  /* ---------- telas ---------- */
  if (!temSupabase) {
    return (
      <div className="flex min-h-dvh items-center justify-center px-4">
        <div className="max-w-md border-2 border-branco bg-fumaca p-6">
          <Logo tamanho="sm" />
          <h1 className="display mt-5 text-[28px] leading-none">PAINEL DESLIGADO</h1>
          <p className="mt-3 text-[13px] leading-relaxed text-branco/60">
            O painel só funciona com o Supabase conectado. Enquanto isso, o catálogo
            e o estoque saem do arquivo{' '}
            <code className="bg-preto px-1 text-spray">src/data/produtos.js</code> — é lá
            que você edita preço e quantidade na mão. O passo a passo pra ligar o banco
            está no README.
          </p>
          <a
            href="#/"
            className="mt-5 inline-block border-2 border-branco px-4 py-3 text-[12px] font-black tracking-[0.16em] hover:bg-branco hover:text-preto"
          >
            ← VOLTAR PRA LOJA
          </a>
        </div>
      </div>
    )
  }

  if (checando) {
    return <div className="grid min-h-dvh place-items-center text-[12px] font-black tracking-[0.2em] text-branco/40">CARREGANDO...</div>
  }

  if (!sessao) return <Login />

  return (
    <div className="min-h-dvh bg-preto">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-fumaca-2 px-4 py-4 sm:px-8">
        <div className="flex items-center gap-4">
          <Logo tamanho="sm" comCompany={false} />
          <span className="border-2 border-fumaca-2 px-2 py-1 text-[10px] font-black tracking-[0.18em] text-branco/50">
            PAINEL
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#/"
            className="border-2 border-fumaca-2 px-4 py-3 text-[11px] font-black tracking-[0.16em] text-branco/60 hover:border-branco hover:text-branco"
          >
            VER LOJA
          </a>
          <button
            type="button"
            onClick={() => supabase.auth.signOut()}
            className="border-2 border-branco px-4 py-3 text-[11px] font-black tracking-[0.16em] hover:bg-branco hover:text-preto"
          >
            SAIR
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8">
        {editando ? (
          <FormProduto
            produto={editando === 'novo' ? null : editando}
            aoSalvar={() => {
              setEditando(null)
              carregar()
            }}
            aoCancelar={() => setEditando(null)}
          />
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="display text-[42px] leading-none">ESTOQUE</h1>
                <p className="mt-1 text-[11px] font-black tracking-[0.18em] text-branco/40">
                  {produtos.length} {produtos.length === 1 ? 'PEÇA CADASTRADA' : 'PEÇAS CADASTRADAS'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditando('novo')}
                className="bg-spray px-5 py-4 text-[13px] font-black tracking-[0.16em]"
              >
                + NOVA PEÇA
              </button>
            </div>

            {erro && (
              <p className="mb-4 border-2 border-spray bg-spray/10 px-3 py-2 text-[12px] font-bold text-spray">
                {erro}
              </p>
            )}

            {carregando ? (
              <p className="text-[12px] font-black tracking-[0.2em] text-branco/40">CARREGANDO...</p>
            ) : produtos.length === 0 ? (
              <p className="border-2 border-dashed border-fumaca-2 px-4 py-12 text-center text-[13px] text-branco/50">
                Nenhuma peça cadastrada ainda. Clica em "+ NOVA PEÇA" pra começar.
              </p>
            ) : (
              <div className="overflow-x-auto border-2 border-fumaca-2">
                <table className="w-full min-w-[720px] text-left text-[13px]">
                  <thead className="bg-fumaca text-[10px] font-black tracking-[0.16em] text-branco/50">
                    <tr>
                      <th className="p-3">PEÇA</th>
                      <th className="p-3">PREÇO</th>
                      <th className="p-3">ESTOQUE</th>
                      <th className="p-3">STATUS</th>
                      <th className="p-3" />
                    </tr>
                  </thead>
                  <tbody>
                    {produtos.map((produto) => {
                      const total = Object.values(produto.estoque).reduce(
                        (soma, q) => soma + Number(q || 0),
                        0,
                      )
                      return (
                        <tr key={produto.id} className="border-t-2 border-fumaca-2 align-middle">
                          <td className="p-3">
                            <div className="flex items-center gap-3">
                              {produto.fotos?.[0] && (
                                <img
                                  src={produto.fotos[0]}
                                  alt=""
                                  className="h-12 w-12 border-2 border-fumaca-2 object-cover"
                                />
                              )}
                              <div>
                                <p className="font-bold">{produto.nome}</p>
                                <p className="text-[10px] font-black tracking-[0.14em] text-branco/35 uppercase">
                                  {produto.categoria}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="p-3 font-bold text-spray">{moeda(produto.preco)}</td>
                          <td className="p-3">
                            <div className="flex flex-wrap gap-1">
                              {Object.entries(produto.estoque).map(([tam, qtd]) => (
                                <span
                                  key={tam}
                                  className={`border px-1.5 py-0.5 text-[11px] font-black ${
                                    Number(qtd) > 0
                                      ? 'border-fumaca-2 text-branco/70'
                                      : 'border-spray/50 text-spray/70'
                                  }`}
                                >
                                  {tam}:{qtd}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-1 text-[10px] font-black tracking-[0.14em] ${
                                !produto.ativo
                                  ? 'bg-fumaca-2 text-branco/50'
                                  : total > 0
                                    ? 'bg-branco text-preto'
                                    : 'bg-spray text-branco'
                              }`}
                            >
                              {!produto.ativo ? 'OCULTA' : total > 0 ? 'NA LOJA' : 'ESGOTADA'}
                            </span>
                          </td>
                          <td className="p-3">
                            <div className="flex justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setEditando(produto)}
                                className="border-2 border-fumaca-2 px-3 py-2 text-[11px] font-black tracking-wider hover:border-branco"
                              >
                                EDITAR
                              </button>
                              <button
                                type="button"
                                onClick={() => excluir(produto)}
                                className="border-2 border-fumaca-2 px-3 py-2 text-[11px] font-black tracking-wider text-branco/50 hover:border-spray hover:text-spray"
                              >
                                EXCLUIR
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}
