/* ==========================================================================
   Gerador dos mockups SVG dos produtos (placeholders).
   Rode com:  npm run mockups
   ► Quando você tiver as FOTOS REAIS, é só jogar os arquivos em
     /public/produtos/ e apontar o caminho no produto (campo "fotos").
     Esse script vira descartável.
   ========================================================================== */
import { writeFileSync, mkdirSync } from 'node:fs'

const SAIDA = new URL('../public/produtos/', import.meta.url)
mkdirSync(SAIDA, { recursive: true })

const PRETO = '#111111'
const BRANCO = '#f2f2f2'
const SPRAY = '#e4322b'

/* fundo: concreto com grão e pichação leve */
const fundo = (tom) => `
  <defs>
    <filter id="grao"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3"/><feColorMatrix type="saturate" values="0"/></filter>
    <linearGradient id="luz" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${tom.a}"/><stop offset="100%" stop-color="${tom.b}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="800" fill="url(#luz)"/>
  <g opacity="0.10" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round">
    <path d="M60 690 q40 -60 80 -10 t70 -30"/>
    <path d="M600 120 l60 -50 l-10 60 l70 -20"/>
  </g>
  <rect width="800" height="800" filter="url(#grao)" opacity="0.16"/>`

const estampa = (texto, x, y, tam, cor) => `
  <g transform="translate(${x} ${y}) skewX(-8)">
    <text x="0" y="0" text-anchor="middle" font-family="'Arial Narrow', Impact, sans-serif"
      font-weight="700" font-size="${tam}" fill="${cor}" letter-spacing="1">${texto}</text>
  </g>`

/* ---------- moldes das peças ---------- */
const camiseta = (c, sombra) => `
  <g>
    <path d="M270 200 L200 240 L150 330 L215 372 L250 320 L250 640 Q400 668 550 640 L550 320 L585 372 L650 330 L600 240 L530 200
             Q470 250 400 250 Q330 250 270 200 Z" fill="${c}" stroke="${PRETO}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M270 200 Q340 262 400 262 Q460 262 530 200" fill="none" stroke="${sombra}" stroke-width="9"/>
    <path d="M250 470 Q400 500 550 470" fill="none" stroke="${sombra}" stroke-width="4" opacity="0.5"/>
  </g>`

const moletom = (c, sombra) => `
  <g>
    <path d="M262 205 L180 250 L120 380 L200 420 L238 348 L238 660 Q400 692 562 660 L562 348 L600 420 L680 380 L620 250 L538 205 Z"
      fill="${c}" stroke="${PRETO}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M262 205 Q330 320 400 320 Q470 320 538 205 Q470 168 400 168 Q330 168 262 205 Z" fill="${sombra}" stroke="${PRETO}" stroke-width="7"/>
    <path d="M300 520 L500 520 L470 600 L330 600 Z" fill="none" stroke="${PRETO}" stroke-width="6"/>
    <g stroke="${BRANCO}" stroke-width="9" stroke-linecap="round" fill="none">
      <path d="M368 300 L360 400"/><path d="M432 300 L440 400"/>
    </g>
  </g>`

const calca = (c, sombra) => `
  <g>
    <path d="M286 130 L514 130 L540 360 L528 726 L432 726 L400 400 L368 726 L272 726 L260 360 Z"
      fill="${c}" stroke="${PRETO}" stroke-width="7" stroke-linejoin="round"/>
    <rect x="280" y="130" width="240" height="50" fill="${sombra}" stroke="${PRETO}" stroke-width="7"/>
    <path d="M332 260 L316 470" stroke="${PRETO}" stroke-width="5" opacity="0.55" fill="none"/>
    <path d="M468 260 L484 470" stroke="${PRETO}" stroke-width="5" opacity="0.55" fill="none"/>
    <path d="M300 600 L292 606" stroke="${PRETO}" stroke-width="5" opacity="0.4" fill="none"/>
  </g>`

const bone = (c, sombra) => `
  <g>
    <path d="M230 460 Q230 250 400 250 Q570 250 570 460 Z" fill="${c}" stroke="${PRETO}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M230 460 Q400 500 570 460 Q640 470 660 530 Q470 585 230 540 Z" fill="${sombra}" stroke="${PRETO}" stroke-width="7" stroke-linejoin="round"/>
    <circle cx="400" cy="258" r="16" fill="${sombra}" stroke="${PRETO}" stroke-width="6"/>
  </g>`

