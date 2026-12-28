// Abertura, fundo imersivo, pedidos da Olist e demais movimentos.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import dados from './bcb.json'
import { notas } from './data.js'

gsap.registerPlugin(ScrollTrigger, SplitText)
const GOLD = '224,177,92', STEEL = '111,127,158'
const clamp = (v) => Math.min(1, Math.max(0, v))
const ease = (t) => t * t * (3 - 2 * t)

function fit(canvas) {
  const dpr = Math.min(devicePixelRatio, 2)
  const w = canvas.clientWidth, h = canvas.clientHeight
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
  }
  const g = canvas.getContext('2d')
  g.setTransform(dpr, 0, 0, dpr, 0, 0)
  return [g, w, h]
}

/* ---------- abertura: 26 anos de dólar atravessam a tela ---------- */
export function abertura({ reduced, lenis, aoAbrir }) {
  const root = document.getElementById('intro')
  // toca uma vez por sessão; com movimento reduzido, nunca
  let visto = false
  try {
    visto = sessionStorage.getItem('abertura') === '1'
    sessionStorage.setItem('abertura', '1')
  } catch { /* armazenamento bloqueado: a abertura só toca de novo */ }
  if (reduced || visto || innerWidth <= 900) { root.remove(); return aoAbrir(false) }
  lenis?.stop()
  const atras = document.querySelectorAll('.skip, header, main')
  atras.forEach((n) => (n.inert = true))
  document.documentElement.classList.add('locked')
  const canvas = root.querySelector('canvas'), ano = root.querySelector('.intro-year'), valor = root.querySelector('.intro-value')
  const vals = dados.meses.map((m) => m[1]), max = Math.max(...vals)
  const state = { p: 0 }
  function draw() {
    const [g, w, h] = fit(canvas)
    g.clearRect(0, 0, w, h)
    const ate = Math.max(1, Math.floor(state.p * (vals.length - 1)))
    const x = (i) => (i / (vals.length - 1)) * w
    const y = (v) => h * 0.86 - (v / max) * h * 0.6
    g.beginPath()
    for (let i = 0; i <= ate; i++) g.lineTo(x(i), y(vals[i]))
    g.strokeStyle = `rgb(${GOLD})`; g.lineWidth = 2; g.shadowColor = `rgb(${GOLD})`; g.shadowBlur = 18; g.stroke()
    g.shadowBlur = 0
    g.lineTo(x(ate), h); g.lineTo(0, h)
    const fill = g.createLinearGradient(0, h * 0.3, 0, h)
    fill.addColorStop(0, `rgba(${GOLD},.18)`); fill.addColorStop(1, `rgba(${GOLD},0)`)
    g.fillStyle = fill; g.fill()
    g.beginPath(); g.arc(x(ate), y(vals[ate]), 5, 0, 7); g.fillStyle = '#fff'; g.fill()
    ano.textContent = dados.meses[ate][0].slice(0, 4)
    valor.textContent = 'dólar R$ ' + vals[ate].toFixed(2).replace('.', ',')
  }
  const nome = SplitText.create(root.querySelector('.intro-name'), { type: 'words,chars', mask: 'words' })
  let fechado = false
  function abrir() {
    if (fechado) return
    fechado = true
    removeEventListener('keydown', pular)
    tl.kill()
    atras.forEach((n) => (n.inert = false))
    gsap.timeline({ onComplete: () => root.remove() })
      .to(root.querySelector('.intro-center'), { opacity: 0, scale: 1.08, duration: 0.35 })
      .to(root, { clipPath: 'inset(50% 0 50% 0)', duration: 0.9, ease: 'expo.inOut' }, 0.15)
      .add(() => { document.documentElement.classList.remove('locked'); lenis?.start(); aoAbrir(true) }, 0.55)
  }
  const pular = (e) => ['Enter', 'Escape', ' '].includes(e.key) && (e.preventDefault(), abrir())
  addEventListener('keydown', pular)
  root.addEventListener('click', abrir)
  const tl = gsap.timeline({ onComplete: abrir })
    // cerca de 1,4 s, mais 1 s da cortina
    .to(state, { p: 1, duration: 1.1, ease: 'power2.inOut', onUpdate: draw })
    .from(nome.chars, { yPercent: 110, duration: 0.8, stagger: 0.02, ease: 'expo.out' }, 0.2)
    .from(root.querySelector('.intro-role'), { opacity: 0, letterSpacing: '.6em', duration: 0.7 }, 0.5)
    .to({}, { duration: 0.2 })
}

