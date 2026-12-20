// Central data file for the portfolio — replace with real content.
// All profile data below comes from Inimfonabasi Samuel Udofia's resume.

export const stack = [
  'SQL',
  'Python',
  'PySpark',
  'TypeScript',
  'JavaScript',
  'Java',
  'Databricks',
  'Delta Lake',
  'Snowflake',
  'ClickHouse',
  'Azure SQL',
  'PostgreSQL',
  'Azure Data Factory',
  'ADLS Gen2',
  'Azure Blob Storage',
  'MinIO',
  'Event Hubs',
  'AWS Glue',
  'AWS Redshift',
  'AWS Lambda',
  'AWS Athena',
  'Apache Airflow',
  'Databricks Lakeflow Jobs',
  'Docker',
  'Git/GitHub',
  'Azure DevOps',
  'CI/CD',
  'Linux',
  'Terraform',
]

export const services = [
  {
    title: 'Pipeline engineering',
    description:
      'Medallion-architecture lakehouses on Azure, AWS, Databricks, Snowflake, and ClickHouse with Airflow orchestration.',
  },
  {
    title: 'Data modeling',
    description:
      'Star-schema warehouses with incremental loading, SCD Types 1, 2, and 4, and automated data quality tests.',
  },
  {
    title: 'Orchestration & DevOps',
    description:
      'Airflow DAGs, Docker, Terraform, GitHub Actions, and Azure DevOps CI/CD for reliable data delivery.',
  },
]

export const skills = [
  {
    title: 'Languages',
    description: 'SQL, Python, PySpark, TypeScript, JavaScript, and Java.',
    items: ['SQL', 'Python', 'PySpark', 'TypeScript', 'JavaScript', 'Java'],
  },
  {
    title: 'Data Platforms & Warehousing',
    description:
      'Databricks, Delta Lake, Snowflake, ClickHouse, Azure SQL, PostgreSQL, and dbt.',
    items: [
      'Databricks',
      'Delta Lake',
      'Snowflake',
      'ClickHouse',
      'Azure SQL',
      'PostgreSQL',
      'dbt',
    ],
  },
  {
    title: 'Cloud & Storage',
    description:
      'Azure Data Factory, ADLS Gen2, Azure Blob Storage, MinIO, Event Hubs, and AWS (Glue, Redshift, Lambda, Athena).',
    items: [
      'Azure Data Factory',
      'ADLS Gen2',
      'Azure Blob Storage',
      'MinIO',
      'Event Hubs',
      'AWS Glue',
      'AWS Redshift',
      'AWS Lambda',
      'AWS Athena',
    ],
  },
  {
    title: 'Orchestration & DevOps',
    description:
      'Apache Airflow, Databricks Lakeflow Jobs, Docker, Git/GitHub, Azure DevOps, CI/CD, Linux, and Terraform.',
    items: [
      'Apache Airflow',
      'Databricks Lakeflow Jobs',
      'Docker',
      'Git/GitHub',
      'Azure DevOps',
      'CI/CD',
      'Linux',
      'Terraform',
    ],
  },
  {
    title: 'AI',
    description:
      'Working knowledge of RAG, Agentic AI, and Generative AI.',
    items: ['RAG', 'Agentic AI', 'Generative AI'],
  },
]

