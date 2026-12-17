// O conteúdo já vem no HTML (ver render.js); aqui só entram comportamento e movimento.
import './fonts.css'
import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { createChart } from './chart.js'
import { abertura, paisagem, pedidos, detalhes } from './motion.js'

gsap.registerPlugin(ScrollTrigger)
const $ = (s) => document.querySelector(s)
const $$ = (s) => [...document.querySelectorAll(s)]
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- diagramas ---------- */
$$('.diagram').forEach((box) => {
  const botoes = [...box.querySelectorAll('.flow button')]
  const titulo = box.querySelector('.detail strong'), texto = box.querySelector('.detail p')
  const play = box.querySelector('.play')
  let timer
  function select(i) {
    botoes.forEach((b, j) => b.setAttribute('aria-pressed', i === j))
    titulo.textContent = `${i + 1}. ${botoes[i].querySelector('b').textContent}`
    texto.textContent = botoes[i].dataset.desc
  }
  // um registro percorre o pipeline; qualquer clique devolve o controle a quem visita
  const parar = () => { clearInterval(timer); timer = null; play.textContent = '▶ Acompanhar um registro' }
  const percorrer = () => {
    let i = 0
    parar(); select(0); play.textContent = '■ Parar'
    timer = setInterval(() => (++i < botoes.length ? select(i) : parar()), 1700)
  }
  play.onclick = () => (timer ? parar() : percorrer())
  botoes.forEach((b, i) => (b.onclick = () => { parar(); select(i) }))
  if (!reduced) ScrollTrigger.create({ trigger: box, start: 'top 70%', once: true, onEnter: percorrer })
})
$$('.study').forEach((d) => d.addEventListener('toggle', () => ScrollTrigger.refresh()))

$('#copiar').onclick = async (e) => {
  const b = e.currentTarget
  try {
    await navigator.clipboard.writeText('henriquedan1702@gmail.com')
    b.textContent = 'E-mail copiado ✓'
  } catch {
    b.textContent = 'Selecione o e-mail acima'
  }
  setTimeout(() => (b.textContent = 'Copiar e-mail'), 2500)
}

/* ---------- movimento ---------- */
const lenis = reduced ? null : new Lenis({ lerp: 0.1 })
lenis?.on('scroll', ScrollTrigger.update)
$$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault()
  const alvo = $(a.getAttribute('href'))
  if (a.classList.contains('skip')) alvo.focus({ preventScroll: true })
  lenis ? lenis.scrollTo(alvo) : alvo.scrollIntoView()
}))

const chart = createChart($('#bcb'))
pedidos($('#story'), { reduced })

detalhes({ reduced })
if (!reduced) {
  $$('.panel:not(.bcb), .skill, .about').forEach((n) =>
    gsap.from(n, { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: n, start: 'top 92%', once: true } }))
}

const fundo = paisagem($('#land'), { reduced })
gsap.ticker.add((time) => {
  lenis?.raf(time * 1000)
  fundo(time)
})

history.scrollRestoration = 'manual'
scrollTo(0, 0)
if (!reduced) gsap.set('.intro > *, .bcb', { opacity: 0 })
abertura({
  reduced,
  lenis,
  aoAbrir(tocou) {
    if (reduced) return
    if (tocou) $('#conteudo').focus({ preventScroll: true })
    gsap.fromTo('.intro > *', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.1, ease: 'power3.out' })
    gsap.fromTo('.bcb', { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2, ease: 'power3.out' })
    chart.percorrer()
  },
})
ScrollTrigger.sort()
ScrollTrigger.refresh()
