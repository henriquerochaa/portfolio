// Três séries, três painéis com o mesmo eixo de tempo (escalas diferentes não dividem eixo).
import gsap from 'gsap'
import dados from './bcb.json'

const SERIES = [
  { col: 1, nome: 'Dólar PTAX', nota: 'média do mês', fmt: (v) => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) },
  { col: 2, nome: 'Meta Selic', nota: 'fim do mês', fmt: (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) + '%' },
  { col: 3, nome: 'IPCA', nota: 'acumulado 12 meses', fmt: (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) + '%' },
]
const NOMES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const mes = (m) => `${NOMES[+m.slice(5) - 1]}/${m.slice(0, 4)}`

export function createChart(root) {
  const { meses, coletado } = dados
  const n = meses.length
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || '', textContent: text || '' })
  const svgEl = (tag, attrs) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag)
    for (const k in attrs) node.setAttribute(k, attrs[k])
    return node
  }

  root.replaceChildren() // tira o resumo estático
  const data = el('strong', 'chart-date')
  const head = el('div', 'bcb-head')
  head.append(el('span', '', 'Indicadores do Banco Central'), data)
  root.append(head)

  const paineis = SERIES.map((s) => {
    const valor = el('b')
    const titulo = el('div', 'bcb-title')
    const nome = el('span', '', s.nome)
    nome.append(el('small', '', s.nota))
    titulo.append(nome, valor)
    const svg = svgEl('svg', { 'aria-hidden': 'true' })
    root.append(titulo, svg)
    return { ...s, valor, svg }
  })

  const eixo = el('div', 'bcb-axis')
  eixo.append(el('span', '', mes(meses[0][0])), el('span', '', mes(meses[n - 1][0])))
  const fonte = el('p', 'note', `API SGS, séries 1, 432 e 433: as mesmas do meu pipeline; este gráfico é gerado por um script do site. Coletado em ${coletado}.`)
  const anos = meses.filter((m, i) => i === n - 1 || meses[i + 1][0].slice(0, 4) !== m[0].slice(0, 4))
  const tabela = el('table')
  for (const [i, linha] of [['Fim de', 'Dólar', 'Selic', 'IPCA 12m'], ...anos.map((m) => [mes(m[0]), ...SERIES.map((s) => s.fmt(m[s.col]))])].entries()) {
    const tr = el('tr')
    tr.append(...linha.map((t) => el(i ? 'td' : 'th', '', t)))
    tabela.append(tr)
  }
  const det = el('details')
  const rolagem = el('div', 'table-scroll')
  rolagem.append(tabela)
  det.append(el('summary', '', 'Ver tabela por ano'), rolagem)
  root.append(eixo, fonte, det)

  let atual = n - 1
  function mostrar(i) {
    atual = Math.max(0, Math.min(n - 1, i))
    data.textContent = mes(meses[atual][0])
    for (const p of paineis) {
      p.valor.textContent = p.fmt(meses[atual][p.col])
      if (!p.x) continue
      const x = p.x(atual)
      p.cursor.setAttribute('x1', x); p.cursor.setAttribute('x2', x)
      p.ponto.setAttribute('cx', x); p.ponto.setAttribute('cy', p.y(meses[atual][p.col]))
    }
  }

  let largura = 0
  function desenhar() {
    const w = root.clientWidth - 2 * parseFloat(getComputedStyle(root).paddingLeft), h = 74
    if (w === largura || w <= 0) return
    largura = w
    for (const p of paineis) {
      const vals = meses.map((m) => m[p.col])
      const max = Math.max(...vals), min = Math.min(0, ...vals)
      p.x = (i) => 4 + (i / (n - 1)) * (w - 8)
      p.y = (v) => h - 4 - ((v - min) / (max - min)) * (h - 10)
      const d = vals.map((v, i) => `${i ? 'L' : 'M'}${p.x(i).toFixed(1)},${p.y(v).toFixed(1)}`).join('')
      p.svg.setAttribute('viewBox', `0 0 ${w} ${h}`)
      p.svg.setAttribute('height', h)
      const area = svgEl('path', { d: `${d}L${p.x(n - 1)},${p.y(0)}L${p.x(0)},${p.y(0)}Z`, class: 'area' })
      const linha = svgEl('path', { d, class: 'line' })
      p.cursor = svgEl('line', { y1: 0, y2: h, class: 'cross' })
      p.ponto = svgEl('circle', { r: 4, class: 'dot' })
      p.svg.replaceChildren(svgEl('line', { x1: 0, x2: w, y1: p.y(0), y2: p.y(0), class: 'base' }), area, linha, p.cursor, p.ponto)
    }
    mostrar(atual)
  }
  desenhar()
  new ResizeObserver(() => desenhar()).observe(root)

  root.tabIndex = 0
  root.setAttribute('aria-label', 'Gráfico de dólar, Selic e IPCA desde 2000. Use as setas para percorrer os meses.')
  // percorre os 26 anos, revelando as três linhas junto com a data e os valores
  let tween
  const revelar = (t) => paineis.forEach((p) => (p.svg.style.clipPath = t < 1 ? `inset(-6px ${(1 - t) * 100}% -6px -6px)` : ''))
  const parar = () => { if (tween?.isActive()) { tween.kill(); revelar(1) } }
  function percorrer() {
    const o = { t: 0 }
    revelar(0); mostrar(0)
    tween = gsap.to(o, { t: 1, duration: 4, ease: 'power1.inOut', onUpdate: () => { revelar(o.t); mostrar(Math.round(o.t * (n - 1))) } })
  }

  root.addEventListener('pointermove', (e) => {
    parar()
    const alvo = e.target.closest('svg')
    if (!alvo) return
    const r = alvo.getBoundingClientRect()
    mostrar(Math.round(((e.clientX - r.left - 4) / (r.width - 8)) * (n - 1)))
  })
  root.addEventListener('pointerleave', () => mostrar(n - 1))
  root.addEventListener('keydown', (e) => {
    const passo = { ArrowLeft: -1, ArrowRight: 1, PageDown: -12, PageUp: 12 }[e.key]
    if (!passo) return
    e.preventDefault()
    parar()
    mostrar(atual + passo)
  })
  return { percorrer }
}
