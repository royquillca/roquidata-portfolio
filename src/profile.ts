export const site = {
  name: "Roy Quillca",
  domain: "roquidata.com",
  url: "https://roquidata.com",
  cv: { es: "/cv/roy-quillca-de.pdf", en: "/en/resume/roy-quillca-de.pdf" },
  project: "https://github.com/royquillca/commerceflow",
};

export const showFreelance = process.env.PORTFOLIO_ENABLE_FREELANCE !== "false";

export const experience = [
  {
    company: "BBVA Perú",
    role: "Data Engineer",
    period: "Sept. 2025 – Ago. 2026",
    summary: "Pipelines para campañas y riesgo, y migración de procesos a AWS.",
    details: [
      "Desarrollé más de 10 pipelines ETL de punta a punta para automatizar procesos que alimentaban el motor de campañas y riesgo.",
      "Procesé con PySpark datos de más de 30 millones de usuarios y calculé más de 20 indicadores. El flujo mensual para personas naturales incluía más de 40 jobs y reglas de calidad.",
      "Migré más de 200 jobs desde Datio a AWS, validé los datos con Amazon Athena y participé en el traspaso al equipo de Reliability.",
    ],
  },
  {
    company: "Indra",
    role: "Data Developer",
    period: "Oct. 2024 – Ago. 2025",
    summary: "Diseño funcional del pipeline de campañas e ingestas de datos IFRS 9.",
    details: [
      "Convertí requerimientos de usuarios internos en especificaciones para el pipeline de campañas.",
      "Validé esquemas y metadatos con el equipo de Data Modeling y corregí fallos en las ingestas de cinco tablas IFRS 9.",
    ],
  },
  {
    company: "Arkho · Proyecto Ripley",
    role: "AWS Data Engineer",
    period: "Jul. 2024 – Sept. 2024",
    summary: "Transformaciones reutilizables en Python y PySpark para procesos ETL.",
    details: [
      "Desarrollé una librería de transformaciones en Python y PySpark para procesos de integración de datos.",
      "Migré más de cinco procesos ETL de DynamicFrame a DataFrame de PySpark y mejoré en un 25 % su velocidad de ejecución.",
    ],
  },
  {
    company: "Neoris · Proyecto BBVA Datio",
    role: "Data Engineer Analyst",
    period: "Jul. 2023 – Jun. 2024",
    summary: "Optimización de transformaciones PySpark y ajustes de jobs en Control-M.",
    details: [
      "Reduje el tiempo de ejecución de una transformación de Focus Finanzas de 2 h a 1 h 20 min.",
      "Implementé componentes DataX para transferencias de datos y ajusté más de 20 jobs de ingesta y transformación en Control-M para Cobranzas.",
      "Colaboré con Reliability en la certificación del traspaso de tres ingestas ETL a soporte de producción.",
    ],
  },
];

export const experienceContext = [
  {
    metrics: [
      { value: "200+", es: "jobs migrados a AWS", en: "jobs migrated to AWS" },
      { value: "30 M+", es: "usuarios procesados", en: "users in processed datasets" },
      { value: "10+", es: "pipelines ETL", en: "ETL pipelines" },
    ],
    facts: [
      { es: "Cloud y plataforma", en: "Cloud & platform", value: "AWS · Datio" },
      { es: "Framework principal", en: "Main framework", value: "PySpark" },
      { es: "Herramientas", en: "Tools", value: "Amazon Athena" },
    ],
  },
  {
    metrics: [{ value: "5", es: "tablas IFRS 9 con fallos de ingesta corregidos", en: "IFRS 9 tables with ingestion failures fixed" }],
    facts: [
      { es: "Área de trabajo", en: "Focus", value: "Data Modeling · IFRS 9" },
      { es: "Especialidad", en: "Specialty", value: { es: "Esquemas, metadatos e ingesta", en: "Schemas, metadata & ingestion" } },
    ],
  },
  {
    metrics: [
      { value: "25 %", es: "mejora en velocidad de ejecución", en: "improvement in execution speed" },
      { value: "5+", es: "procesos ETL migrados", en: "ETL processes migrated" },
    ],
    facts: [
      { es: "Cloud", en: "Cloud", value: "AWS" },
      { es: "Framework principal", en: "Main framework", value: "PySpark" },
      { es: "Lenguaje y APIs", en: "Language & APIs", value: "Python · DynamicFrame · DataFrame" },
    ],
  },
  {
    metrics: [
      { value: "2 h → 1 h 20", es: "tiempo de una transformación", en: "transformation runtime" },
      { value: "20+", es: "jobs ajustados", en: "jobs tuned" },
      { value: "3", es: "ingestas ETL certificadas para soporte", en: "ETL ingestions certified for support" },
    ],
    facts: [
      { es: "Plataforma", en: "Platform", value: "BBVA Datio" },
      { es: "Framework principal", en: "Main framework", value: "PySpark" },
      { es: "Herramientas", en: "Tools", value: "Control-M · DataX" },
    ],
  },
];

