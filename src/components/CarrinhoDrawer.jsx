import { useState } from 'react'
import Mascote from './Mascote'
import { moeda } from '../lib/format'
import { useCarrinho } from '../context/CarrinhoContext'
import { baixarEstoque } from '../lib/catalogo'
import { linkWhatsapp, montarMensagem } from '../lib/whatsapp'
import { LOJA } from '../config/loja'

export default function CarrinhoDrawer({ aoAtualizarEstoque }) {
  const { itens, aberto, fechar, subtotal, quantidadeTotal, mudarQuantidade, remover, limpar } =
    useCarrinho()

  const [nome, setNome] = useState('')
  const [observacao, setObservacao] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState('')
  const [enviado, setEnviado] = useState(false)

  async function finalizar() {
    if (itens.length === 0) return

    if (nome.trim().length < 2) {
      setErro('Escreve teu nome aí em cima pra loja saber quem tá pedindo.')
      return
    }

    setErro('')
    setEnviando(true)

    /* Abre a aba ANTES do await: navegador bloqueia pop-up aberto depois. */
    const janela = window.open('', '_blank')

    try {
      /* dá baixa no estoque (só funciona com Supabase configurado) */
      const resultado = await baixarEstoque(itens)

      if (resultado.status === 'erro') {
        janela?.close()
        setErro(resultado.mensagem)
        await aoAtualizarEstoque?.()
        return
      }

      const mensagem = montarMensagem(itens, { nome, observacao })
      const link = linkWhatsapp(mensagem)

      if (janela) {
        janela.location.href = link
      } else {
        window.location.href = link
      }

      setEnviado(true)
      limpar()
      setObservacao('')
      await aoAtualizarEstoque?.()
    } catch {
      janela?.close()
      setErro('Não rolou fechar o pedido agora. Tenta de novo.')
    } finally {
      setEnviando(false)
    }
  }

  function fecharTudo() {
    setEnviado(false)
    setErro('')
    fechar()
  }

  return (
    <>
      {/* fundo escuro */}
      <div
        className={`fixed inset-0 z-110 bg-preto/80 backdrop-blur-sm transition-opacity duration-300 ${
          aberto ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={fecharTudo}
        aria-hidden="true"
      />

      {/* gaveta */}
      <aside
        className={`fixed top-0 right-0 z-120 flex h-dvh w-full max-w-md flex-col border-l-2 border-branco bg-preto transition-transform duration-300 ease-[cubic-bezier(.2,.9,.2,1)] ${
          aberto ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Carrinho"
        aria-hidden={!aberto}
        /* inert = enquanto fechado, ninguém alcança os botões pelo teclado */
        inert={!aberto}
      >
        {/* topo */}
        <header className="flex items-center justify-between border-b-2 border-fumaca-2 px-4 py-4">
          <div>
            <h2 className="display text-[30px] leading-none">SEU ROLÊ</h2>
            <p className="mt-1 text-[10px] font-black tracking-[0.2em] text-branco/40">
              {quantidadeTotal} {quantidadeTotal === 1 ? 'PEÇA' : 'PEÇAS'}
            </p>
          </div>
          <button
            type="button"
            onClick={fecharTudo}
            className="grid h-11 w-11 place-items-center border-2 border-branco text-[18px] font-black transition-colors hover:bg-spray"
            aria-label="Fechar carrinho"
          >
            ✕
          </button>
        </header>

        {/* ---------------- conteúdo ---------------- */}
        {enviado ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <Mascote className="w-36" />
            <p className="display text-[34px] leading-none">TÁ NA MÃO!</p>
            <p className="text-[13px] leading-relaxed text-branco/60">
              Abrimos o WhatsApp com teu pedido montadinho. Só apertar enviar que a gente
              responde na hora.
            </p>
            <button
              type="button"
              onClick={fecharTudo}
              className="border-2 border-branco px-5 py-3 text-[12px] font-black tracking-[0.16em] transition-colors hover:bg-branco hover:text-preto"
            >
              VOLTAR PRA LOJA
            </button>
          </div>
        ) : itens.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <Mascote className="w-40" />
            <p className="display text-[32px] leading-none">CARRINHO NA SECA</p>
            <p className="text-[14px] text-branco/60">Cê ainda não pegou nada, mano 👀</p>
            <button
              type="button"
              onClick={fecharTudo}
              className="sticker bg-spray px-5 py-4 text-[13px] font-black tracking-[0.16em] transition-transform hover:-translate-x-1 hover:-translate-y-1"
            >
              BORA VER AS PEÇAS
            </button>
          </div>
        ) : (
          <>
            {/* lista */}
            <div className="flex-1 overflow-y-auto">
              {itens.map((item) => (
                <article
                  key={item.chave}
                  className="flex gap-3 border-b-2 border-fumaca-2 p-3"
                >
                  <img
                    src={item.foto}
                    alt={item.nome}
                    className="h-24 w-20 shrink-0 border-2 border-fumaca-2 object-cover"
                  />

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <h3 className="display truncate text-[18px] leading-tight">{item.nome}</h3>
                      <p className="mt-0.5 text-[10px] font-black tracking-[0.16em] text-branco/40">
                        TAM {item.tamanho}
                        {item.cor ? ` · ${item.cor.toUpperCase()}` : ''}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-stretch border-2 border-fumaca-2">
                        <button
                          type="button"
                          onClick={() => mudarQuantidade(item.chave, item.quantidade - 1)}
                          className="w-8 text-[16px] font-black transition-colors hover:bg-fumaca-2"
                          aria-label={`Diminuir ${item.nome}`}
                        >
                          −
                        </button>
                        <span className="grid w-9 place-items-center border-x-2 border-fumaca-2 text-[13px] font-black">
                          {item.quantidade}
                        </span>
                        <button
                          type="button"
                          disabled={item.quantidade >= item.estoqueDisponivel}
                          onClick={() => mudarQuantidade(item.chave, item.quantidade + 1)}
                          className="w-8 text-[16px] font-black transition-colors hover:bg-fumaca-2 disabled:cursor-not-allowed disabled:text-branco/20"
                          aria-label={`Aumentar ${item.nome}`}
                        >
                          +
                        </button>
                      </div>

                      <span className="display text-[17px] text-spray">
                        {moeda(item.preco * item.quantidade)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => remover(item.chave)}
                    className="self-start text-[11px] font-black tracking-widest text-branco/30 transition-colors hover:text-spray"
                    aria-label={`Remover ${item.nome}`}
                  >
                    ✕
                  </button>
                </article>
              ))}
            </div>

            {/* rodapé do carrinho */}
            <footer className="border-t-2 border-branco bg-fumaca p-4">
              <label className="mb-3 block">
                <span className="mb-1 block text-[10px] font-black tracking-[0.2em] text-branco/40">
                  SEU NOME
                </span>
                <input
                  value={nome}
                  onChange={(e) => {
                    setNome(e.target.value)
                    if (erro) setErro('')
                  }}
                  placeholder="Como a loja te chama?"
                  className="w-full border-2 border-fumaca-2 bg-preto px-3 py-3 text-[14px] font-bold placeholder:font-normal placeholder:text-branco/25 focus:border-branco focus:outline-none"
                />
              </label>

              <label className="mb-3 block">
                <span className="mb-1 block text-[10px] font-black tracking-[0.2em] text-branco/40">
                  OBSERVAÇÃO (OPCIONAL)
                </span>
                <input
                  value={observacao}
                  onChange={(e) => setObservacao(e.target.value)}
                  placeholder="Bairro, ponto de referência, etc."
                  className="w-full border-2 border-fumaca-2 bg-preto px-3 py-3 text-[14px] font-bold placeholder:font-normal placeholder:text-branco/25 focus:border-branco focus:outline-none"
                />
              </label>

              <div className="mb-3 flex items-end justify-between border-t-2 border-fumaca-2 pt-3">
                <span className="text-[11px] font-black tracking-[0.2em] text-branco/50">SUBTOTAL</span>
                <span className="display text-[30px] leading-none">{moeda(subtotal)}</span>
              </div>

              {erro && (
                <p className="mb-3 border-2 border-spray bg-spray/10 px-3 py-2 text-[12px] font-bold text-spray">
                  {erro}
                </p>
              )}

              <button
                type="button"
                onClick={finalizar}
                disabled={enviando}
                className="sticker flex w-full items-center justify-center gap-2 bg-spray px-4 py-5 text-[14px] font-black tracking-[0.14em] transition-transform duration-200 hover:-translate-x-1 hover:-translate-y-1 disabled:cursor-wait disabled:opacity-70"
              >
                {enviando ? (
                  'FECHANDO PEDIDO...'
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.16c-.25.69-1.44 1.32-1.98 1.37-.51.05-1.15.07-1.86-.12-.43-.13-.98-.31-1.69-.62-2.97-1.28-4.9-4.27-5.05-4.47-.15-.2-1.21-1.6-1.21-3.06s.77-2.17 1.04-2.47c.27-.3.59-.37.79-.37.2 0 .39 0 .57.01.18.01.43-.07.67.51.25.6.85 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.36 1.45.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.71.81 2.01.96.3.15.49.22.56.35.07.12.07.72-.18 1.41Z" />
                    </svg>
                    FINALIZAR PEDIDO NO WHATSAPP
                  </>
                )}
              </button>

              <p className="mt-3 text-center text-[11px] leading-relaxed text-branco/35">
                {LOJA.avisoEntrega}
              </p>
            </footer>
          </>
        )}
      </aside>
    </>
  )
}
