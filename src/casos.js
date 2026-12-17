// Estudos de caso, adaptados de content/projects/*.pt.mdx do repositório "portfolio".
const O = 'https://github.com/henriquerochaa/olist-delivery-review-pipeline/blob/main/'
const B = 'https://github.com/henriquerochaa/indicadores-bcb-pipeline/blob/main/'

export const casos = {
  olist: {
    problema: 'Como a entrega se relaciona com a nota que o cliente dá ao pedido? A pergunta é simples, mas a resposta depende de juntar pedidos e avaliações, que têm grãos diferentes, sem duplicar métricas e sem descartar em silêncio os pedidos que não se encaixam.',
    solucao: 'Um pipeline batch local leva os CSVs originais até tabelas analíticas no Postgres. Cada etapa é protegida por contratos de dados ou testes automatizados, e uma falha interrompe o fluxo antes que dados ruins cheguem ao consumo.',
    decisoes: [
      ['Contratos antes da Bronze', 'As 8 fontes têm colunas, tipos, nulabilidade, chaves e grão em YAML. IDs e CEPs são lidos como texto para preservar zeros à esquerda.'],
      ['Grão explícito', 'Alguns pedidos têm mais de uma avaliação, então elas são agregadas antes do join, para não duplicar métricas.'],
      ['Nada some em silêncio', 'Pedidos sem entrega ou sem avaliação são mantidos e classificados em faixas próprias.'],
      ['Reexecução segura', 'Repetir o mesmo batch_id substitui os artefatos do lote, sem duplicatas.'],
      ['Publicação que se recusa', 'Build parcial ou reprovado, Gold de outro lote ou mais antiga que a publicada: nada é carregado.'],
      ['Privilégio mínimo', 'A role de publicação só acessa o schema gold, e erros do driver não são impressos.'],
    ],
    legendaCodigo: 'Um case sem else: um pedido sem data estimada nunca cai em "no dia" por acidente.',
    codigo: `with reviews_by_order as (
    select order_id, avg(review_score) as average_review_score,
           count(*) as review_count
    from {{ ref('stg_order_reviews') }}
    group by order_id
)
-- ...
case
    when delivered_to_customer_at is null and order_status = 'delivered'
        then 'delivered_missing_timestamp'
    when delivered_to_customer_at is null then 'not_delivered'
    when cast(delivered_to_customer_at as date)
       > cast(estimated_delivery_at as date) then 'late'
    when cast(delivered_to_customer_at as date)
       < cast(estimated_delivery_at as date) then 'early'
    when cast(delivered_to_customer_at as date)
       = cast(estimated_delivery_at as date) then 'on_time'
end as delivery_bucket  -- sem else: NULL quebra o not_null e bloqueia o build`,
    tradeoffs: [
      'A DAG do Airflow roda em modo standalone, sem agendamento, porque o dataset é histórico. Não há CI.',
      'A Bronze lê cada CSV inteiro com Pandas; arquivos muito maiores exigiriam leitura em blocos.',
      'A publicação substitui as tabelas do schema gold, sem histórico de versões.',
      'Duas execuções simultâneas do mesmo batch_id não são coordenadas.',
      'Spark, Kafka, Iceberg e Delta Lake ficaram fora de propósito: o volume não pede.',
    ],
    resultado: 'Verificação de 07/11/2026: 54 testes pytest aprovados, Ruff e ty sem erros, 550.759 linhas na Bronze, dbt build com 29 itens aprovados e 99.441 linhas publicadas na fato. A carga no Neon levou de 5 a 9 segundos em três execuções.',
    links: [['Modelo Gold', O + 'dbt_pipeline_qualidade/models/marts/fct_delivery_reviews.sql'], ['Testes unitários do dbt', O + 'dbt_pipeline_qualidade/models/unit_tests.yml'], ['publish.py', O + 'src/projeto1_pipeline_qualidade_dados/publish.py'], ['DAG do Airflow', O + 'airflow/dags/olist_delivery_review_pipeline.py']],
  },
  bcb: {
    problema: 'Câmbio, juros e inflação são publicados em séries diárias e mensais, e o BCB pode corrigir valores de datas passadas. Uma ingestão ingênua ou recarrega tudo sempre, ou não tem como receber essas correções.',
    solucao: 'Um pipeline incremental em Python baixa três séries da API SGS, relê uma janela recente a cada execução e organiza os dados em Bronze, Silver e Gold em Parquet, com SQL no DuckDB. Nada que reprove nas verificações é publicado.',
    decisoes: [
      ['Nem todo 404 é erro', 'Só o 404 "Value(s) not found" significa sem dados novos; qualquer outro 4xx ou 5xx interrompe.'],
      ["Marca-d'água com releitura", 'A busca começa na última data conhecida menos 30 dias (90 no IPCA). Um teste cobre uma correção retroativa.'],
      ['Releitura entra como lote novo', 'A Silver é reconstruída da Bronze e fica com o lote mais recente por série e data.'],
      ['Rejeitados com motivo', 'Linhas inválidas vão para uma tabela com a linha original, a regra violada e o lote.'],
      ['A conta precisa fechar', 'Cada execução confere Bronze = Silver + rejeitadas + sobrescritas, direto dos arquivos.'],
      ['Write-audit-publish', 'Candidatas são montadas no staging, verificadas e só então trocadas, com recuperação após queda.'],
    ],
    legendaCodigo: 'O lote mais recente vence; o que sobra é o que a reconciliação conta como sobrescrito.',
    codigo: `SELECT serie, data, valor, batch_id, _ingested_at,
       row_number() OVER (
           PARTITION BY serie, data
           ORDER BY _ingested_at DESC, batch_id DESC
       ) AS rn
FROM classified
WHERE final_rule IS NULL   -- passaram nas regras de rejeição
-- Silver = rn = 1; sobrescritas = rn > 1`,
    tradeoffs: [
      'Só há nova tentativa quando a conexão falha; uma coleta agendada precisaria tratar 5xx.',
      'Correções anteriores à janela de releitura só entram com uma nova carga completa.',
      '"Sobrescritas" soma releituras idênticas e correções reais; o pipeline ainda não separa as duas.',
      'A troca usa renomeações em sequência, não um formato transacional como Iceberg ou Delta.',
      'Com cerca de 19 mil linhas, reconstruir a Silver é mais simples e determinístico que mesclar.',
    ],
    resultado: 'Execuções contra a API real em 05/11/2026: carga completa de 18.613 linhas; a incremental releu 56, que substituíram as versões anteriores. Zero rejeitadas nas duas. São 67 testes, nenhum acessa a rede.',
    links: [['silver.py', B + 'src/projeto2_indicadores_bcb/silver.py'], ['checks.py', B + 'src/projeto2_indicadores_bcb/checks.py'], ['sgs_client.py', B + 'src/projeto2_indicadores_bcb/sgs_client.py'], ['Testes de ponta a ponta', B + 'tests/test_pipeline.py'], ['Consultas SQL', 'https://github.com/henriquerochaa/indicadores-bcb-pipeline/tree/main/queries']],
  },
}