export const projects = [
  {
    index: '01',
    title: 'Logistics Data Pipeline',
    description:
      'End-to-end incremental pipeline using timestamp watermarks to move data from Azure SQL to Blob Storage with Azure Data Factory, then into Snowflake. Medallion (Bronze, Silver, Gold) layers modelled into a star schema with incremental dbt models and SCD Type 2.',
    tags: [
      'Azure SQL',
      'Azure Data Factory',
      'Blob Storage',
      'Snowflake',
      'dbt',
      'Airflow',
    ],
    metric: 'Medallion lakehouse',
    link: 'https://github.com/InimfonabasiUdofia/Logistics_snowflakes_datapipeline',
  },
  {
    index: '02',
    title: 'AdventureWorks Lakehouse',
    description:
      'Incremental pipeline loading PostgreSQL data into ADLS Gen2 with Azure Data Factory, ingesting raw files into Delta tables with Databricks Auto Loader and PySpark. Snowflake schema with SCD Type 1 and 2 in Lakeflow Declarative Pipelines, serving Power BI.',
    tags: [
      'PostgreSQL',
      'Azure Data Factory',
      'ADLS Gen2',
      'Databricks',
      'PySpark',
      'Delta Lake',
      'Lakeflow',
    ],
    metric: 'Lakehouse for Power BI',
    link: 'https://github.com/InimfonabasiUdofia/Adventureworks_Databricks',
  },
  {
    index: '03',
    title: 'Instacart Market Basket',
    description:
      'End-to-end Instacart Market Basket analytics platform built on a medallion data warehouse (ClickHouse + dbt) with Bronze → Silver → Gold → One Big Table layers. Includes a local RAG service, plus a Streamlit AI search app that converts natural language into validated ClickHouse SQL over Gold tables.',
    tags: [
      'ClickHouse',
      'dbt',
      'Airflow',
      'FastAPI',
      'Ollama',
      'Qdrant',
      'Streamlit',
      'PostgreSQL',
    ],
    metric: 'Medallion + RAG',
    link: 'https://github.com/InimfonabasiUdofia/RAG-Instacart-Market-Basket',
  },
]

export const experience = [
  {
    role: 'Data Engineering Intern',
    company: 'Springer Capital',
    period: 'Aug 2026 — Present',
    description:
      'Build medallion (Bronze, Silver, Gold) pipelines on ClickHouse, MinIO, and Airflow, orchestrated as scheduled DAGs. Develop Python workflows that clean, validate, and promote data across layers for 10 source tables. Built platform health-check pipelines that monitor data quality and surface failures early.',
  },
  {
    role: 'Networking & Technology Intern',
    company: 'Coquina Software Company Limited',
    period: 'Apr 2026 — Oct 2026',
    description:
      'Diagnosed and resolved network connectivity issues, documenting root causes and fixes.',
  },
  {
    role: 'Frontend Developer',
    company: 'Anita',
    period: '2022 — 2024',
    description:
      'Built responsive interfaces and reusable components in React, TypeScript, and Vite; diagnosed and fixed UI issues.',
  },
]

export const siteLinks = {
  cv: '/Inimfonabasi_Udofia_Data_Engineer_CV.docx',
  linkedin: 'https://www.linkedin.com/in/inimfonabasi-udofia-6a6246410/',
  github: 'https://github.com/InimfonabasiUdofia',
  email: 'inimfonabasi2323@gmail.com',
}

export const education = [
  {
    degree: 'B.Sc. Computer Science',
    school: 'University',
    period: '2023 - progress',
    detail: 'Computer Science degree.',
    coursework:
      'Networking, Machine Learning, Artificial Intelligence, Software Engineering, Operating Systems, Data Structures and Algorithms, Database Management Systems, Systems Analysis and Design.',
  },
  {
    degree: 'Big Data Engineering Bootcamp',
    school: 'Udemy',
    period: 'GCP and Azure Cloud',
    detail: 'Certificate in Big Data Engineering with GCP and Azure Cloud.',
  },
]

export const profile = {
  name: 'INIMFONABASI SAMUEL UDOFIA',
  role: 'Data Engineer',
  email: 'inimfonabasi2323@gmail.com',
  summary:
    'Data engineer who designs, builds and operates production-style data pipelines on Azure, AWS, Databricks, Snowflake and ClickHouse. Builds medallion-architecture lakehouses and star-schema warehouses with incremental loading, SCD Types 1, 2 and 4, automated data quality tests and Airflow orchestration. Strong in SQL, Python and PySpark, with a software engineering background in React and TypeScript.',
}
