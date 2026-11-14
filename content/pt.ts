import type { Dictionary } from "./types";

const verify = (id: string) => `https://coursera.org/verify/${id}`;

export const pt: Dictionary = {
  meta: {
    title: "Henrique Daniel da Rocha | Engenharia de Dados",
    description:
      "Portfólio de Henrique Daniel da Rocha: pipelines de dados com Python, SQL, dbt, DuckDB e Airflow, construídos com fundamentos de Engenharia de Software.",
  },
  skipLink: "Pular para o conteúdo",
  nav: {
    home: "Henrique Daniel da Rocha, início",
    projects: "Projetos",
    about: "Sobre",
    contact: "Contato",
    cv: "Currículo PDF",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    menuTitle: "Menu",
    switchLanguage: "Read in English",
    languageName: "EN",
  },
  hero: {
    name: "Henrique Daniel da Rocha",
    eyebrow: "Data Engineering · Software Engineering",
    title: "Transformando dados em sistemas confiáveis.",
    lead: "Desenvolvo pipelines de dados e soluções de processamento com Python, SQL e tecnologias cloud, usando fundamentos de Engenharia de Software para construir sistemas confiáveis e sustentáveis.",
    ctaProjects: "Explorar projetos",
    ctaCv: "Currículo PDF",
    ctaContact: "Contato",
    stackLabel: "Tecnologias principais",
    stack: ["Python", "SQL", "AWS", "dbt", "Airflow"],
    credential: {
      label: "Certificado profissional",
      title: "DeepLearning.AI Data Engineering · AWS",
      verify: "Verificar na Coursera",
    },
    trace: {
      label: "Como um dado avança nos meus pipelines",
      stages: [
        { name: "Fonte", note: "API ou CSV, validado por contrato" },
        { name: "Bronze", note: "dado bruto, com lote e horário" },
        { name: "Silver", note: "tipado, grão explícito" },
        { name: "Gold", note: "pronto para análise" },
        { name: "Verificações", note: "só publica o que passa" },
      ],
    },
  },
  projects: {
    eyebrow: "Projetos",
    title: "Projetos selecionados",
    lead: "Projetos pessoais com código aberto. Cada um documenta a arquitetura, as decisões, os testes e as limitações conhecidas.",
    caseStudy: "Ver estudo de caso",
    repo: "Repositório",
    items: [
      {
        slug: "olist",
        kicker: "Pipeline batch · dbt · Airflow · PostgreSQL",
        title: "Olist Delivery Review Pipeline",
        summary:
          "Leva dados públicos de pedidos, entregas e avaliações do CSV bruto até tabelas analíticas publicadas no Postgres, para medir como o prazo de entrega se relaciona com a nota do cliente.",
        facts: [
          { label: "Resultado", text: "Pedidos atrasados têm nota média 2,27, contra 4,29 nos entregues antes do prazo (99.441 pedidos; descritivo, não causal)." },
          { label: "Qualidade", text: "Contratos YAML nas 8 fontes, 54 testes pytest e dbt build com 29 verificações aprovadas." },
          { label: "Limitações", text: "Execução manual e sem CI; cada CSV é lido inteiro em memória; publicação em full refresh." },
        ],
        stack: ["Python", "Pandas", "dbt", "DuckDB", "Airflow", "PostgreSQL"],
        repo: "https://github.com/henriquerochaa/olist-delivery-review-pipeline",
      },
      {
        slug: "bcb",
        kicker: "Ingestão incremental · API · validação",
        title: "BCB Indicators Pipeline",
        summary:
          "Ingere três séries do Banco Central (dólar PTAX, meta Selic e IPCA) de forma incremental, relendo uma janela recente para capturar revisões e publicando só o que passa nas verificações.",
        facts: [
          { label: "Resultado", text: "Carga inicial de 18.613 linhas, zero rejeitadas, e 389 meses de indicadores na camada Gold." },
          { label: "Revisões", text: "A conta precisa fechar: Bronze 18.669 = Silver 18.613 + 56 linhas sobrescritas por revisão." },
          { label: "Limitações", text: "Sem retry para respostas 5xx; revisões anteriores à janela exigem carga completa; sem execuções simultâneas." },
        ],
        stack: ["Python", "httpx", "DuckDB", "Parquet", "SQL", "GitHub Actions"],
        repo: "https://github.com/henriquerochaa/indicadores-bcb-pipeline",
      },
    ],
  },
  skills: {
    eyebrow: "Competências",
    title: "Competências técnicas",
    lead: "Agrupadas pela responsabilidade dentro de um pipeline. A marcação mostra onde cada tecnologia foi aplicada em projeto e o que vem de estudo.",
    legendApplied: "Aplicada em projeto",
    legendStudied: "Estudada em cursos e labs",
    statusApplied: "aplicada",
    statusStudied: "estudada",
    groups: [
      {
        domain: "Linguagens",
        items: [
          { name: "Python", status: "applied" },
          { name: "SQL", status: "applied" },
        ],
        context: "Base dos dois pipelines.",
      },
      {
        domain: "Ingestão e processamento",
        items: [
          { name: "APIs REST", status: "applied" },
          { name: "Pandas", status: "applied" },
          { name: "DuckDB", status: "applied" },
        ],
        context: "API SGS do Banco Central; CSVs da Olist validados por contrato.",
      },
      {
        domain: "Transformação e modelagem",
        items: [
          { name: "dbt", status: "applied" },
          { name: "Modelagem dimensional", status: "applied" },
          { name: "ETL / ELT", status: "applied" },
        ],
        context: "Camadas Silver e Gold no dbt, com grão explícito por tabela.",
      },
      {
        domain: "Orquestração",
        items: [{ name: "Apache Airflow", status: "applied" }],
        context: "DAG ingest_bronze → build_and_test_models → publish_gold.",
      },
      {
        domain: "Bancos e armazenamento",
        items: [
          { name: "PostgreSQL", status: "applied" },
          { name: "Parquet", status: "applied" },
          { name: "Amazon S3", status: "studied" },
        ],
        context: "Publicação no Postgres (Neon) com role de privilégio mínimo.",
      },
      {
        domain: "Cloud",
        items: [{ name: "AWS", status: "studied" }],
        context: "S3, IAM, VPC, RDS, Glue, Athena e Lambda em cursos e labs.",
      },
      {
        domain: "Engenharia de Software",
        items: [
          { name: "Git", status: "applied" },
          { name: "Testes automatizados", status: "applied" },
          { name: "GitHub Actions", status: "applied" },
          { name: "Django", status: "studied" },
          { name: "Django REST Framework", status: "studied" },
        ],
        context: "pytest, Ruff e ty nos dois pipelines; CI no projeto do BCB.",
      },
    ],
  },
  education: {
    eyebrow: "Formação",
    title: "Formação e certificações",
    degree: {
      label: "Graduação",
      title: "Engenharia de Software",
      detail: "UniBrasil · conclusão em 2026",
    },
    certificate: {
      label: "Certificado profissional",
      title: "DeepLearning.AI Data Engineering",
      issuer: "DeepLearning.AI e Amazon Web Services, via Coursera",
      date: "nov. 2026",
      verifyUrl: "https://coursera.org/verify/professional-cert/3I5PQUWXSZFI",
      verifyCta: "Verificar certificado",
      imageAlt: "Certificado profissional DeepLearning.AI Data Engineering emitido pela Coursera para Henrique Daniel da Rocha em 13 de novembro de 2026, com os quatro cursos concluídos.",
      coursesLabel: "Os 4 cursos da especialização",
      courses: [
        { title: "Introduction to Data Engineering", date: "jun. 2026", verifyUrl: verify("QCYPPTBVDW11") },
        { title: "Source Systems, Data Ingestion, and Pipelines", date: "ago. 2026", verifyUrl: verify("1WFJEJ2N1XZM") },
        { title: "Data Storage and Queries", date: "nov. 2026", verifyUrl: verify("GNUX5PC2PIGD") },
        { title: "Data Modeling, Transformation, and Serving", date: "nov. 2026", verifyUrl: verify("R0D2EK869LCT") },
      ],
      verify: "Verificar",
    },
    experience: {
      label: "Experiência",
      title: "Professor de Programação",
      org: "Curso Técnico em Desenvolvimento de Sistemas · SEED-PR (Secretaria da Educação do Paraná)",
      period: "2025 – atual",
      detail: "Aulas de Python e Django, revisão de código com os alunos, depuração e boas práticas de desenvolvimento.",
    },
    learning: {
      label: "Estudando agora",
      text: "Apache Spark, Databricks, Delta Lake e workloads analíticos na AWS.",
    },
    readings: { title: "Leituras que fundamentam minha prática", items: [] },
  },
  about: {
    eyebrow: "Sobre",
    title: "Engenharia de software como base, dados como foco.",
    paragraphs: [
      "Me formo em Engenharia de Software pela UniBrasil em 2026. Ao longo do curso, o interesse foi se concentrando em Engenharia de Dados: como os dados chegam, como são transformados e o que é preciso para que fiquem confiáveis o bastante para sustentar decisões.",
      "Desde 2025 dou aulas de programação no curso técnico em Desenvolvimento de Sistemas da rede estadual do Paraná. Explicar código para outras pessoas reforçou o critério que levo para os meus projetos: preferir o que é legível, testado e fácil de justificar.",
      "Aprendo construindo. Nos pipelines, começo pelo grão e pelos contratos dos dados, valido antes de publicar e mantenho a arquitetura do tamanho do problema. Cada projeto registra o que foi feito, os trade-offs e as limitações conhecidas.",
      "Procuro minha primeira posição em Engenharia de Dados, ou em uma função de software com atuação próxima a dados.",
    ],
    photoAlt: "Retrato de Henrique Daniel da Rocha, de camisa preta, em um escritório com estante e monitor ao fundo.",
  },
  contact: {
    eyebrow: "Contato",
    title: "Vamos conversar?",
    lead: "Estou aberto a oportunidades júnior em Engenharia de Dados e a funções de software com atuação em dados.",
    email: "Enviar e-mail",
    linkedin: "LinkedIn",
    github: "GitHub",
    cv: "Currículo PDF",
  },
  footer: { tagline: "Data Engineering · Software Engineering" },
  caseStudy: {
    back: "Voltar aos projetos",
    repo: "Ver repositório",
    sections: "Nesta página",
    diagramTitle: "Arquitetura do pipeline",
    diagramHint: "Selecione uma etapa para ver a responsabilidade dela.",
    diagramOrchestration: "orquestra",
    nextProject: "Próximo projeto",
  },
  external: "(abre em nova aba)",
};
