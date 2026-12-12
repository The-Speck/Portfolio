export const site = {
  name: "Alex Plyushchay",
  title: "Senior Software Engineer — Backend, Platform, Agent Security",
  location: "Portland, OR · Remote · Open to Seattle hybrid",
  email: "A.Plyushchay@gmail.com",
  github: "https://github.com/The-Speck",
  linkedin: "https://www.linkedin.com/in/aplyushchay",
  studio: "https://specktronica.com",
  summary:
    "Senior backend engineer with 8+ years building Java services, the last six on Box Shield shipping the security controls enterprises need before they buy: Microsoft sensitivity labels, classification, information barriers, malware scanning, content recovery, and now guardrails for AI agents. Tech lead who takes products to GA and runs them in production.",
  description:
    "Senior backend engineer with 8+ years building Java services. The last six on Box Shield: MIP, classification, information barriers, malware scanning, content recovery, and AI agent guardrails.",
};

export const work = [
  {
    title: "AI Agent Guardrails",
    meta: "GA August 2026 · Box Shield",
    body: "Shipped to GA a month early, unblocking $70M in enterprise AI deals: admins set defaults, agents enforce them, and risky steps need human approval. Led integration across 6 teams. Built agent-action authorization, tool permissions, prompt-injection defenses, and audit logging to a 50 ms p99 SLO, and closed a high-severity gap where guardrails could fail open or be weakened by a non-admin.",
  },
  {
    title: "Microsoft Information Protection",
    meta: "GA April 2021 · GCP-only July 2023",
    body: "Built the Box service that integrates MIP and took it to GA for customers representing $50M ARR. After Microsoft-side outages delayed labeling by hours, raised MIP SDK scan throughput from ~450 to ~800 successful requests/sec, then migrated production MIP from on-prem to GCP.",
  },
  {
    title: "Content Recovery",
    meta: "Recovery APIs June 2024 · backend tech lead",
    body: "Backend tech lead (team of 6) for a new Shield product that restores deleted files and folders at enterprise scale. Shipped recovery APIs and a self-service path processing 1,000 items/min via Pub/Sub, BigQuery, and message fanout, eliminating days of manual support work per incident.",
  },
  {
    title: "Classification platform",
    meta: "2022–2025 · 1,000 requests/sec",
    body: "Owned Classification, one of Box’s most-used features, as a multi-year security platform: made labels a durable control by blocking public-API deletion, shipped CRUD and see-vs-edit permissions APIs, and gated AI Classification and Shield Pro as enterprise SKUs.",
  },
];

export const alsoShipped = [
  "Replaced the legacy Ethical Wall with Information Barrier services and a public API (segments, members, restrictions), so regulated customers can control who collaborates with whom — June 2022.",
  "Put the malware scanner on the production upload ingest path, with a file-size-based queue that packed 2 GB of files per pod to handle mixed file sizes: fewer out-of-memory crashes, higher throughput, and lower cost — December 2021.",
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
          "Shipped AI Agent Guardrails to GA (Aug 2026) a month early, unblocking $70M in enterprise AI deals: admins set defaults, agents enforce them, and risky steps need human approval. Led integration across 6 teams.",
          "Built agent-action authorization, tool permissions, prompt-injection defenses, and audit logging, held to a 50 ms p99 evaluation SLO. Closed a high-severity gap where guardrails could fail open or be weakened by a non-admin.",
          "Backend tech lead (team of 6) for Content Recovery, a new Shield product that restores deleted files and folders at enterprise scale. Shipped recovery APIs and a self-service path processing 1,000 items/min via Pub/Sub, BigQuery, and message fanout, eliminating days of manual support work per incident.",
          "Owned Classification (one of Box’s most-used features, 1,000 requests/sec) as a multi-year security platform: made labels a durable control by blocking public-API deletion, shipped CRUD and see-vs-edit permissions APIs, and gated AI Classification and Shield Pro as enterprise SKUs.",
          "Mentored 8 engineers. Represent Shield on Box’s API Working Group and own Shield’s public APIs.",
          "On-call owner for Java/Spring services on Kubernetes and GCP (Kafka, JMS, Pub/Sub). Wrote RCAs for production incidents, including the MIP outage and auto-classification activation failures.",
        ],
      },
      {
        title: "Software Engineer, Shield",
        dates: "October 2020 – May 2023",
        bullets: [
          "Built the Box service that integrates Microsoft Information Protection (MIP) and took it to GA for customers representing $50M ARR. After Microsoft-side outages delayed labeling by hours, raised MIP SDK scan throughput from ~450 to ~800 successful requests/sec; later migrated production MIP from on-prem to GCP.",
          "Replaced the legacy Ethical Wall with Information Barrier services and a public API (segments, members, restrictions), so regulated customers can control who collaborates with whom.",
          "Put the malware scanner on the production upload ingest path, with a file-size-based queue that packed 2 GB of files per pod to handle mixed file sizes: fewer out-of-memory crashes, higher throughput, and lower cost.",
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
          "Designed and published an embeddable TypeScript/React commentary component adopted by 3 internal teams.",
        ],
      },
    ],
  },
];

export const skills = [
  "Java",
  "Spring",
  "TypeScript",
  "React",
  "GCP",
  "Kubernetes",
  "Kafka",
  "JMS",
  "Pub/Sub",
  "BigQuery",
  "REST",
  "OpenAPI",
  "AI agent guardrails",
  "Prompt-injection defense",
  "Authorization",
  "Human-in-the-loop",
  "Audit logging",
  "MIP",
  "DLP",
  "Data classification",
  "Information barriers",
  "Malware scanning",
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
