# KEKS COMPANY ® — site da loja

Loja online de streetwear com **pedido fechado direto no WhatsApp** e **baixa
automática de estoque**. Feito em React + Tailwind, com Supabase opcional pro
banco de dados.

> **FEEL THE STREET.**

---

## 1. Rodando na sua máquina

Precisa ter o [Node.js](https://nodejs.org) instalado (versão 20 ou maior).

```bash
npm install     # instala tudo (só na primeira vez)
npm run dev     # abre a loja em http://localhost:5173
```

Outros comandos:

| Comando           | O que faz                                                |
| ----------------- | -------------------------------------------------------- |
| `npm run build`   | Gera a versão final do site na pasta `dist/`             |
| `npm run preview` | Testa a versão final antes de publicar                   |
| `npm run mockups` | Regera as imagens de exemplo dos produtos                |

---

## 2. Os 2 arquivos que você vai mexer

### `src/config/loja.js` — WhatsApp, redes e textos

```js
whatsapp: '5511999999999',
```

**Troque por 55 + DDD + número, só números.** Exemplo: `(11) 91234-5678` vira
`5511912345678`. É esse número que recebe os pedidos.

No mesmo arquivo ficam: Instagram, TikTok, e-mail, cidade, as categorias do
filtro, os tamanhos e o limite que dispara a tag **"ÚLTIMAS PEÇAS"**.

### `src/data/produtos.js` — o catálogo (modo simples)

Cada peça é um bloco assim:

```js
{
  id: 'cam-keks-preta',                 // identificador único, sem espaço
  nome: 'Camiseta KEKS Preta',
  preco: 89.9,                          // 89.9 = R$ 89,90 (ponto, não vírgula)
  categoria: 'camiseta',                // camiseta | moletom | calca | acessorio
  descricao: 'Malha pesada...',
  cores: ['Preto'],
  fotos: ['/produtos/frente.jpg', '/produtos/costas.jpg'],  // a 2ª aparece no hover
  estoque: { P: 6, M: 9, G: 4, GG: 2 }, // 0 = ESGOTADO
  destaque: true,                       // card grande na grade
}
```

Acessório sem tamanho? Use `estoque: { 'ÚNICO': 12 }`.

> Este arquivo só vale enquanto o Supabase **não** estiver conectado. Com o banco
> ligado, o site puxa tudo de lá e ignora esta lista.

### As cores da marca

Ficam no topo do `src/index.css`, no bloco `@theme`:

```css
--color-preto: #000000;
--color-branco: #ffffff;
--color-spray: #e4322b;   /* vermelho de destaque */
--color-fumaca: #1a1a1a;
--color-fumaca-2: #2e2e2e;
```

---

## 3. As fotos dos produtos

As imagens que estão lá hoje são **mockups de exemplo** (desenhos em SVG gerados
por `npm run mockups`, dentro de `public/produtos/`), só pra loja não ficar vazia.

Quando tiver as fotos reais:

1. Jogue os arquivos em `public/produtos/` (de preferência quadradas, ~1200×1200,
   em `.jpg` ou `.webp`, até 300 KB cada).
2. Aponte o caminho no produto: `fotos: ['/produtos/minha-foto.jpg', ...]`.

Se estiver usando Supabase, dá pra subir as fotos direto pelo painel — aí nem
precisa mexer em arquivo.

---

## 4. Como funciona o pedido no WhatsApp

1. A pessoa escolhe tamanho e quantidade e joga no carrinho.
2. No carrinho ela digita o nome (e uma observação, se quiser).
3. Ao clicar em **FINALIZAR PEDIDO NO WHATSAPP**, o site:
   - dá **baixa no estoque** (se o Supabase estiver ligado);
   - monta a mensagem e abre o WhatsApp da loja já preenchido.

A mensagem sai assim:

```
🛒 *NOVO PEDIDO — KEKS COMPANY*

*Produtos:*
• Camiseta KEKS Preta — Tam M — 2x — R$ 179,80
• Moletom Feel The Street — Tam G — 1x — R$ 199,90

*Total: R$ 379,70*

*Cliente:* Isabella
*Obs:* Vila Madalena
```

O formato da mensagem está em `src/lib/whatsapp.js`, caso queira mudar o texto.

---

## 5. Ligando o Supabase (estoque de verdade + painel)

Sem Supabase o site funciona normal, mas o estoque é editado na mão no arquivo e
**não tem baixa automática**. Com Supabase, o estoque é atualizado sozinho a cada
pedido e você ganha um painel pra cadastrar peças.

### Passo a passo

1. Crie uma conta grátis em [supabase.com](https://supabase.com) e um projeto novo.
2. No menu lateral, abra **SQL Editor → New query**, cole **todo o conteúdo** do
   arquivo [`supabase/schema.sql`](supabase/schema.sql) e clique em **Run**.
   Isso cria as tabelas, as regras de segurança, a função de baixa de estoque e o
   bucket de fotos.
3. Vá em **Authentication → Users → Add user** e crie o seu login (e-mail + senha).
   É com ele que você entra no painel.
4. Vá em **Project Settings → API** e copie a **Project URL** e a chave
   **anon public**.
5. Na pasta do projeto, copie o arquivo `.env.example` para `.env.local` e preencha:

   ```
   VITE_SUPABASE_URL=https://xxxxxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
   ```

6. Rode `npm run dev` de novo. Pronto — o site já está lendo do banco.

> ⚠️ Use **só** a chave `anon public`. A chave `service_role` nunca pode entrar
> no site, ela dá acesso total ao banco.

### O painel

Acesse **`/#/admin`** (ex.: `https://keks.company/#/admin`) ou clique em "PAINEL"
lá no rodapé. Lá dentro você:

- cadastra e edita peças (nome, preço, categoria, descrição, cores);
- sobe as fotos;
- ajusta o estoque de cada tamanho na mão;
- esconde uma peça da loja sem apagar (desmarcando "VISÍVEL NA LOJA").

### Como a baixa de estoque funciona

Quem faz a conta é o banco, não o navegador — assim ninguém burla mexendo no
site. A função `baixar_estoque` desconta todos os itens do pedido de uma vez e,
se faltar **uma** peça, cancela o pedido inteiro e não desconta nada. Nesse caso
o cliente vê o recado: *"Alguém foi mais rápido: uma das peças acabou enquanto
você escolhia."*

---

## 6. Publicando o site

O site é estático — dá pra hospedar de graça em Vercel, Netlify ou Cloudflare Pages.

- **Comando de build:** `npm run build`
- **Pasta de saída:** `dist`
- **Variáveis de ambiente** (se usar Supabase): `VITE_SUPABASE_URL` e
  `VITE_SUPABASE_ANON_KEY`, iguais às do `.env.local`.

O endereço do painel usa `#` (`/#/admin`) justamente pra funcionar em qualquer
hospedagem, sem configuração extra.

---

## 7. Onde está cada coisa

```
src/
├─ config/loja.js          ← WhatsApp, redes, categorias, tamanhos
├─ data/produtos.js        ← catálogo do modo simples
├─ index.css               ← cores da marca, fontes e estilos base
├─ lib/
│  ├─ catalogo.js          ← lê produtos e dá baixa no estoque
│  ├─ whatsapp.js          ← monta a mensagem e o link do zap
│  ├─ supabase.js          ← conexão com o banco
│  └─ format.js            ← formata preço em real
├─ context/CarrinhoContext.jsx   ← carrinho (salvo no navegador)
├─ components/             ← header, hero, catálogo, modal, carrinho, rodapé...
│  ├─ Mascote.jsx          ← o moleque de gorro (desenhado em SVG)
│  └─ Logo.jsx             ← logotipo KEKS ® COMPANY
├─ admin/                  ← painel da loja (#/admin)
supabase/schema.sql        ← script do banco de dados
tools/gerar-mockups.mjs    ← gera as imagens de exemplo
public/
├─ produtos/               ← fotos das peças
└─ fontes/                 ← Anton + Archivo (hospedadas aqui, carregam rápido)
```

---

## 8. Detalhes técnicos

- **React 19 + Vite + Tailwind CSS 4** — sem dependência extra de UI.
- **Fontes**: Anton (títulos) e Archivo (texto), servidas pelo próprio site.
- **Carrinho** salvo no `localStorage`: a pessoa fecha o navegador e não perde.
- **Acessibilidade**: navegação por teclado, `aria-label` nos botões, respeita
  `prefers-reduced-motion` de quem desliga animações no celular.
- **Mobile-first**: imagens com `loading="lazy"`, botões grandes, menu e carrinho
  pensados pro toque.
