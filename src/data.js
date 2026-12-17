// Fonte: README do perfil, repositório "portfolio" e READMEs dos projetos
// em github.com/henriquerochaa. Atualize aqui quando algo mudar.
export const projetos = [
  {
    id: 'olist',
    kicker: 'Batch · dados públicos da Olist',
    titulo: 'Olist Delivery Review Pipeline',
    resumo: 'Leva pedidos e avaliações do CSV bruto até tabelas analíticas no Postgres, para medir como o prazo de entrega se relaciona com a nota do cliente.',
    fatos: [
      ['Qualidade', 'Contratos YAML nas 8 fontes, 54 testes pytest e dbt build com 29 itens aprovados.'],
      ['Publicação', 'Transação única, role de privilégio mínimo e recusa de build parcial ou reprovado.'],
      ['Limitações', 'Execução manual e sem CI; cada CSV é lido inteiro em memória; full refresh.'],
    ],
    stack: ['Python', 'Pandas', 'dbt', 'DuckDB', 'Airflow', 'PostgreSQL'],
    repo: 'https://github.com/henriquerochaa/olist-delivery-review-pipeline',
    etapas: [
      ['CSVs Olist', '8 fontes', '8 arquivos públicos de e-commerce, 550.759 linhas. Os CSVs não são versionados.'],
      ['Contratos', 'YAML', 'Colunas, tipos, nulabilidade, chaves e grão de cada fonte. Uma falha bloqueia todo o resto.'],
      ['Bronze', 'Parquet', 'Um Parquet por fonte, com metadados de lote. Repetir o mesmo batch_id substitui, sem duplicar.'],
      ['Silver', 'views dbt', 'Pedidos e avaliações com tipos convertidos e só as colunas necessárias, no DuckDB.'],
      ['Gold', 'tabelas dbt', 'Uma linha por pedido, com avaliações agregadas antes do join, mais um resumo por faixa de entrega.'],
      ['Trava', 'run_results.json', 'Recusa build parcial ou reprovado, Gold de outro lote e Gold mais antiga que a publicada.'],
      ['Postgres', 'Neon', 'As duas tabelas Gold entram em uma única transação, com contagens reconciliadas.'],
    ],
  },
  {
    id: 'bcb',
    kicker: 'Incremental · API do Banco Central',
    titulo: 'BCB Indicators Pipeline',
    resumo: 'Ingere dólar PTAX, meta Selic e IPCA de forma incremental, relendo uma janela recente a cada execução e publicando só o que passa nas verificações.',
    fatos: [
      ['Reconciliação', 'A conta precisa fechar: Bronze 18.669 = Silver 18.613 + 0 rejeitadas + 56 relidas.'],
      ['Testes e CI', '67 testes sem acesso à rede; lint, tipos e testes a cada push.'],
      ['Limitações', 'Sem retry para 5xx; correções anteriores à janela exigem carga completa; sem execuções simultâneas.'],
    ],
    stack: ['Python', 'httpx', 'DuckDB', 'Parquet', 'SQL', 'GitHub Actions'],
    repo: 'https://github.com/henriquerochaa/indicadores-bcb-pipeline',
    etapas: [
      ['API SGS', 'Banco Central', 'Três séries públicas: dólar PTAX de venda, meta Selic e IPCA mensal.'],
      ['Ingestão', "marca-d'água", 'Releitura de 30 dias (90 no IPCA) para capturar revisões. Só o 404 "Value(s) not found" significa sem dados novos.'],
      ['Bronze', 'resposta crua', 'O texto devolvido pela API, com série, lote e horário. Lotes antigos ficam intactos.'],
      ['Silver', 'tipada', 'Uma linha por (série, data), vinda do lote mais recente. Inválidas vão para rejeitados com a regra violada.'],
      ['Gold', 'mensal', 'Uma linha por mês: PTAX média, variação, Selic no fim do mês, IPCA e acumulado em 12 meses.'],
      ['Verificações', 'staging', 'Schema, unicidade, faixas e reconciliação. Se algo falha, nada é publicado.'],
      ['Publicação', 'Silver + Gold', 'Trocadas juntas por renomeações com caminho de volta, com recuperação após queda.'],
    ],
  },
]

export const notas = [
  ['Antes do prazo', 4.29, 88649],
  ['No dia', 4.04, 1292],
  ['Atrasada', 2.27, 6535],
  ['Não entregue', 1.75, 2957],
  ['Entregue sem data real', 4.5, 8],
]

export const competencias = [
  ['Linguagens', ['Python', 'SQL'], []],
  ['Ingestão e processamento', ['APIs REST', 'Ingestão incremental', 'Pandas', 'DuckDB'], ['CDC']],
  ['Transformação e qualidade', ['dbt', 'ETL / ELT', 'Testes de dados', 'Modelagem por grão'], ['Modelagem dimensional', 'Data Vault', 'Great Expectations']],
  ['Orquestração', ['Apache Airflow'], []],
  ['Bancos e armazenamento', ['PostgreSQL', 'Parquet'], ['Amazon S3', 'Redshift', 'Apache Iceberg']],
  ['Cloud', [], ['AWS', 'Glue', 'Athena', 'Lambda', 'RDS', 'Terraform', 'CloudWatch']],
  ['Processamento distribuído', [], ['Apache Spark', 'Spark SQL', 'EMR', 'Kinesis']],
  ['Engenharia de Software', ['Git', 'Testes automatizados', 'GitHub Actions'], ['Django', 'Django REST Framework']],
]

export const cursos = [
  ['Introduction to Data Engineering', 'jun. 2026', 'QCYPPTBVDW11'],
  ['Source Systems, Data Ingestion, and Pipelines', 'ago. 2026', '1WFJEJ2N1XZM'],
  ['Data Storage and Queries', 'nov. 2026', 'GNUX5PC2PIGD'],
  ['Data Modeling, Transformation, and Serving', 'nov. 2026', 'R0D2EK869LCT'],
]

// [título, autoria, situação, capa em src/assets/capas]
export const livros = [
  ['Fundamentos da Engenharia de Dados', 'Joe Reis e Matt Housley', 'Lido', 'fundamentos'],
  ['Decifrando Arquiteturas de Dados', 'James Serra', 'Lido', 'arquiteturas'],
  ['Fundamentos da Qualidade de Dados', 'Barr Moses, Lior Gavish e Molly Vorwerck', 'Lido', 'qualidade'],
  ['Padrões de Design da Engenharia de Dados', 'Bartosz Konieczny', 'Lido', 'padroes'],
  ['Python para Análise de Dados', 'Wes McKinney', 'Lido', 'python'],
  ['SQL para Análise de Dados', 'Cathy Tanimura', 'Lido', 'sql'],
]