export const skills = [
  ["Procesamiento", "Python, SQL, PySpark, Apache Spark, ETL/ELT batch, Parquet y calidad de datos"],
  ["AWS en producción", "AWS Glue, Amazon S3, Amazon Athena y Amazon CloudWatch"],
  ["Orquestación", "Step Functions y Control-M"],
  ["Desarrollo y proyectos", "Git, Docker, Terraform, Aurora PostgreSQL, AWS Lambda, IAM y EventBridge Scheduler"],
];

export const commerceFlow = {
  name: "CommerceFlow",
  path: "/proyectos/commerceflow" as const,
  description: "Pipeline batch de comercio electrónico en AWS. Convierte datos transaccionales de Aurora PostgreSQL en tablas analíticas en Amazon S3.",
  descriptionEn: "An AWS batch pipeline that turns transactional e-commerce data from Aurora PostgreSQL into analytics-ready tables in Amazon S3.",
  stack: ["AWS Glue", "PySpark", "Amazon S3", "Terraform"],
  results: [
    ["32 500", "filas validadas en Gold"],
    ["≈ 13 min", "tiempo de ejecución"],
    ["≈ USD 4", "gasto del laboratorio"],
  ],
};

export const englishExperience = [
  {
    company: "BBVA Peru", period: "Sep 2025 – Aug 2026",
    summary: "Campaign and risk pipelines and workload migrations to AWS.",
    details: [
      "Built more than 10 end-to-end ETL pipelines to automate processes feeding the campaign and risk engine.",
      "Processed data from more than 30 million users with PySpark and calculated over 20 indicators. The monthly retail customer workflow included over 40 jobs and data quality rules.",
      "Migrated more than 200 jobs from Datio to AWS, validated the data with Amazon Athena, and helped hand the workflow over to the Reliability team.",
    ],
  },
  {
    company: "Indra", period: "Oct 2024 – Aug 2025",
    summary: "Functional design for a campaign pipeline and IFRS 9 data ingestion.",
    details: [
      "Translated internal user requirements into specifications for the campaign pipeline.",
      "Validated schemas and metadata with Data Modeling and fixed ingestion failures in five IFRS 9 tables.",
    ],
  },
  {
    company: "Arkho · Ripley project", period: "Jul 2024 – Sep 2024",
    summary: "Reusable Python and PySpark transformations for ETL.",
    details: [
      "Developed a Python and PySpark transformation library for data integration.",
      "Migrated more than five ETL processes from DynamicFrame to PySpark DataFrame and improved execution speed by 25%.",
    ],
  },
  {
    company: "Neoris · BBVA Datio project", period: "Jul 2023 – Jun 2024",
    summary: "PySpark transformation optimization and Control-M job tuning.",
    details: [
      "Reduced the runtime of a Focus Finanzas transformation from 2 hours to 1 hour 20 minutes.",
      "Implemented DataX components for data transfers and tuned over 20 Control-M ingestion and transformation jobs for Collections.",
      "Helped Reliability certify the handover of three ETL ingestions to production support.",
    ],
  },
];

export const englishSkills = [
  ["Processing", "Python, SQL, PySpark, Apache Spark, batch ETL/ELT, Parquet, and data quality"],
  ["AWS in production", "AWS Glue, Amazon S3, Amazon Athena, and Amazon CloudWatch"],
  ["Orchestration", "Step Functions and Control-M"],
  ["Development and projects", "Git, Docker, Terraform, Aurora PostgreSQL, AWS Lambda, IAM, and EventBridge Scheduler"],
];

export const projectExamples = [
  {
    name: { es: "Monitoreo de calidad", en: "Data quality monitoring" },
    description: { es: "Diseño de controles para detectar duplicados, nulos y retrasos en un pipeline batch.", en: "Designing checks for duplicates, nulls, and late arrivals in a batch pipeline." },
    detail: { es: "Separa registros inválidos antes de publicar en Gold y resume los errores por lote para facilitar el diagnóstico.", en: "Quarantine invalid records before publishing to Gold and summarize errors by batch to simplify troubleshooting." },
    stack: ["PySpark", "SQL", "CloudWatch"],
  },
  {
    name: { es: "Ingesta de eventos", en: "Event ingestion" },
    description: { es: "Diseño de una ingesta incremental de eventos desde una cola hacia Amazon S3.", en: "Designing incremental event ingestion from a queue into Amazon S3." },
    detail: { es: "Usa identificadores de evento para deduplicar reintentos y particiones por fecha para consultar los datos.", en: "Use event IDs to deduplicate retries and date-based partitions to query the data." },
    stack: ["Amazon SQS", "AWS Lambda", "Amazon S3"],
  },
];
