import type { Locale } from "@/lib/i18n";

type L = Record<Locale, string>;

export interface DiagramNode {
  id: string;
  /** centro do nó no viewBox */
  x: number;
  y: number;
  label: L;
  sub: L;
  responsibility: L;
  tone?: "default" | "accent" | "muted";
}

export interface DiagramEdge {
  from: string;
  to: string;
  kind?: "flow" | "control";
  label?: L;
}

export interface Diagram {
  viewBox: { w: number; h: number };
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  /** ordem de leitura na versão vertical (mobile) */
  order: string[];
  source: L;
}

export const NODE_W = 132;
export const NODE_H = 72;

/** Fonte: README de github.com/henriquerochaa/olist-delivery-review-pipeline */
const olist: Diagram = {
  viewBox: { w: 1120, h: 340 },
  order: ["csv", "contracts", "bronze", "silver", "gold", "gate", "neon", "airflow"],
  source: {
    pt: "Conferido com o README do repositório.",
    en: "Checked against the repository README.",
  },
  nodes: [
    {
      id: "csv",
      x: 70,
      y: 100,
      label: { pt: "CSVs Olist", en: "Olist CSVs" },
      sub: { pt: "8 fontes", en: "8 sources" },
      responsibility: {
        pt: "Dataset público de e-commerce da Olist (Kaggle): 8 arquivos e 550.759 linhas. Os CSVs não são versionados no repositório.",
        en: "Olist public e-commerce dataset (Kaggle): 8 files and 550,759 rows. The CSVs are not versioned in the repository.",
      },
      tone: "muted",
    },
    {
      id: "contracts",
      x: 232,
      y: 100,
      label: { pt: "Contratos", en: "Contracts" },
      sub: { pt: "YAML", en: "YAML" },
      responsibility: {
        pt: "Declaram colunas, tipos lógicos, nulabilidade, chaves e grão de cada fonte. Uma falha de contrato bloqueia a gravação da Bronze e todas as etapas seguintes.",
        en: "Declare columns, logical types, nullability, keys and grain for each source. A contract failure blocks the Bronze write and every later step.",
      },
    },
    {
      id: "bronze",
      x: 394,
      y: 100,
      label: { pt: "Bronze", en: "Bronze" },
      sub: { pt: "Parquet", en: "Parquet" },
      responsibility: {
        pt: "Um Parquet por fonte, com campos de origem como texto e os metadados _batch_id, _ingested_at e _source_file. Repetir o mesmo batch_id substitui o lote, sem duplicar.",
        en: "One Parquet file per source, with source fields as text plus _batch_id, _ingested_at and _source_file metadata. Re-running a batch_id replaces it without duplicates.",
      },
    },
    {
      id: "silver",
      x: 556,
      y: 100,
      label: { pt: "Silver", en: "Silver" },
      sub: { pt: "views dbt", en: "dbt views" },
      responsibility: {
        pt: "stg_orders e stg_order_reviews no DuckDB: tipos convertidos e só as colunas necessárias.",
        en: "stg_orders and stg_order_reviews in DuckDB: types cast and only the needed columns kept.",
      },
      tone: "accent",
    },
    {
      id: "gold",
      x: 718,
      y: 100,
      label: { pt: "Gold", en: "Gold" },
      sub: { pt: "tabelas dbt", en: "dbt tables" },
      responsibility: {
        pt: "fct_delivery_reviews (uma linha por pedido, avaliações agregadas antes do join) e mart_delivery_review_summary (resumo por faixa de entrega), com testes de dados e unitários.",
        en: "fct_delivery_reviews (one row per order, reviews aggregated before the join) and mart_delivery_review_summary (summary by delivery bucket), with data and unit tests.",
      },
      tone: "accent",
    },
    {
      id: "gate",
      x: 880,
      y: 100,
      label: { pt: "Trava de publicação", en: "Publish gate" },
      sub: { pt: "run_results.json", en: "run_results.json" },
      responsibility: {
        pt: "Antes de carregar, confere o run_results.json do último dbt build: precisa ser completo, sem item reprovado e do mesmo lote. A Gold não pode ser mais antiga que a última publicada.",
        en: "Before loading, it checks the run_results.json of the last dbt build: it must be complete, with no failed item and from the same batch. Gold can't be older than the last published one.",
      },
    },
    {
      id: "neon",
      x: 1042,
      y: 100,
      label: { pt: "Postgres", en: "Postgres" },
      sub: { pt: "Neon · schema gold", en: "Neon · gold schema" },
      responsibility: {
        pt: "publish_gold copia as duas tabelas Gold para o schema gold numa única transação (full refresh), com contagens reconciliadas e uma role de privilégio mínimo.",
        en: "publish_gold copies both Gold tables to the gold schema in a single transaction (full refresh), with reconciled counts and a least-privilege role.",
      },
    },
    {
      id: "airflow",
      x: 556,
      y: 270,
      label: { pt: "Airflow", en: "Airflow" },
      sub: { pt: "DAG manual", en: "manual DAG" },
      responsibility: {
        pt: "ingest_bronze → build_and_test_models → publish_gold, sem agendamento (o dataset é histórico), uma execução por vez e falha propagada.",
        en: "ingest_bronze → build_and_test_models → publish_gold, unscheduled (the dataset is historical), one run at a time, failures propagated.",
      },
      tone: "muted",
    },
  ],
  edges: [
    { from: "csv", to: "contracts" },
    { from: "contracts", to: "bronze" },
    { from: "bronze", to: "silver" },
    { from: "silver", to: "gold" },
    { from: "gold", to: "gate" },
    { from: "gate", to: "neon" },
    { from: "airflow", to: "bronze", kind: "control" },
    { from: "airflow", to: "gold", kind: "control" },
    { from: "airflow", to: "gate", kind: "control" },
  ],
};

