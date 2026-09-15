export const site = {
  name: "Alex Plyushchay",
  title: "Senior Software Engineer — Full Stack, Platform, Content Security",
  location: "Portland, OR · Remote · Open to Seattle hybrid",
  email: "A.Plyushchay@gmail.com",
  github: "https://github.com/The-Speck",
  linkedin: "https://www.linkedin.com/in/aplyushchay",
  studio: "https://specktronica.com",
  summary:
    "Senior backend engineer on Box Shield. Six years taking products to GA: Microsoft sensitivity labels, classification, information barriers, malware scanning, content recovery, and AI agent guardrails. Tech lead and steward for Shield public APIs on Java/Spring services in GCP.",
  description:
    "Senior backend engineer on Box Shield. Six years shipping content-security products to GA — MIP, classification, information barriers, malware scanning, content recovery, and AI agent guardrails.",
};

export const work = [
  {
    title: "AI Agent Guardrails",
    meta: "GA August 2026 · Box Shield",
    body: "Shipped to GA a month ahead of schedule: admin defaults, agent-enforced actions, and human approval on risky steps. Led technical integration with 6 teams. Closed a high-severity fail-open where a non-admin could weaken guardrail settings.",
  },
  {
    title: "Microsoft Information Protection",
    meta: "GA April 2021 · GCP-only July 2023",
    body: "Built the Box service that integrates MIP and took it to GA for customers representing $50M ARR. Raised MIP SDK scan throughput from ~450 to ~800 successful requests/sec, then migrated production MIP from on-prem to GCP.",
  },
  {
    title: "Content Recovery",
    meta: "Undelete APIs June 2024 · backend tech lead",
    body: "Backend tech lead (team of 6) for a new Shield product that restores deleted files and folders at enterprise scale. Shipped undelete APIs and a self-service path processing 1,000 items/min via Pub/Sub, BigQuery, and message fanout.",
  },
  {
    title: "Classification platform",
    meta: "2022–2025",
    body: "Owned Classification as a multi-year security platform: blocked public-API deletion of labels so they stay a durable control, shipped CRUD and see-vs-edit permissions APIs, and gated AI Classification and Shield Pro as enterprise SKUs.",
  },
];

export const alsoShipped = [
  "Information Barriers public API (segments, members, restrictions) for regulated collaboration controls — June 2022.",
  "Malware scanner on the production upload ingest path, with a file-size-based queue that packed 2 GB of files per pod — December 2021.",
];

export const experience = [
  {
    company: "Box Inc.",
    location: "Redwood City, California",
    roles: [
      {
        title: "Senior Software Engineer, Classification / Agent Security",
        dates: "May 2023 – Present",
        bullets: [
          "Shipped AI Agent Guardrails to GA (2026) a month ahead of schedule: admin defaults, agent-enforced actions, and human approval on risky steps. Led technical integration with 6 teams.",
          "Backend tech lead (team of 6) for Content Recovery, a new Shield product that restores deleted files and folders at enterprise scale. Shipped undelete APIs and a self-service path processing 1,000 items/min via Pub/Sub, BigQuery, and message fanout, eliminating days of manual support work per incident.",
          "Owned Classification as a multi-year security platform: made labels a durable control by blocking public-API deletion, shipped CRUD and see-vs-edit permissions APIs, and gated AI Classification and Shield Pro as enterprise SKUs.",
          "Steward for Shield’s public APIs. On-call owner with written RCAs. Operate Java Spring services on Kubernetes and GCP with Kafka, JMS, and Pub/Sub. Mentored 8 engineers.",
        ],
      },
      {
        title: "Software Engineer, Shield",
        dates: "October 2020 – May 2023",
        bullets: [
          "Built the Box service that integrates Microsoft Information Protection (MIP) and took it to GA for customers representing $50M ARR. Raised MIP SDK scan throughput from ~450 to ~800 successful requests/sec; later migrated production MIP from on-prem to GCP.",
          "Shipped the Information Barriers public API (segments, members, restrictions) for regulated collaboration controls.",
          "Shipped the malware scanner onto the production upload ingest path, and built a file-size-based queue that packed 2 GB of files per pod.",
        ],
      },
    ],
  },
  {
    company: "JPMorgan Chase",
    location: "Newark, Delaware",
    roles: [
      {
        title: "Software Engineer, Corporate Technology",
        dates: "2017 – 2020",
        bullets: [
          "Built Java Spring microservices on Cloud Foundry that applied user-defined rules to petabytes of Hadoop data via Apache Impala.",
          "Designed and published an embeddable TypeScript/React commentary component adopted firm-wide.",
        ],
      },
    ],
  },
];

export const skills = [
  "Java",
  "Spring",
  "REST",
  "OpenAPI",
  "GCP",
  "Kubernetes",
  "Kafka",
  "JMS",
  "Pub/Sub",
  "BigQuery",
  "MIP",
  "DLP",
  "React",
  "TypeScript",
];

export const education = [
  {
    school: "City College of New York",
    detail: "New York, NY · 2015 — B.E., Mechanical Engineering",
  },
  {
    school: "App Academy",
    detail: "New York, NY · 2018",
  },
];