/* ---------- fundo: cada ano é uma linha; rolar a página avança no tempo ---------- */
export function paisagem(canvas, { reduced }) {
  const anos = [...Map.groupBy(dados.meses, (m) => m[0].slice(0, 4))]
  const max = Math.max(...dados.meses.map((m) => m[1]))
  const mouse = { x: 0, sx: 0 }
  addEventListener('pointermove', (e) => (mouse.x = e.clientX / innerWidth - 0.5))
  let pos = 0, ultimo = 0
  return (time) => {
    if (document.hidden || document.documentElement.classList.contains('locked') || time - ultimo < 1 / 31) return
    ultimo = time
    const [g, w, h] = fit(canvas)
    const total = document.documentElement.scrollHeight - innerHeight || 1
    pos += (clamp(scrollY / total) * (anos.length - 1) - pos) * (reduced ? 1 : 0.12)
    mouse.sx += (mouse.x - mouse.sx) * 0.08
    g.clearRect(0, 0, w, h)
    canvas.style.setProperty('--fundo', 0.12 + 0.88 * clamp(scrollY / innerHeight))
    for (let i = anos.length - 1; i >= 0; i--) {
      const z = i - pos // distância em anos até a câmera
      if (z < -0.6 || z > 14) continue
      const k = 1 / (1 + Math.max(z, -0.6) * 0.32)
      const base = h * 0.34 + h * 0.66 * k, largura = w * 1.25 * k
      const x0 = w / 2 - largura / 2 - mouse.sx * 90 * k
      const alpha = clamp(1 - z / 14) * clamp(1 + z / 0.6)
      const [ano, meses] = anos[i]
      // relevo: o nível do dólar ergue o ano; a variação dentro dele é ampliada para ser visível
      const media = meses.reduce((s, m) => s + m[1], 0) / meses.length
      g.beginPath()
      for (let j = 0; j <= 110; j++) {
        const t = (j / 110) * (meses.length - 1), a = Math.floor(t), b = Math.min(a + 1, meses.length - 1)
        const v = meses[a][1] + (meses[b][1] - meses[a][1]) * ease(t - a)
        const onda = reduced ? 0 : Math.sin(j * 0.14 + time * 0.9 + i) * 7
        const relevo = (media / max) * h * 0.2 + ((v - media) / media) * h * 0.9
        g.lineTo(x0 + (j / 110) * largura, base - (relevo + onda) * k)
      }
      const perto = Math.abs(z) < 0.6
      g.strokeStyle = `rgba(${perto ? GOLD : STEEL},${alpha * (perto ? 0.95 : 0.7)})`
      g.lineWidth = 0.8 + k * 1.6
      g.stroke()
      // preenchimento escuro: os anos da frente encobrem os de trás
      g.lineTo(x0 + largura, h); g.lineTo(x0, h); g.closePath()
      g.fillStyle = `rgba(8,11,18,${alpha * 0.55})`
      g.fill()
      g.fillStyle = `rgba(${STEEL},${alpha * 0.8})`
      g.font = `${Math.round(12 + k * 3)}px "JetBrains Mono Variable", monospace`
      g.fillText(ano, Math.max(10, x0 - 40 * k), base)
    }
  }
}