/** Fonte: README de github.com/henriquerochaa/indicadores-bcb-pipeline */
const bcb: Diagram = {
  viewBox: { w: 1120, h: 330 },
  order: ["api", "client", "bronze", "rejected", "silver", "gold", "checks", "publish", "fail"],
  source: {
    pt: "Conferido com o README do repositório.",
    en: "Checked against the repository README.",
  },
  nodes: [
    {
      id: "api",
      x: 70,
      y: 165,
      label: { pt: "API SGS", en: "SGS API" },
      sub: { pt: "Banco Central", en: "Central Bank" },
      responsibility: {
        pt: "API pública do Banco Central: dólar PTAX de venda, meta Selic e IPCA mensal, desde o Plano Real (a Selic desde 1999).",
        en: "Central Bank public API: USD PTAX (sell), Selic target and monthly IPCA, from the Real Plan onward (Selic from 1999).",
      },
      tone: "muted",
    },
    {
      id: "client",
      x: 232,
      y: 165,
      label: { pt: "sgs_client", en: "sgs_client" },
      sub: { pt: "marca-d'água", en: "watermark" },
      responsibility: {
        pt: "Busca a partir da última data menos uma janela de releitura (30 dias; 90 no IPCA), em janelas de menos de 10 anos. Só o 404 \"Value(s) not found\" significa sem dados novos; qualquer outro erro interrompe.",
        en: "Fetches from the last known date minus a re-read window (30 days; 90 for IPCA), in windows under 10 years. Only the 404 \"Value(s) not found\" means no new data; any other error stops the run.",
      },
    },
    {
      id: "bronze",
      x: 394,
      y: 165,
      label: { pt: "Bronze", en: "Bronze" },
      sub: { pt: "resposta crua", en: "raw response" },
      responsibility: {
        pt: "O texto que a API devolveu, com serie, batch_id e _ingested_at. Lotes novos são acrescentados; os antigos ficam como estão.",
        en: "The text the API returned, plus serie, batch_id and _ingested_at. New batches are appended; old ones stay untouched.",
      },
    },
    {
      id: "silver",
      x: 556,
      y: 80,
      label: { pt: "Silver", en: "Silver" },
      sub: { pt: "candidata", en: "candidate" },
      responsibility: {
        pt: "Datas e valores tipados, uma linha por (serie, data) vinda do lote mais recente, particionada por série e ano. É reconstruída a partir da Bronze em toda execução.",
        en: "Typed dates and values, one row per (serie, date) from the latest batch, partitioned by series and year. Rebuilt from Bronze on every run.",
      },
      tone: "accent",
    },
    {
      id: "rejected",
      x: 556,
      y: 250,
      label: { pt: "Rejeitados", en: "Rejected" },
      sub: { pt: "linha + regra", en: "row + rule" },
      responsibility: {
        pt: "A linha original, a regra violada (serie_desconhecida, data_invalida, valor_nao_numerico, valor_fora_da_faixa, chave_duplicada_no_lote) e o lote de origem.",
        en: "The original row, the rule it broke (unknown series, invalid date, non-numeric value, out-of-range value, duplicate key in batch) and the source batch.",
      },
      tone: "muted",
    },
    {
      id: "gold",
      x: 718,
      y: 80,
      label: { pt: "Gold", en: "Gold" },
      sub: { pt: "candidata", en: "candidate" },
      responsibility: {
        pt: "Uma linha por mês: média da PTAX, dias com cotação, variação %, meta Selic no fim do mês, IPCA do mês e acumulado em 12 meses.",
        en: "One row per month: average PTAX, quoted days, % change, end-of-month Selic target, monthly IPCA and 12-month accumulated IPCA.",
      },
      tone: "accent",
    },
    {
      id: "checks",
      x: 880,
      y: 165,
      label: { pt: "Verificações", en: "Checks" },
      sub: { pt: "staging", en: "staging" },
      responsibility: {
        pt: "Schema, unicidade, faixas e reconciliação sobre a versão candidata. A conta precisa fechar: Bronze = Silver + rejeitadas + sobrescritas.",
        en: "Schema, uniqueness, ranges and reconciliation on the candidate version. The numbers must add up: Bronze = Silver + rejected + superseded.",
      },
    },
    {
      id: "publish",
      x: 1042,
      y: 80,
      label: { pt: "Publica", en: "Publish" },
      sub: { pt: "Silver + Gold", en: "Silver + Gold" },
      responsibility: {
        pt: "Silver e Gold são trocadas juntas por renomeações com caminho de volta. Se o processo cair no meio, a execução seguinte restaura o par anterior.",
        en: "Silver and Gold are swapped together through renames with a way back. If the process dies midway, the next run restores the previous pair.",
      },
    },
    {
      id: "fail",
      x: 1042,
      y: 250,
      label: { pt: "Nada publicado", en: "Nothing published" },
      sub: { pt: "erro", en: "error" },
      responsibility: {
        pt: "Se alguma verificação falha, o pipeline termina com erro, as camadas publicadas não mudam e a candidata fica no staging para inspeção.",
        en: "If any check fails, the run ends with an error, published layers stay unchanged and the candidate is kept in staging for inspection.",
      },
      tone: "muted",
    },
  ],
  edges: [
    { from: "api", to: "client" },
    { from: "client", to: "bronze" },
    { from: "bronze", to: "silver" },
    { from: "bronze", to: "rejected" },
    { from: "silver", to: "gold" },
    { from: "gold", to: "checks" },
    { from: "silver", to: "checks" },
    { from: "rejected", to: "checks" },
    { from: "checks", to: "publish", label: { pt: "passou", en: "pass" } },
    { from: "checks", to: "fail", kind: "control", label: { pt: "falhou", en: "fail" } },
  ],
};

export const diagrams = { olist, bcb } as const;
export type DiagramId = keyof typeof diagrams;
