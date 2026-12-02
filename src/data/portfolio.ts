import project1Img from '../assets/figma/project-1.png';
import project2Img from '../assets/figma/project-2.png';
import project3Img from '../assets/figma/project-3.png';
import project4Img from '../assets/figma/project-4.png';
import project5Img from '../assets/figma/project-5.png';
import type { ProjectItem, StackGroup } from '../types/portfolio';

export const PROFILE = {
  logo: 'AM.',
  eyebrow: {
    en: 'Hey, I\u2019m',
    pt: 'Ol\u00e1, eu sou',
  },
  name: 'Anthony Manoel',
  bio: {
    en: "I'm a Data Engineer based in Sorocaba, Brazil with 2+ years of experience building data pipelines in corporate environments (CNH Industrial, The Heineken Company, EM Engenharia). I enjoy creating scalable data platforms and software \u2014 from Spark SQL pipelines on Databricks unifying 130M+ rows and Medallion architectures designed from scratch to serverless AWS pipelines with S3, Glue Data Catalog, and Athena. Experienced extracting analytical models from ERP systems (SAP BW HANA) and collaborating with global teams in English.",
    pt: 'Sou Engenheiro de Dados em Sorocaba, SP, com mais de 2 anos de experi\u00eancia na constru\u00e7\u00e3o de pipelines de dados em ambientes corporativos (CNH Industrial, The Heineken Company e EM Engenharia). Projeto plataformas de dados e softwares escal\u00e1veis \u2014 de pipelines Spark SQL no Databricks unificando mais de 130 milh\u00f5es de linhas e arquiteturas Medallion criadas do zero a pipelines serverless na AWS com S3, Glue Data Catalog e Athena. Tenho experi\u00eancia na extra\u00e7\u00e3o de modelos anal\u00edticos de ERPs (SAP BW HANA) e atua\u00e7\u00e3o com equipes globais em ingl\u00eas.',
  },
  ctaLabel: {
    en: 'Say hi',
    pt: 'Diga ol\u00e1',
  },
  email: 'anthonymanoel12@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/anthonymanoel/',
  githubUrl: 'https://github.com/anthonymanoel',
  resumeUrl: {
    en: '/AnthonyManoel.pdf',
    pt: '/AnthonyManoel-PT.pdf',
  },
};

