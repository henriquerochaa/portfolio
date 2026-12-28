import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { conteudo } from './src/render.js'

// Endereço onde o site será publicado (usado na prévia de links). Troque se mudar.
const SITE = 'https://henrique-rocha.vercel.app'
const TITULO = 'Henrique Daniel da Rocha | Engenharia de Dados'
const DESCRICAO = 'Pipelines de dados que só publicam o que passa nas verificações. Python, SQL, dbt e Airflow.'

const pessoa = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Henrique Daniel da Rocha',
  url: SITE,
  description: DESCRICAO,
  affiliation: { '@type': 'CollegeOrUniversity', name: 'UniBrasil' },
  address: { '@type': 'PostalAddress', addressLocality: 'Colombo', addressRegion: 'PR', addressCountry: 'BR' },
  knowsAbout: ['Engenharia de Dados', 'Python', 'SQL', 'dbt', 'Apache Airflow'],
  sameAs: ['https://github.com/henriquerochaa', 'https://www.linkedin.com/in/henrique-daniel-rocha/'],
}

const metas = `<link rel="canonical" href="${SITE}/" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="pt_BR" />
  <meta property="og:url" content="${SITE}/" />
  <meta property="og:title" content="${TITULO}" />
  <meta property="og:description" content="${DESCRICAO}" />
  <meta property="og:image" content="${SITE}/og.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <script type="application/ld+json">${JSON.stringify(pessoa)}</script>`

const prerender = {
  name: 'prerender',
  transformIndexHtml: {
    order: 'pre',
    handler(html) {
      // o botão de currículo só existe se o PDF estiver em public/cv.pdf
      const cv = existsSync(new URL('./public/cv.pdf', import.meta.url)) ? '<a class="btn solid" href="./cv.pdf" download="Henrique-Daniel-Rocha-CV.pdf">Baixar CV (PDF)</a>' : ''
      const partes = { ...conteudo, metas, cv }
      return html.replace(/<!--@(\w+)-->/g, (_, nome) => partes[nome])
    },
  },
}

// Gera dist/index.html em um arquivo só, que abre com dois cliques.
export default defineConfig({ plugins: [prerender, viteSingleFile()] })
