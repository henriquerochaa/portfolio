// Gera public/og.png (1200x630), a imagem da prévia de links.
// Uso: node scripts/gerar-og.mjs   (depois: npm run build)
import { mkdirSync, readFileSync } from 'node:fs'
import puppeteer from 'puppeteer-core'

const raiz = new URL('..', import.meta.url)
const { meses } = JSON.parse(readFileSync(new URL('src/bcb.json', raiz)))
const max = Math.max(...meses.map((m) => m[1]))
const pontos = meses.map((m, i) => `${(i / (meses.length - 1)) * 1200},${600 - (m[1] / max) * 190}`).join(' ')

mkdirSync(new URL('public', raiz), { recursive: true })
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome' })
const page = await browser.newPage()
await page.setViewport({ width: 1200, height: 630 })
await page.setContent(`<body style="margin:0;width:1200px;height:630px;background:#080b12;color:#e8ecf4;font-family:sans-serif;overflow:hidden">
  <svg width="1200" height="630" style="position:absolute;inset:0"><polyline points="${pontos}" fill="none" stroke="#e0b15c" stroke-width="3"/></svg>
  <div style="position:absolute;top:80px;left:80px">
    <div style="color:#e0b15c;font-size:24px;letter-spacing:5px">ENGENHARIA DE DADOS</div>
    <div style="font-size:66px;font-weight:700;margin:18px 0">Henrique Daniel da Rocha</div>
    <div style="font-size:31px;color:#9aa4b8;max-width:900px;line-height:1.4">Pipelines de dados que só publicam o que passa nas verificações.</div>
    <div style="font-size:25px;margin-top:22px">Python · SQL · dbt · Airflow</div>
  </div></body>`)
await page.screenshot({ path: new URL('public/og.png', raiz).pathname })
await browser.close()
console.log('public/og.png gerado')