/* ---------- Olist: cada ponto vale 100 pedidos ---------- */
export function pedidos(root, { reduced }) {
  const canvas = root.querySelector('canvas'), passos = [...root.querySelectorAll('.story-step')]
  const grupos = notas.slice(0, 4).map(([nome, nota, n]) => ({ nome, nota, n, pontos: Math.round(n / 100) }))
  const dots = grupos.flatMap((gr, g) => Array.from({ length: gr.pontos }, (_, i) => ({ g, i })))
  // embaralha a nuvem inicial de forma estável
  const ordem = dots.map((_, i) => (i * 389) % dots.length)
  let p = reduced ? 1 : 0
  function draw() {
    const [g, w, h] = fit(canvas)
    g.clearRect(0, 0, w, h)
    const cols = Math.ceil(Math.sqrt(dots.length * (w / h)))
    const s = Math.min(w / cols, h / Math.ceil(dots.length / cols))
    const gx = (w - cols * s) / 2
    const colW = w / 4, areaH = h - 90
    const s2 = Math.min(s, Math.sqrt((areaH * colW * 0.8) / grupos[0].pontos) * 0.96)
    const porLinha = Math.max(1, Math.floor((colW * 0.8) / s2))
    const junta = clamp((p - 0.18) / 0.42), foco = clamp((p - 0.68) / 0.18)
    dots.forEach((d, k) => {
      const o = ordem[k]
      const ax = gx + (o % cols) * s + s / 2, ay = Math.floor(o / cols) * s + s / 2
      const bx = d.g * colW + (colW - porLinha * s2) / 2 + (d.i % porLinha) * s2 + s2 / 2
      const by = h - 46 - Math.floor(d.i / porLinha) * s2
      const t = ease(clamp(junta * 1.5 - (o / dots.length) * 0.5))
      const tarde = d.g === 2
      g.fillStyle = `rgba(${tarde && p > 0.18 ? GOLD : STEEL},${tarde ? 1 : 1 - foco * 0.72})`
      g.beginPath()
      g.arc(ax + (bx - ax) * t, ay + (by - ay) * t, s2 * 0.36 + (s * 0.36 - s2 * 0.36) * (1 - t), 0, 7)
      g.fill()
    })
    g.textAlign = 'center'
    grupos.forEach((gr, i) => {
      const x = i * colW + colW / 2
      g.fillStyle = `rgba(232,236,244,${clamp((junta - 0.6) / 0.4)})`
      g.font = `${w < 500 ? 12 : 14}px "Space Grotesk Variable", sans-serif`
      g.fillText(gr.nome, x, h - 22)
      g.fillStyle = `rgba(154,164,184,${clamp((junta - 0.6) / 0.4)})`
      g.fillText(gr.n.toLocaleString('pt-BR'), x, h - 4)
      const topo = h - 46 - Math.ceil(gr.pontos / porLinha) * s2 - 12
      g.fillStyle = `rgba(${i === 2 ? GOLD : '232,236,244'},${foco})`
      g.font = `600 ${Math.min(40, colW * 0.24)}px "Space Grotesk Variable", sans-serif`
      g.fillText(gr.nota.toFixed(2).replace('.', ','), x, Math.max(36, topo))
    })
    const atual = p < 0.18 ? 0 : p < 0.68 ? 1 : 2
    passos.forEach((el, i) => el.classList.toggle('on', i === atual))
  }
  if (reduced) passos.forEach((el) => el.classList.add('on'))
  else ScrollTrigger.create({ trigger: root, start: 'top top', end: () => (innerWidth > 900 ? '+=120%' : '+=80%'), pin: true, scrub: true, onUpdate: (st) => { p = st.progress; draw() } })
  new ResizeObserver(draw).observe(canvas)
  document.fonts.ready.then(draw)
}

/* ---------- detalhes ---------- */
export function detalhes({ reduced }) {
  // brilho que segue o mouse nos painéis
  document.querySelectorAll('.panel, .skill').forEach((n) => n.addEventListener('pointermove', (e) => {
    const r = n.getBoundingClientRect()
    n.style.setProperty('--mx', `${e.clientX - r.left}px`)
    n.style.setProperty('--my', `${e.clientY - r.top}px`)
  }))
  if (reduced) return
  // livros: entram girando, um a um; depois flutuam e inclinam conforme o mouse
  const estante = { trigger: '.shelf', start: 'top 85%', once: true }
  gsap.from('.book', { y: 90, rotationY: -75, opacity: 0, transformPerspective: 900, duration: 1.1, stagger: 0.12, ease: 'back.out(1.4)', scrollTrigger: estante })
  gsap.to('.book img', { scale: 1.03, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: 0.3, from: 'start' } })
  document.querySelectorAll('.book').forEach((n) => {
    const capa = n.querySelector('.capa')
    n.addEventListener('pointermove', (e) => {
      const r = capa.getBoundingClientRect()
      capa.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 18}deg`)
      capa.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 14}deg`)
    })
    n.addEventListener('pointerleave', () => { capa.style.removeProperty('--rx'); capa.style.removeProperty('--ry') })
  })
  document.querySelectorAll('.sec-head h2, .contact h2').forEach((n) => {
    const split = SplitText.create(n, { type: 'words,chars', mask: 'words' })
    gsap.from(split.chars, { yPercent: 110, duration: 0.9, stagger: 0.018, ease: 'expo.out', scrollTrigger: { trigger: n, start: 'top 88%', once: true } })
  })
  document.querySelectorAll('.figures strong').forEach((n) => {
    const fim = +n.textContent.replace(/\./g, ''), o = { v: 0 }
    gsap.to(o, { v: fim, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 90%', once: true }, onUpdate: () => (n.textContent = Math.round(o.v).toLocaleString('pt-BR')) })
  })
  gsap.from('.timeline li', { x: -30, opacity: 0, duration: 0.8, stagger: 0.25, ease: 'power3.out', scrollTrigger: { trigger: '.timeline', start: 'top 85%', once: true } })
}