const MOLDES = { camiseta, moletom, calca, bone }

function svg({ molde, cor, sombra, texto, corTexto, tom }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
${fundo(tom)}
${MOLDES[molde](cor, sombra)}
${molde === 'calca' || molde === 'bone' ? '' : estampa(texto, 400, molde === 'moletom' ? 460 : 440, molde === 'moletom' ? 62 : 68, corTexto)}
${molde === 'bone' ? estampa(texto, 400, 400, 46, corTexto) : ''}
</svg>`
}

const CINZA_ESCURO = { a: '#2b2b2b', b: '#141414' }
const CINZA_CLARO = { a: '#4a4a4a', b: '#242424' }

const PECAS = [
  ['camiseta-preta-frente', { molde: 'camiseta', cor: '#171717', sombra: '#0b0b0b', texto: 'KEKS', corTexto: BRANCO, tom: CINZA_CLARO }],
  ['camiseta-preta-costas', { molde: 'camiseta', cor: '#171717', sombra: '#0b0b0b', texto: 'FEEL THE STREET', corTexto: SPRAY, tom: CINZA_ESCURO }],
  ['camiseta-branca-frente', { molde: 'camiseta', cor: '#ededed', sombra: '#cfcfcf', texto: 'KEKS ®', corTexto: PRETO, tom: CINZA_ESCURO }],
  ['camiseta-branca-costas', { molde: 'camiseta', cor: '#ededed', sombra: '#cfcfcf', texto: 'COMPANY', corTexto: SPRAY, tom: CINZA_CLARO }],
  ['camiseta-spray-frente', { molde: 'camiseta', cor: '#c62a24', sombra: '#8e1c18', texto: 'KEKS', corTexto: BRANCO, tom: CINZA_ESCURO }],
  ['camiseta-spray-costas', { molde: 'camiseta', cor: '#c62a24', sombra: '#8e1c18', texto: 'TAG', corTexto: PRETO, tom: CINZA_CLARO }],
  ['moletom-preto-frente', { molde: 'moletom', cor: '#181818', sombra: '#0a0a0a', texto: 'FEEL THE', corTexto: BRANCO, tom: CINZA_CLARO }],
  ['moletom-preto-costas', { molde: 'moletom', cor: '#181818', sombra: '#0a0a0a', texto: 'STREET', corTexto: SPRAY, tom: CINZA_ESCURO }],
  ['moletom-cinza-frente', { molde: 'moletom', cor: '#5c5c5c', sombra: '#3d3d3d', texto: 'KEKS CO', corTexto: BRANCO, tom: CINZA_ESCURO }],
  ['moletom-cinza-costas', { molde: 'moletom', cor: '#5c5c5c', sombra: '#3d3d3d', texto: 'SP', corTexto: PRETO, tom: CINZA_CLARO }],
  ['calca-preta-frente', { molde: 'calca', cor: '#1b1b1b', sombra: '#0d0d0d', tom: CINZA_CLARO }],
  ['calca-preta-costas', { molde: 'calca', cor: '#1b1b1b', sombra: '#0d0d0d', tom: CINZA_ESCURO }],
  ['calca-cargo-frente', { molde: 'calca', cor: '#4b4741', sombra: '#33302b', tom: CINZA_ESCURO }],
  ['calca-cargo-costas', { molde: 'calca', cor: '#4b4741', sombra: '#33302b', tom: CINZA_CLARO }],
  ['bone-preto-frente', { molde: 'bone', cor: '#151515', sombra: '#0a0a0a', texto: 'KEKS', corTexto: BRANCO, tom: CINZA_CLARO }],
  ['bone-preto-costas', { molde: 'bone', cor: '#151515', sombra: '#0a0a0a', texto: '®', corTexto: SPRAY, tom: CINZA_ESCURO }],
  ['gorro-spray-frente', { molde: 'bone', cor: '#c62a24', sombra: '#8e1c18', texto: 'KEKS', corTexto: BRANCO, tom: CINZA_ESCURO }],
  ['gorro-spray-costas', { molde: 'bone', cor: '#c62a24', sombra: '#8e1c18', texto: 'STREET', corTexto: PRETO, tom: CINZA_CLARO }],
]

for (const [nome, cfg] of PECAS) {
  writeFileSync(new URL(`${nome}.svg`, SAIDA), svg(cfg))
}
console.log(`✔ ${PECAS.length} mockups gerados em public/produtos/`)
