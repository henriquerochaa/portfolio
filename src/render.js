// Gera o HTML do conteúdo durante o build (roda no Node, pelo vite.config.js).
// Assim robôs de busca, ATS e quem está sem JavaScript enxergam tudo.
import { projetos, competencias, cursos, livros } from './data.js'
import { casos } from './casos.js'
import dados from './bcb.json'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const map = (lista, fn) => lista.map(fn).join('')
const externo = (href, texto, cls = 'btn') => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${esc(texto)}</a>`

const NUMEROS = {
  olist: [['550.759', 'linhas na Bronze'], ['99.441', 'linhas na fato'], ['54', 'testes pytest'], ['29', 'itens no dbt build']],
  bcb: [['18.613', 'linhas na carga inicial'], ['0', 'rejeitadas'], ['389', 'meses na camada Gold'], ['67', 'testes offline']],
}

const diagrama = (p) => `<div class="diagram">
  <div class="flow">${map(p.etapas, ([nome, sub, desc], i) => `<button type="button" aria-pressed="${i === 0}" data-desc="${esc(desc)}"><b>${esc(nome)}</b><small>${esc(sub)}</small></button>`)}</div>
  <div class="detail" aria-live="polite"><strong>1. ${esc(p.etapas[0][0])}</strong><p>${esc(p.etapas[0][2])}</p></div>
  <noscript><ol class="etapas">${map(p.etapas, ([nome, , desc]) => `<li><b>${esc(nome)}:</b> ${esc(desc)}</li>`)}</ol></noscript>
  <button type="button" class="btn play">▶ Acompanhar um registro</button>
</div>`

const bloco = (titulo, corpo) => `<div class="bloco"><h4>${titulo}</h4>${corpo}</div>`
const estudo = (c) => `<details class="study"><summary>Ler estudo de caso</summary>
  ${bloco('Problema', `<p>${esc(c.problema)}</p>`)}
  ${bloco('Solução', `<p>${esc(c.solucao)}</p>`)}
  ${bloco('Decisões', `<dl class="decisions">${map(c.decisoes, ([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`)}</dl>`)}
  ${bloco('No código', `<p>${esc(c.legendaCodigo)}</p><pre tabindex="0"><code>${esc(c.codigo)}</code></pre>`)}
  ${bloco('Trade-offs', `<ul>${map(c.tradeoffs, (t) => `<li>${esc(t)}</li>`)}</ul>`)}
  ${bloco('Resultados', `<p>${esc(c.resultado)}</p>`)}
  <div class="actions">${map(c.links, ([t, href]) => externo(href, t + ' ↗'))}</div>
</details>`

export const conteudo = {
  casos: map(projetos, (p) => `<article class="panel case" id="${p.id}">
    <span class="kicker">${esc(p.kicker)}</span>
    <h3>${esc(p.titulo)}</h3>
    <p class="summary">${esc(p.resumo)}</p>
    <div class="figures">${map(NUMEROS[p.id], ([v, r]) => `<div><strong>${v}</strong><span>${r}</span></div>`)}</div>
    ${diagrama(p)}
    <dl class="facts">${map(p.fatos, ([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`)}</dl>
    <div class="case-foot"><ul class="stack">${map(p.stack, (s) => `<li>${esc(s)}</li>`)}</ul>${externo(p.repo, 'Repositório ↗')}</div>
    ${estudo(casos[p.id])}
  </article>`),
  skills: map(competencias, ([area, usadas, estudadas]) => `<div class="skill"><h3>${esc(area)}</h3><div>${map(usadas, (s) => `<span class="chip used">${esc(s)}</span> `)}${map(estudadas, (s) => `<span class="chip">${esc(s)}</span> `)}</div></div>`),
  cursos: map(cursos, ([nome, data, id]) => `<li><a href="https://coursera.org/verify/${id}" target="_blank" rel="noopener">${esc(nome)}</a><small>${esc(data)}</small></li>`),
  livros: map(livros, ([titulo, autoria, situacao, capa]) => `<li class="book"><div class="capa"><img src="/src/assets/capas/${capa}.webp" alt="Capa da edição em inglês: ${esc(titulo)}" width="300" height="394" /></div><h4>${esc(titulo)}</h4><p>${esc(autoria)}</p><span class="chip${situacao === 'Lido' ? ' used' : ''}">${esc(situacao)}</span></li>`),
  // sem JavaScript fica este resumo; com ele, chart.js substitui pelo gráfico
  bcb: (() => {
    const [mes, dolar, selic, ipca] = dados.meses.at(-1)
    const br = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    return `<p>Indicadores do Banco Central em ${mes.slice(5)}/${mes.slice(0, 4)}: dólar R$ ${br(dolar)}, Selic ${br(selic)}%, IPCA em 12 meses ${br(ipca)}%.</p>`
  })(),
}
