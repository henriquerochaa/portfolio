// Baixa as três séries da API SGS do Banco Central e grava o resumo mensal em src/bcb.json.
// Uso: node scripts/atualizar-bcb.mjs
import { writeFileSync } from 'node:fs'

const br = (d) => d.toLocaleDateString('pt-BR', { timeZone: 'UTC' })
const hoje = new Date()

async function serie(codigo) {
  const linhas = []
  // a API limita séries diárias a 10 anos por consulta
  for (let ano = 1999; ano <= hoje.getUTCFullYear(); ano += 9) {
    const fim = new Date(Math.min(Date.UTC(ano + 8, 11, 31), hoje.getTime()))
    const url = `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${codigo}/dados?formato=json&dataInicial=01/01/${ano}&dataFinal=${br(fim)}`
    const r = await fetch(url)
    if (!r.ok) throw new Error(`série ${codigo}: HTTP ${r.status}`)
    linhas.push(...(await r.json()))
  }
  return linhas.map((l) => ({ data: l.data, mes: `${l.data.slice(6)}-${l.data.slice(3, 5)}`, valor: Number(l.valor) }))
}

const porMes = (linhas) => Map.groupBy(linhas, (l) => l.mes)
const [ptax, selic, ipca] = await Promise.all([serie(1), serie(432), serie(433)])
const dolar = porMes(ptax), juros = porMes(selic), precos = porMes(ipca)
const ipcaMeses = [...precos.keys()].sort()

const meses = []
for (const mes of ipcaMeses) {
  const i = ipcaMeses.indexOf(mes)
  if (mes < '2000-01' || !dolar.has(mes) || !juros.has(mes)) continue
  const d = dolar.get(mes)
  const acumulado = ipcaMeses.slice(i - 11, i + 1).reduce((a, m) => a * (1 + precos.get(m)[0].valor / 100), 1)
  meses.push([
    mes,
    +(d.reduce((a, l) => a + l.valor, 0) / d.length).toFixed(4), // PTAX média do mês
    juros.get(mes).at(-1).valor, // meta Selic no fim do mês
    +((acumulado - 1) * 100).toFixed(2), // IPCA em 12 meses
  ])
}
writeFileSync(new URL('../src/bcb.json', import.meta.url), JSON.stringify({ coletado: hoje.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' }), meses }))
console.log(meses.length, 'meses', meses[0], meses.at(-1))
