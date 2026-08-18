import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { CATEGORIAS, TAMANHOS } from '../config/loja'

/* Tamanhos oferecidos no painel (inclui ÚNICO pros acessórios) */
const TAMANHOS_PAINEL = [...TAMANHOS, 'ÚNICO']

const VAZIO = {
  nome: '',
  preco: '',
  categoria: 'camiseta',
  descricao: '',
  cores: '',
  fotos: [],
  destaque: false,
  ativo: true,
  estoque: {},
}

export default function FormProduto({ produto, aoSalvar, aoCancelar }) {
  const [dados, setDados] = useState(() =>
    produto
      ? {
          ...produto,
          preco: String(produto.preco ?? ''),
          cores: (produto.cores ?? []).join(', '),
          fotos: produto.fotos ?? [],
          estoque: produto.estoque ?? {},
        }
      : VAZIO,
  )
  const [salvando, setSalvando] = useState(false)
  const [enviandoFoto, setEnviandoFoto] = useState(false)
  const [erro, setErro] = useState('')

  const mudar = (campo, valor) => setDados((d) => ({ ...d, [campo]: valor }))

  const mudarEstoque = (tamanho, valor) =>
    setDados((d) => ({ ...d, estoque: { ...d.estoque, [tamanho]: valor } }))

  /* ---------- upload das fotos pro Storage do Supabase ---------- */
  async function enviarFotos(arquivos) {
    setEnviandoFoto(true)
    setErro('')

    try {
      const novas = []

      for (const arquivo of arquivos) {
        const extensao = arquivo.name.split('.').pop()
        const caminho = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extensao}`

        const { error } = await supabase.storage.from('produtos').upload(caminho, arquivo, {
          cacheControl: '3600',
          upsert: false,
        })
        if (error) throw error

        const { data } = supabase.storage.from('produtos').getPublicUrl(caminho)
        novas.push(data.publicUrl)
      }

      mudar('fotos', [...dados.fotos, ...novas])
    } catch (e) {
      console.error(e)
      setErro('Não consegui subir a foto. Confere se o bucket "produtos" existe e é público.')
    } finally {
      setEnviandoFoto(false)
    }
  }

  async function salvar(e) {
    e.preventDefault()
    setSalvando(true)
    setErro('')

    try {
      const registro = {
        nome: dados.nome.trim(),
        preco: Number(String(dados.preco).replace(',', '.')),
        categoria: dados.categoria,
        descricao: dados.descricao.trim(),
        cores: dados.cores
          .split(',')
          .map((c) => c.trim())
          .filter(Boolean),
        fotos: dados.fotos,
        destaque: dados.destaque,
        ativo: dados.ativo,
      }

      let produtoId = produto?.id

      if (produtoId) {
        const { error } = await supabase.from('produtos').update(registro).eq('id', produtoId)
        if (error) throw error
      } else {
        const { data, error } = await supabase.from('produtos').insert(registro).select('id').single()
        if (error) throw error
        produtoId = data.id
      }

      /* estoque: grava só os tamanhos preenchidos */
      const linhas = TAMANHOS_PAINEL.filter((t) => dados.estoque[t] !== '' && dados.estoque[t] != null).map(
        (t) => ({
          produto_id: produtoId,
          tamanho: t,
          quantidade: Math.max(0, Number(dados.estoque[t]) || 0),
        }),
      )

      if (linhas.length > 0) {
        const { error } = await supabase
          .from('estoque')
          .upsert(linhas, { onConflict: 'produto_id,tamanho' })
        if (error) throw error
      }

      /* apaga os tamanhos que ficaram em branco */
      const removidos = TAMANHOS_PAINEL.filter(
        (t) => dados.estoque[t] === '' || dados.estoque[t] == null,
      )
      if (removidos.length > 0) {
        await supabase.from('estoque').delete().eq('produto_id', produtoId).in('tamanho', removidos)
      }

      aoSalvar()
    } catch (e) {
      console.error(e)
      setErro(e.message ?? 'Não deu pra salvar. Tenta de novo.')
    } finally {
      setSalvando(false)
    }
  }

  const rotuloCampo = 'mb-1 block text-[10px] font-black tracking-[0.2em] text-branco/40'
  const campo =
    'w-full border-2 border-fumaca-2 bg-preto px-3 py-3 text-[14px] focus:border-branco focus:outline-none'

  return (
    <form onSubmit={salvar} className="border-2 border-branco bg-fumaca p-5">
      <h2 className="display mb-5 text-[28px] leading-none">
        {produto ? 'EDITAR PEÇA' : 'NOVA PEÇA'}
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className={rotuloCampo}>NOME</span>
          <input
            required
            value={dados.nome}
            onChange={(e) => mudar('nome', e.target.value)}
            className={campo}
          />
        </label>

        <label>
          <span className={rotuloCampo}>PREÇO (R$)</span>
          <input
            required
            inputMode="decimal"
            placeholder="89.90"
            value={dados.preco}
            onChange={(e) => mudar('preco', e.target.value)}
            className={campo}
          />
        </label>

        <label>
          <span className={rotuloCampo}>CATEGORIA</span>
          <select
            value={dados.categoria}
            onChange={(e) => mudar('categoria', e.target.value)}
            className={campo}
          >
            {CATEGORIAS.filter((c) => c.valor !== 'todos').map((c) => (
              <option key={c.valor} value={c.valor}>
                {c.rotulo}
              </option>
            ))}
          </select>
        </label>

        <label className="sm:col-span-2">
          <span className={rotuloCampo}>DESCRIÇÃO</span>
          <textarea
            rows={3}
            value={dados.descricao}
            onChange={(e) => mudar('descricao', e.target.value)}
            className={campo}
          />
        </label>

        <label className="sm:col-span-2">
          <span className={rotuloCampo}>CORES (separadas por vírgula)</span>
          <input
            placeholder="Preto, Off-White"
            value={dados.cores}
            onChange={(e) => mudar('cores', e.target.value)}
            className={campo}
          />
        </label>
      </div>

      {/* ---------- fotos ---------- */}
      <div className="mt-5">
        <span className={rotuloCampo}>FOTOS (a 2ª aparece no hover do card)</span>
        <div className="flex flex-wrap gap-2">
          {dados.fotos.map((foto, i) => (
            <div key={foto} className="relative h-20 w-20 border-2 border-fumaca-2">
              <img src={foto} alt="" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => mudar('fotos', dados.fotos.filter((_, idx) => idx !== i))}
                className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center border-2 border-branco bg-spray text-[11px] font-black"
                aria-label="Remover foto"
              >
                ✕
              </button>
            </div>
          ))}

          <label className="grid h-20 w-20 cursor-pointer place-items-center border-2 border-dashed border-fumaca-2 text-[11px] font-black text-branco/40 hover:border-branco hover:text-branco">
            {enviandoFoto ? '...' : '+ FOTO'}
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.length) enviarFotos(Array.from(e.target.files))
                e.target.value = ''
              }}
            />
          </label>
        </div>
      </div>

      {/* ---------- estoque ---------- */}
      <div className="mt-5">
        <span className={rotuloCampo}>ESTOQUE POR TAMANHO (deixe em branco o que não existe)</span>
        <div className="flex flex-wrap gap-2">
          {TAMANHOS_PAINEL.map((tam) => (
            <label key={tam} className="w-20">
              <span className="mb-1 block text-center text-[11px] font-black">{tam}</span>
              <input
                type="number"
                min="0"
                value={dados.estoque[tam] ?? ''}
                onChange={(e) => mudarEstoque(tam, e.target.value)}
                className="w-full border-2 border-fumaca-2 bg-preto px-2 py-2 text-center text-[14px] font-black focus:border-branco focus:outline-none"
              />
            </label>
          ))}
        </div>
      </div>

      {/* ---------- opções ---------- */}
      <div className="mt-5 flex flex-wrap gap-5">
        <label className="flex items-center gap-2 text-[12px] font-black tracking-wider">
          <input
            type="checkbox"
            checked={dados.destaque}
            onChange={(e) => mudar('destaque', e.target.checked)}
            className="h-4 w-4 accent-[#e4322b]"
          />
          DESTAQUE (card grande)
        </label>
        <label className="flex items-center gap-2 text-[12px] font-black tracking-wider">
          <input
            type="checkbox"
            checked={dados.ativo}
            onChange={(e) => mudar('ativo', e.target.checked)}
            className="h-4 w-4 accent-[#e4322b]"
          />
          VISÍVEL NA LOJA
        </label>
      </div>

      {erro && (
        <p className="mt-4 border-2 border-spray bg-spray/10 px-3 py-2 text-[12px] font-bold text-spray">
          {erro}
        </p>
      )}

      <div className="mt-6 flex gap-3">
        <button
          type="submit"
          disabled={salvando}
          className="bg-spray px-6 py-4 text-[13px] font-black tracking-[0.16em] disabled:opacity-60"
        >
          {salvando ? 'SALVANDO...' : 'SALVAR'}
        </button>
        <button
          type="button"
          onClick={aoCancelar}
          className="border-2 border-fumaca-2 px-6 py-4 text-[13px] font-black tracking-[0.16em] text-branco/60 hover:border-branco hover:text-branco"
        >
          CANCELAR
        </button>
      </div>
    </form>
  )
}