export const UI_COPY = {
  nav: {
    projects: { en: 'Projects', pt: 'Projetos' },
    resume: { en: 'Resume', pt: 'Curr\u00edculo' },
    contact: { en: 'Contact', pt: 'Contato' },
    switchToLight: { en: 'Switch to light mode', pt: 'Alternar para tema claro' },
    switchToDark: { en: 'Switch to dark mode', pt: 'Alternar para tema escuro' },
  },
  sections: {
    stacks: { en: 'stacks', pt: 'stacks' },
    featuredProjects: { en: 'Featured projects', pt: 'Projetos em destaque' },
    contact: { en: 'contact', pt: 'contato' },
  },
  contactButtons: {
    email: { en: 'Send an email', pt: 'Enviar e-mail' },
    linkedin: { en: 'LinkedIn', pt: 'LinkedIn' },
    resume: { en: 'Resume', pt: 'Curr\u00edculo' },
    github: { en: 'Github', pt: 'Github' },
  },
  detail: {
    back: { en: 'Back to portfolio', pt: 'Voltar ao portf\u00f3lio' },
    keyWork: { en: 'key work', pt: 'principais entregas' },
    architecture: { en: 'architecture', pt: 'arquitetura' },
    stack: { en: 'stack', pt: 'stack' },
    nextProject: { en: 'next project', pt: 'pr\u00f3ximo projeto' },
    notFound: { en: 'Project not found', pt: 'Projeto n\u00e3o encontrado' },
    viewDetailsAria: { en: 'View details for', pt: 'Ver detalhes de' },
  },
};

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'data-engineering',
    title: {
      en: 'Data Engineering & Processing',
      pt: 'Engenharia e Processamento de Dados',
    },
    category: {
      en: 'Core Pipeline Stack',
      pt: 'Stack Principal',
    },
    subtitle: 'Python \u00b7 PySpark \u00b7 Spark SQL \u00b7 SQL',
    items: {
      en: [
        'Python (Pandas), PySpark, Spark SQL and SQL across SQL Server, MySQL, PostgreSQL and Azure SQL.',
        'End-to-end ETL/ELT pipelines, Medallion architecture (Bronze / Silver / Gold), Data Lakes and API ingestion.',
      ],
      pt: [
        'Python (Pandas), PySpark, Spark SQL e SQL em SQL Server, MySQL, PostgreSQL e Azure SQL.',
        'Pipelines ETL/ELT ponta a ponta, arquitetura Medallion (Bronze / Silver / Gold), Data Lakes e ingest\u00e3o via APIs.',
      ],
    },
  },
  {
    id: 'cloud-platforms',
    title: {
      en: 'Cloud & Data Platforms',
      pt: 'Cloud e Plataformas de Dados',
    },
    category: {
      en: 'Cloud & FinOps',
      pt: 'Cloud e FinOps',
    },
    subtitle: 'AWS \u00b7 Databricks \u00b7 Azure',
    items: {
      en: [
        'AWS stack: Amazon S3, Athena, Glue Data Catalog, Lambda, SQS, EC2 Graviton, RDS PostgreSQL, CloudFront and SSM.',
        'Databricks (Workflows/Jobs, Spark SQL, Genie AI) and Microsoft Azure enterprise data sources.',
      ],
      pt: [
        'Stack AWS: Amazon S3, Athena, Glue Data Catalog, Lambda, SQS, EC2 Graviton, RDS PostgreSQL, CloudFront e SSM.',
        'Databricks (Workflows/Jobs, Spark SQL e Genie AI) e fontes de dados corporativas no Microsoft Azure.',
      ],
    },
  },
  {
    id: 'bi-analytics',
    title: {
      en: 'BI, Analytics & Low-Code',
      pt: 'BI, Analytics e Low-Code',
    },
    category: {
      en: 'Executive Reporting',
      pt: 'Camada Anal\u00edtica',
    },
    subtitle: 'Power BI \u00b7 QlikSense \u00b7 Power Platform',
    items: {
      en: [
        'Power BI (Dataflows, DAX, Star Schema modeling) and QlikSense dashboards for LATAM and global leadership.',
        'Power Apps and Power Automate approval workflows tightly integrated with executive Power BI reports.',
      ],
      pt: [
        'Power BI (Dataflows, DAX e modelagem Star Schema) e dashboards em QlikSense para lideran\u00e7as LATAM e globais.',
        'Fluxos de aprova\u00e7\u00e3o em Power Apps e Power Automate integrados diretamente a relat\u00f3rios executivos no Power BI.',
      ],
    },
  },
  {
    id: 'fullstack-ai',
    title: {
      en: 'Full-Stack & Applied AI',
      pt: 'Full-Stack e IA Aplicada',
    },
    category: {
      en: 'Product Architecture',
      pt: 'Arquitetura de Produto',
    },
    subtitle: '.NET 8 \u00b7 React / TypeScript \u00b7 FastAPI',
    items: {
      en: [
        '.NET 8 (Clean Architecture, CQRS, EF Core), React, TypeScript, Capacitor (iOS/Android) and Offline-First Sync (Dexie/IndexedDB).',
        'Python / FastAPI AI services (Whisper + LLM, Pydantic v2 structured outputs) and WhatsApp Business API agents.',
      ],
      pt: [
        '.NET 8 (Clean Architecture, CQRS e EF Core), React, TypeScript, Capacitor (iOS/Android) e sincroniza\u00e7\u00e3o offline-first (Dexie/IndexedDB).',
        'Servi\u00e7os de IA em Python/FastAPI (Whisper + LLM, sa\u00eddas estruturadas com Pydantic v2) e agentes com WhatsApp Business API.',
      ],
    },
  },
  {
    id: 'enterprise-governance',
    title: {
      en: 'Enterprise Systems & Governance',
      pt: 'Sistemas Corporativos e Governan\u00e7a',
    },
    category: {
      en: 'Lineage & Quality',
      pt: 'Linhagem e Qualidade',
    },
    subtitle: 'SAP BW HANA \u00b7 Bitrix24 \u00b7 Git / GitHub',
    items: {
      en: [
        'Analytical extraction from SAP BW HANA (Analysis for Office), Bitrix24 (CRM) and ERP operational support.',
        'Data lineage, metadata dictionaries, automated data quality checks, Docker Compose and Git/GitHub versioning.',
      ],
      pt: [
        'Extra\u00e7\u00e3o anal\u00edtica do SAP BW HANA (Analysis for Office), Bitrix24 (CRM) e suporte operacional a ERPs.',
        'Linhagem de dados, dicion\u00e1rio de metadados, valida\u00e7\u00e3o de qualidade, Docker Compose e versionamento em Git/GitHub.',
      ],
    },
  },
];

