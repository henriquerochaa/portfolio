import type { Dictionary } from "./types";

const verify = (id: string) => `https://coursera.org/verify/${id}`;

export const en: Dictionary = {
  meta: {
    title: "Henrique Daniel da Rocha | Data Engineering",
    description:
      "Portfolio of Henrique Daniel da Rocha: data pipelines built with Python, SQL, dbt, DuckDB and Airflow, grounded in software engineering practice.",
  },
  skipLink: "Skip to content",
  nav: {
    home: "Henrique Daniel da Rocha, home",
    projects: "Projects",
    about: "About",
    contact: "Contact",
    cv: "Résumé PDF",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Menu",
    switchLanguage: "Ler em português",
    languageName: "PT",
  },
  hero: {
    name: "Henrique Daniel da Rocha",
    eyebrow: "Data Engineering · Software Engineering",
    title: "Turning data into reliable systems.",
    lead: "I build data pipelines and processing solutions with Python, SQL and cloud technologies, using software engineering fundamentals to make them reliable and maintainable.",
    ctaProjects: "Explore projects",
    ctaCv: "Résumé PDF",
    ctaContact: "Contact",
    stackLabel: "Core technologies",
    stack: ["Python", "SQL", "AWS", "dbt", "Airflow"],
    credential: {
      label: "Professional certificate",
      title: "DeepLearning.AI Data Engineering · AWS",
      verify: "Verify on Coursera",
    },
    trace: {
      label: "How data moves through my pipelines",
      stages: [
        { name: "Source", note: "API or CSV, checked against a contract" },
        { name: "Bronze", note: "raw data, with batch and timestamp" },
        { name: "Silver", note: "typed, explicit grain" },
        { name: "Gold", note: "ready for analysis" },
        { name: "Checks", note: "only what passes is published" },
      ],
    },
  },
  projects: {
    eyebrow: "Projects",
    title: "Selected projects",
    lead: "Personal, open-source projects. Each one documents its architecture, decisions, tests and known limitations.",
    caseStudy: "Read the case study",
    repo: "Repository",
    items: [
      {
        slug: "olist",
        kicker: "Batch pipeline · dbt · Airflow · PostgreSQL",
        title: "Olist Delivery Review Pipeline",
        summary:
          "Takes public order, delivery and review data from raw CSV to analytical tables published in Postgres, to measure how delivery timing relates to customer review scores.",
        facts: [
          { label: "Result", text: "Late orders average 2.27 stars, versus 4.29 for orders delivered early (99,441 orders; descriptive, not causal)." },
          { label: "Quality", text: "YAML contracts for all 8 sources, 54 pytest tests and a dbt build with 29 passing checks." },
          { label: "Limitations", text: "Manual runs with no CI; each CSV is loaded fully into memory; publication is a full refresh." },
        ],
        stack: ["Python", "Pandas", "dbt", "DuckDB", "Airflow", "PostgreSQL"],
        repo: "https://github.com/henriquerochaa/olist-delivery-review-pipeline",
      },
      {
        slug: "bcb",
        kicker: "Incremental ingestion · API · validation",
        title: "BCB Indicators Pipeline",
        summary:
          "Incrementally ingests three Central Bank of Brazil series (USD PTAX, Selic target and IPCA), re-reading a recent window to capture revisions and publishing only what passes its checks.",
        facts: [
          { label: "Result", text: "Initial load of 18,613 rows, zero rejected, and 389 months of indicators in the Gold layer." },
          { label: "Revisions", text: "The numbers must reconcile: Bronze 18,669 = Silver 18,613 + 56 rows superseded by revisions." },
          { label: "Limitations", text: "No retry on 5xx responses; revisions older than the window need a full reload; no concurrent runs." },
        ],
        stack: ["Python", "httpx", "DuckDB", "Parquet", "SQL", "GitHub Actions"],
        repo: "https://github.com/henriquerochaa/indicadores-bcb-pipeline",
      },
    ],
  },
  skills: {
    eyebrow: "Skills",
    title: "Technical skills",
    lead: "Grouped by responsibility within a pipeline. The marker shows where each technology was applied in a project and what comes from study.",
    legendApplied: "Applied in a project",
    legendStudied: "Studied in courses and labs",
    statusApplied: "applied",
    statusStudied: "studied",
    groups: [
      {
        domain: "Languages",
        items: [
          { name: "Python", status: "applied" },
          { name: "SQL", status: "applied" },
        ],
        context: "The foundation of both pipelines.",
      },
      {
        domain: "Ingestion and processing",
        items: [
          { name: "REST APIs", status: "applied" },
          { name: "Pandas", status: "applied" },
          { name: "DuckDB", status: "applied" },
        ],
        context: "Central Bank SGS API; Olist CSVs validated against contracts.",
      },
      {
        domain: "Transformation and modeling",
        items: [
          { name: "dbt", status: "applied" },
          { name: "Dimensional modeling", status: "applied" },
          { name: "ETL / ELT", status: "applied" },
        ],
        context: "Silver and Gold layers in dbt, with an explicit grain per table.",
      },
      {
        domain: "Orchestration",
        items: [{ name: "Apache Airflow", status: "applied" }],
        context: "DAG ingest_bronze → build_and_test_models → publish_gold.",
      },
      {
        domain: "Databases and storage",
        items: [
          { name: "PostgreSQL", status: "applied" },
          { name: "Parquet", status: "applied" },
          { name: "Amazon S3", status: "studied" },
        ],
        context: "Publication to Postgres (Neon) with a least-privilege role.",
      },
      {
        domain: "Cloud",
        items: [{ name: "AWS", status: "studied" }],
        context: "S3, IAM, VPC, RDS, Glue, Athena and Lambda in courses and labs.",
      },
      {
        domain: "Software engineering",
        items: [
          { name: "Git", status: "applied" },
          { name: "Automated testing", status: "applied" },
          { name: "GitHub Actions", status: "applied" },
          { name: "Django", status: "studied" },
          { name: "Django REST Framework", status: "studied" },
        ],
        context: "pytest, Ruff and ty in both pipelines; CI on the BCB project.",
      },
    ],
  },
  education: {
    eyebrow: "Education",
    title: "Education and certifications",
    degree: {
      label: "Degree",
      title: "Software Engineering",
      detail: "UniBrasil · graduating in 2026",
    },
    certificate: {
      label: "Professional certificate",
      title: "DeepLearning.AI Data Engineering",
      issuer: "DeepLearning.AI and Amazon Web Services, via Coursera",
      date: "Nov 2026",
      verifyUrl: "https://coursera.org/verify/professional-cert/3I5PQUWXSZFI",
      verifyCta: "Verify certificate",
      imageAlt: "DeepLearning.AI Data Engineering professional certificate issued by Coursera to Henrique Daniel da Rocha on November 13, 2026, listing the four completed courses.",
      coursesLabel: "The 4 courses in the program",
      courses: [
        { title: "Introduction to Data Engineering", date: "Jun 2026", verifyUrl: verify("QCYPPTBVDW11") },
        { title: "Source Systems, Data Ingestion, and Pipelines", date: "Aug 2026", verifyUrl: verify("1WFJEJ2N1XZM") },
        { title: "Data Storage and Queries", date: "Nov 2026", verifyUrl: verify("GNUX5PC2PIGD") },
        { title: "Data Modeling, Transformation, and Serving", date: "Nov 2026", verifyUrl: verify("R0D2EK869LCT") },
      ],
      verify: "Verify",
    },
    experience: {
      label: "Experience",
      title: "Programming Teacher",
      org: "Systems Development vocational program · SEED-PR (Paraná State Department of Education)",
      period: "2025 – present",
      detail: "Teaching Python and Django, reviewing code with students, debugging and development best practices.",
    },
    learning: {
      label: "Currently learning",
      text: "Apache Spark, Databricks, Delta Lake and AWS analytics workloads.",
    },
    readings: { title: "Readings behind my practice", items: [] },
  },
  about: {
    eyebrow: "About",
    title: "Software engineering as the base, data as the focus.",
    paragraphs: [
      "I graduate in Software Engineering from UniBrasil in 2026. Along the way my interest narrowed to data engineering: how data arrives, how it is transformed, and what it takes for it to be reliable enough to support decisions.",
      "Since 2025 I have taught programming in a vocational Systems Development program in Paraná's public school system. Explaining code to other people sharpened the standard I bring to my own projects: prefer what is readable, tested and easy to justify.",
      "I learn by building. In my pipelines I start from the data's grain and contracts, validate before publishing, and keep the architecture proportional to the problem. Each project records what was built, its trade-offs and its known limitations.",
      "I am looking for my first role in data engineering, or a software role that works closely with data.",
    ],
    photoAlt: "Portrait of Henrique Daniel da Rocha in a black shirt, in an office with a bookshelf and monitor behind him.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk.",
    lead: "I'm open to junior data engineering opportunities and to software roles that work with data.",
    email: "Send an email",
    linkedin: "LinkedIn",
    github: "GitHub",
    cv: "Résumé PDF",
  },
  footer: { tagline: "Data Engineering · Software Engineering" },
  caseStudy: {
    back: "Back to projects",
    repo: "View repository",
    sections: "On this page",
    diagramTitle: "Pipeline architecture",
    diagramHint: "Select a stage to see what it is responsible for.",
    diagramOrchestration: "orchestrates",
    nextProject: "Next project",
  },
  external: "(opens in a new tab)",
};