export const FEATURED_ITEMS: ProjectItem[] = [
  {
    slug: 'themelion',
    title: 'Themelion',
    liveUrl: '/themelion/',
    kind: { en: 'Project \u00b7 B2B SaaS + Mobile', pt: 'Projeto \u00b7 SaaS B2B + Mobile' },
    role: {
      en: 'Creator, Full-Stack Engineer & Architect',
      pt: 'Criador, Engenheiro Full-Stack e Arquiteto',
    },
    location: { en: 'Remote', pt: 'Remoto' },
    shortDescription: {
      en: 'Multi-tenant B2B SaaS and offline-first mobile app for construction sites with AI audio daily reports and cost-optimized AWS infrastructure.',
      pt: 'SaaS B2B multi-tenant e aplicativo mobile offline-first para obras, com relat\u00f3rios di\u00e1rios por \u00e1udio via IA e infraestrutura AWS otimizada.',
    },
    techStack: '.NET 8 - React/TS - PostgreSQL - AWS - FastAPI',
    tags: [
      '.NET 8',
      'Clean Architecture',
      'CQRS',
      'PostgreSQL 16',
      'React / TypeScript',
      'Capacitor',
      'AWS',
      'FastAPI',
      'Whisper + LLM',
    ],
    image: project1Img,
    gradient:
      'linear-gradient(213.84843835296deg, rgb(254, 220, 42) 0%, rgb(221, 87, 137) 48.124%, rgb(122, 44, 158) 93.593%)',
    overview: {
      en: 'End-to-end multi-tenant platform built for construction site teams, combining an offline-first mobile workflow with an AI reporting engine, triple-layer audit immutability, and a lean AWS production architecture.',
      pt: 'Plataforma multi-tenant constru\u00edda ponta a ponta para equipes de canteiro de obras, combinando fluxo mobile offline-first, motor de relat\u00f3rios com IA, imutabilidade em tr\u00eas camadas e arquitetura AWS enxuta.',
    },
    highlights: {
      en: [
        'Architected a multi-tenant platform (.NET 8, Clean Architecture, CQRS, EF Core, PostgreSQL 16; React/TypeScript + Capacitor for iOS/Android) with fail-closed tenant isolation via JWT claims, RBAC (5 roles), Argon2id, refresh-token rotation and LGPD account deletion.',
        'Deployed a cost-optimized AWS stack (~US$35\u201347/month) using EC2 Graviton + Docker Compose, RDS PostgreSQL, private S3 (pre-signed URLs, Object Lock), Lambda + SQS + DLQ for resilient webhook ingestion, CloudFront, SSM and Budgets.',
        'Built a Python/FastAPI AI service (Whisper + LLM, Pydantic v2 structured outputs) converting field audio into structured daily reports in ~4 minutes, alongside a WhatsApp Business (Meta Cloud API, HMAC-verified) agent with human approval.',
        'Implemented offline-first sync (Dexie/IndexedDB, outbox pattern, idempotent delta sync) and a triple-layer immutability model (EF Core interceptor, PL/pgSQL triggers, S3 Object Lock) with SHA-256 hashing; automated tests with xUnit, pytest and Vitest.',
      ],
      pt: [
        'Arquitetei uma plataforma multi-tenant (.NET 8, Clean Architecture, CQRS, EF Core e PostgreSQL 16; React/TypeScript + Capacitor para iOS/Android) com isolamento fail-closed por JWT claims, RBAC (5 perfis), Argon2id, rota\u00e7\u00e3o de refresh tokens e exclus\u00e3o de conta conforme a LGPD.',
        'Implantei uma infraestrutura AWS otimizada em custos (~US$ 35\u201347/m\u00eas) com EC2 Graviton + Docker Compose, RDS PostgreSQL, S3 privado (URLs pr\u00e9-assinadas e Object Lock), Lambda + SQS + DLQ para ingest\u00e3o resiliente de webhooks, CloudFront, SSM e Budgets.',
        'Desenvolvi um servi\u00e7o de IA em Python/FastAPI (Whisper + LLM e sa\u00eddas estruturadas com Pydantic v2) que converte \u00e1udios de campo em relat\u00f3rios di\u00e1rios estruturados em ~4 minutos, al\u00e9m de um agente no WhatsApp Business (Meta Cloud API, validado por HMAC) com aprova\u00e7\u00e3o humana.',
        'Implementei sincroniza\u00e7\u00e3o offline-first (Dexie/IndexedDB, outbox pattern e delta sync idempotente) e imutabilidade em tr\u00eas camadas (interceptor no EF Core, triggers PL/pgSQL e S3 Object Lock) com hash SHA-256, al\u00e9m de testes automatizados com xUnit, pytest e Vitest.',
      ],
    },
    architectureNotes: {
      en: [
        'Core platform, authentication, mobile app, AI engine and AWS infrastructure implemented.',
        'Commercial web module and App Store / Google Play review in final stage.',
      ],
      pt: [
        'Plataforma principal, autentica\u00e7\u00e3o, aplicativo mobile, motor de IA e infraestrutura AWS j\u00e1 implementados.',
        'M\u00f3dulo web comercial e publica\u00e7\u00e3o na App Store e Google Play em fase final.',
      ],
    },
    statusNote: {
      en: 'Detailed case study & architecture diagrams coming soon.',
      pt: 'Estudo de caso detalhado e diagramas de arquitetura em breve.',
    },
  },
  {
    slug: 'em-engenharia',
    title: 'EM Engenharia',
    kind: { en: 'Experience', pt: 'Experi\u00eancia' },
    role: {
      en: 'Business Data Analyst & Data Engineer',
      pt: 'Analista de Dados de Neg\u00f3cios e Engenheiro de Dados',
    },
    period: { en: 'Apr 2026 \u2013 Present', pt: 'Abr 2026 \u2013 Atual' },
    location: { en: 'Sorocaba, SP', pt: 'Sorocaba, SP' },
    shortDescription: {
      en: 'Designed a Medallion architecture from scratch and reverse-engineered undocumented rebate and commission processes into Star Schema models.',
      pt: 'Cria\u00e7\u00e3o de arquitetura Medallion do zero e engenharia reversa de processos cr\u00edticos de rebates e comiss\u00f5es em modelos Star Schema.',
    },
    techStack: 'Power BI Dataflows - Medallion - Star Schema - SQL',
    tags: [
      'Medallion Architecture',
      'Power BI Dataflows',
      'Star Schema',
      'DAX',
      'Performance Tuning',
      'Data Governance',
    ],
    image: project2Img,
    gradient:
      'linear-gradient(146.51743099470949deg, rgb(161, 255, 139) 0%, rgb(63, 147, 255) 96.834%)',
    overview: {
      en: 'Greenfield data engineering and BI initiative establishing a governed analytical foundation for an operation that previously had no centralized data infrastructure.',
      pt: 'Projeto estruturado do zero em engenharia de dados e BI para estabelecer uma base anal\u00edtica governada e escal\u00e1vel em uma opera\u00e7\u00e3o que n\u00e3o possu\u00eda infraestrutura centralizada de dados.',
    },
    highlights: {
      en: [
        'Designed a Medallion architecture (Power BI Dataflows) from scratch for an operation with no data infrastructure, creating a scalable, governed layer and eliminating silos.',
        'Reverse-engineered undocumented critical business processes (Rebates and Commissions) into clean Star Schema models with end-to-end traceability.',
        'Tuned performance on financial and commercial datasets, cutting processing overhead by 30%+.',
      ],
      pt: [
        'Projetei do zero uma arquitetura Medallion (Power BI Dataflows) para uma opera\u00e7\u00e3o sem infraestrutura de dados, criando uma camada governada, escal\u00e1vel e livre de silos.',
        'Realizei engenharia reversa de processos cr\u00edticos n\u00e3o documentados (Rebates e Comiss\u00f5es) em modelos Star Schema com rastreabilidade ponta a ponta.',
        'Otimizei a performance de datasets financeiros e comerciais, reduzindo o custo de processamento em mais de 30%.',
      ],
    },
    architectureNotes: {
      en: [
        'Bronze / Silver / Gold separation standardized ingestion, business rules and reporting layers.',
        'Traceable dimensional modeling simplified financial reconciliation and auditability.',
      ],
      pt: [
        'A separa\u00e7\u00e3o em camadas Bronze, Silver e Gold padronizou a ingest\u00e3o, as regras de neg\u00f3cio e a camada de consumo.',
        'A modelagem dimensional rastre\u00e1vel simplificou a concilia\u00e7\u00e3o financeira e a auditabilidade.',
      ],
    },
    statusNote: {
      en: 'Expanded technical deep-dive coming soon.',
      pt: 'Detalhamento t\u00e9cnico expandido em breve.',
    },
  },
  {
    slug: 'the-heineken-company',
    title: 'The Heineken Company',
    kind: { en: 'Experience', pt: 'Experi\u00eancia' },
    role: {
      en: 'Sales Data Analyst',
      pt: 'Analista de Dados Comerciais',
    },
    period: { en: 'Aug 2025 \u2013 Apr 2026', pt: 'Ago 2025 \u2013 Abr 2026' },
    location: { en: 'S\u00e3o Paulo (Remote)', pt: 'S\u00e3o Paulo (Remoto)' },
    shortDescription: {
      en: 'SAP BW HANA analytical extraction for Sell-in/Sell-out executive BI, automated Dataflows (~30h/mo saved) and Power Platform approval workflows.',
      pt: 'Extra\u00e7\u00e3o anal\u00edtica do SAP BW HANA para BI de Sell-in/Sell-out, Dataflows automatizados (~30 h/m\u00eas economizadas) e fluxos na Power Platform.',
    },
    techStack: 'SAP BW HANA - Power BI - Power Apps - Power Automate',
    tags: [
      'SAP BW HANA',
      'Analysis for Office',
      'Power BI Dataflows',
      'Power Apps',
      'Power Automate',
      'Data Lineage',
    ],
    image: project3Img,
    gradient:
      'linear-gradient(146.51743099470949deg, rgb(105, 100, 222) 2.8811%, rgb(252, 166, 233) 100%)',
    overview: {
      en: 'Enterprise commercial analytics and workflow automation supporting Sales Directors with reliable Sell-in and Sell-out visibility backed by SAP BW HANA.',
      pt: 'Analytics comercial corporativo e automa\u00e7\u00e3o de fluxos para apoiar diretores de vendas com visibilidade confi\u00e1vel de Sell-in e Sell-out a partir do SAP BW HANA.',
    },
    highlights: {
      en: [
        'Extracted analytical views from SAP BW HANA (ERP) via Analysis for Office to feed the Power BI reporting layer for Sales Directors (Sell-in/Sell-out).',
        'Replaced complex manual spreadsheets with automated Power BI Dataflows, saving ~30 hours/month.',
        'Documented the analytical environment (metadata dictionary and data lineage), reducing bottlenecks and accelerating team onboarding.',
        'Built a Power Apps + Power Automate approval workflow integrated directly with a Power BI report, supporting 50+ high-impact requests/month.',
      ],
      pt: [
        'Extra\u00ed vis\u00f5es anal\u00edticas do SAP BW HANA (ERP) via Analysis for Office para alimentar a camada de Power BI voltada a diretores comerciais (Sell-in e Sell-out).',
        'Substitu\u00ed planilhas manuais complexas por Power BI Dataflows automatizados, economizando cerca de 30 horas por m\u00eas.',
        'Documentei o ambiente anal\u00edtico (dicion\u00e1rio de metadados e linhagem de dados), reduzindo gargalos e acelerando o onboarding da equipe.',
        'Constru\u00ed um fluxo de aprova\u00e7\u00e3o em Power Apps e Power Automate integrado a um relat\u00f3rio do Power BI, atendendo mais de 50 solicita\u00e7\u00f5es de alto impacto por m\u00eas.',
      ],
    },
    architectureNotes: {
      en: [
        'Automated refresh pipelines eliminated recurring manual spreadsheet preparation.',
        'Metadata dictionary and lineage map improved governance across sales reporting.',
      ],
      pt: [
        'Os pipelines de atualiza\u00e7\u00e3o automatizada eliminaram horas de prepara\u00e7\u00e3o manual recorrente de planilhas.',
        'O dicion\u00e1rio de metadados e o mapa de linhagem elevaram a governan\u00e7a nos relat\u00f3rios comerciais.',
      ],
    },
    statusNote: {
      en: 'Expanded case study coming soon.',
      pt: 'Estudo de caso expandido em breve.',
    },
  },
  {
    slug: 'cnh-industrial',
    title: 'CNH Industrial',
    kind: { en: 'Experience', pt: 'Experi\u00eancia' },
    role: {
      en: 'Data Analyst | Data Engineer | BI',
      pt: 'Analista de Dados | Engenheiro de Dados | BI',
    },
    period: { en: 'Sep 2024 \u2013 Aug 2025', pt: 'Set 2024 \u2013 Ago 2025' },
    location: { en: 'Sorocaba, SP (Hybrid)', pt: 'Sorocaba, SP (H\u00edbrido)' },
    shortDescription: {
      en: 'Large-scale Spark SQL pipeline on Databricks unifying 130M+ rows, LATAM executive dashboards and 100%-accurate Databricks Genie AI validation.',
      pt: 'Pipeline Spark SQL em larga escala no Databricks unificando mais de 130M de linhas, dashboards LATAM/globais e valida\u00e7\u00e3o do Genie AI com 100% de acur\u00e1cia.',
    },
    techStack: 'Databricks - Spark SQL - Python - Azure - QlikSense - Power BI',
    tags: [
      'Databricks',
      'Spark SQL',
      'Workflows/Jobs',
      'Genie AI',
      'Azure',
      'QlikSense',
      'Power BI',
      'Git / GitHub',
    ],
    image: project4Img,
    gradient:
      'linear-gradient(214.3328554006324deg, rgb(51, 210, 255) 5.7256%, rgb(61, 104, 222) 54.651%, rgb(152, 69, 232) 96.754%)',
    overview: {
      en: 'Corporate data engineering and regional BI delivery across LATAM and global leadership, scaling transactional validation with Spark SQL on Databricks.',
      pt: 'Engenharia de dados corporativa e entregas de BI para lideran\u00e7as LATAM e globais, escalando valida\u00e7\u00f5es transacionais com Spark SQL no Databricks.',
    },
    highlights: {
      en: [
        'Built a large-scale pipeline unifying 3 transactional tables into one TableView with Spark SQL on Databricks (Workflows/Jobs), processing 130M+ rows and replacing a week-long manual validation with a run of a few hours.',
        'Validated calculations and ingested LATAM data from Databricks, QlikSense and Azure sources, delivering Power BI dashboards for LATAM and global leadership.',
        'Trained and validated Databricks Genie AI queries against documented business rules, reaching 100% accuracy (~20 views/day) and saving ~5 hours/week.',
        'Introduced Git/GitHub to the team to version SQL queries and Python scripts.',
      ],
      pt: [
        'Constru\u00ed um pipeline em larga escala unificando 3 tabelas transacionais em uma TableView com Spark SQL no Databricks (Workflows/Jobs), processando mais de 130 milh\u00f5es de linhas e reduzindo uma valida\u00e7\u00e3o manual de uma semana para poucas horas.',
        'Validei c\u00e1lculos e ingeri dados LATAM provenientes de Databricks, QlikSense e Azure, entregando dashboards em Power BI para lideran\u00e7as regionais e globais.',
        'Treinei e validei consultas do Databricks Genie AI com base em regras de neg\u00f3cio documentadas, atingindo 100% de precis\u00e3o (~20 consultas/dia) e economizando cerca de 5 horas por semana.',
        'Introduzi Git e GitHub na equipe para versionamento de consultas SQL e scripts Python.',
      ],
    },
    architectureNotes: {
      en: [
        'Consolidated 130M+ transactional records under scheduled Databricks Workflows.',
        'Version-controlled SQL and Python assets established collaborative engineering standards.',
      ],
      pt: [
        'A consolida\u00e7\u00e3o de mais de 130 milh\u00f5es de registros transacionais passou a rodar sob Databricks Workflows agendados.',
        'O versionamento em Git/GitHub estabeleceu padr\u00f5es colaborativos de engenharia para SQL e Python.',
      ],
    },
    statusNote: {
      en: 'Expanded pipeline breakdown coming soon.',
      pt: 'Detalhamento expandido do pipeline em breve.',
    },
  },
  {
    slug: 'unifast',
    title: 'Unifast',
    kind: { en: 'Experience', pt: 'Experi\u00eancia' },
    role: {
      en: 'Systems Analyst',
      pt: 'Analista de Sistemas',
    },
    period: { en: 'Jan 2023 \u2013 Jun 2023', pt: 'Jan 2023 \u2013 Jun 2023' },
    location: { en: 'Sorocaba, SP', pt: 'Sorocaba, SP' },
    shortDescription: {
      en: 'ERP help-desk operations, Bitrix24 CRM training, lead file cleansing/deduplication and internal operational automation.',
      pt: 'Suporte a ERP, treinamento em Bitrix24 CRM, higieniza\u00e7\u00e3o e deduplica\u00e7\u00e3o de bases de leads e automa\u00e7\u00e3o de rotinas internas.',
    },
    techStack: 'ERP Support - Bitrix24 CRM - Data Cleansing - Automation',
    tags: [
      'ERP Support',
      'Bitrix24 CRM',
      'Data Cleansing',
      'Deduplication',
      'Process Automation',
    ],
    image: project5Img,
    gradient:
      'linear-gradient(146.51743099470949deg, rgb(255, 172, 198) 2.8811%, rgb(182, 224, 245) 100%)',
    overview: {
      en: 'Systems administration and commercial data hygiene supporting ERP workflows and CRM adoption across sales and operations teams.',
      pt: 'Administra\u00e7\u00e3o de sistemas e higieniza\u00e7\u00e3o de dados comerciais para apoiar os fluxos de ERP e a ado\u00e7\u00e3o do CRM nas equipes de vendas e opera\u00e7\u00f5es.',
    },
    highlights: {
      en: [
        'Provided day-to-day ERP help-desk support and delivered Bitrix24 (CRM) training to business users.',
        'Cleaned and deduplicated commercial lead files, improving CRM data quality and downstream pipeline reliability.',
        'Automated repetitive operational routines to streamline team workflows.',
      ],
      pt: [
        'Prestei suporte de help-desk ao ERP e ministrei treinamentos em Bitrix24 (CRM) para usu\u00e1rios de neg\u00f3cio.',
        'Realizei a limpeza e a deduplica\u00e7\u00e3o de bases comerciais de leads, elevando a qualidade dos dados no CRM.',
        'Automatizei rotinas operacionais repetitivas para agilizar os fluxos internos da equipe.',
      ],
    },
    architectureNotes: {
      en: [
        'Standardized lead ingestion templates reduced duplicate records across CRM funnels.',
      ],
      pt: [
        'A padroniza\u00e7\u00e3o das planilhas de ingest\u00e3o reduziu registros duplicados nos funis do CRM.',
      ],
    },
    statusNote: {
      en: 'Expanded notes coming soon.',
      pt: 'Notas detalhadas em breve.',
    },
  },
];
