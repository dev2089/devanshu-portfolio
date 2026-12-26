export type PortfolioMode = "engineering" | "devrayog";

export interface ProofMetric {
  label: string;
  value: string;
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  oneLiner: string;
  headlineMetric: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  problem: string;
  architecture: string[];
  verifiedProof: ProofMetric[];
  selfAudit: string;
}

export interface DevrayogService {
  id: string;
  index: string;
  title: string;
  unit: string;
  summary: string;
  deliverables: string[];
  proofReference: {
    label: string;
    detail: string;
    url?: string;
  };
  ctaSubject: string;
  ctaLabel: string;
}

export interface DossierMilestone {
  period: string;
  title: string;
  organization: string;
  detail: string;
}

export interface CertificationItem {
  issuer: string;
  title: string;
  year: string;
}

export const IDENTITY = {
  name: "Devanshu Sharma",
  shortName: "Dev Sharma",
  location: "New Delhi & Rajasthan, India",
  tagline:
    "Defence-driven young builder using AI, software, and automation to solve real-world problems.",
  ethos: "I’m early. I’m still learning. I also ship.",
  email: "devanshu2089@gmail.com",
  socials: [
    { label: "GitHub", handle: "@dev2089", url: "https://github.com/dev2089/devanshu-portfolio" },
    { label: "Email", handle: "devanshu2089@gmail.com", url: "mailto:devanshu2089@gmail.com" },
    { label: "LinkedIn", handle: "in/dev2089", url: "mailto:devanshu2089@gmail.com" },
    { label: "YouTube", handle: "Dev Hermes (@Hermesdev8)", url: "mailto:devanshu2089@gmail.com" },
  ],
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "swavlamban-waf-ml",
    index: "01",
    title: "Swavlamban WAF-ML",
    category: "Security & ML Systems",
    year: "2026",
    oneLiner:
      "Machine-learning Web Application Firewall detecting SQLi, XSS, DDoS, and brute-force traffic with sub-10ms p95 latency.",
    headlineMetric: "152/152 tests · 4.273ms p50",
    stack: ["Python", "scikit-learn", "TensorFlow", "Flask", "Supabase"],
    problem:
      "Signature-only WAF rules miss obfuscated payloads while heavy deep-learning proxies introduce unacceptable request latency on commodity servers.",
    architecture: [
      "Deterministic 18-feature HTTP request extractor feeding an ensemble scikit-learn + TensorFlow classifier.",
      "Flask inspection gateway with structured Supabase telemetry logging for blocked payloads and anomaly scores.",
      "Automated red-team verification harness covering SQL injection, reflected/stored XSS, burst DDoS, and credential stuffing.",
    ],
    verifiedProof: [
      { label: "Release", value: "v1.0.1 Latest" },
      { label: "Pytest Suite", value: "152 / 152 passing" },
      { label: "Attack / DLP", value: "100% detection" },
      { label: "Benign FPR", value: "0.0%" },
      { label: "Latency (p50 / p95)", value: "4.273ms / 8.724ms" },
      { label: "Throughput", value: "204.0 RPS" },
    ],
    selfAudit:
      "During pre-release verification, I discovered and publicly documented a 15-vs-18 feature vector mismatch between training and inference pipelines before hardening v1.0.0 and shipping v1.0.1 with automated regression tests.",
  },
  {
    id: "universal-ad-intel-os",
    index: "02",
    title: "Universal Ad Intel OS",
    category: "Deterministic AI Tooling",
    year: "2026",
    oneLiner:
      "Zero-paid-API ad intelligence workspace running 8 deterministic analyst engines across 631 indexed creatives.",
    headlineMetric: "105/105 tests · 631 ads",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Deterministic Engines"],
    problem:
      "Performance marketers pay recurring SaaS and LLM token bills just to audit creative hooks, offer structures, and landing-page alignment across ad libraries.",
    architecture: [
      "8 local deterministic analyst engines scoring hooks, offer clarity, funnel friction, and creative patterns with zero external API keys.",
      "26 verified Next.js App Router routes and structured workspace views built for rapid creative teardown.",
      "Full automated test harness covering scoring determinism, edge-case inputs, and route integrity.",
    ],
    verifiedProof: [
      { label: "Indexed Creatives", value: "631 saved ads" },
      { label: "Analyst Engines", value: "8 deterministic" },
      { label: "Test Suite", value: "105 / 105 passing" },
      { label: "Build Routes", value: "26 / 26 clean" },
      { label: "Paid API Cost", value: "$0 / run" },
    ],
    selfAudit:
      "Hardened through a six-round multi-angle audit to eliminate non-deterministic output drift and guarantee clean production builds with zero lint or TypeScript errors.",
  },
  {
    id: "divya-freefall",
    index: "03",
    title: "DIVYA × FreeFall Android 11",
    category: "Edge Android Engineering",
    year: "2026",
    oneLiner:
      "Signed arm64 Android assistant release engineered for low-RAM Android 11 devices with 15-locale coverage.",
    headlineMetric: "127/127 tests · 15 locales",
    stack: ["Android 11", "Kotlin / Java", "arm64", "i18n (202 keys)"],
    problem:
      "Modern mobile assistants assume flagship RAM and constant cloud connectivity, crashing or stalling on budget Android 11 devices widely used across India.",
    architecture: [
      "Unified FreeFall + DIVYA build packaged as a signed arm64 APK (com.dev2089.divya, 117.59 MiB).",
      "Memory-budgeted background lifecycle designed specifically for constrained Android 11 hardware.",
      "Complete 15-locale internationalization matrix with 202 verified string keys per locale.",
    ],
    verifiedProof: [
      { label: "Release Tag", value: "v0.1.74-unified-freefall" },
      { label: "Test Suite", value: "127 / 127 passing" },
      { label: "Artifact", value: "117.59 MiB signed arm64" },
      { label: "Localization", value: "15 locales × 202 keys" },
    ],
    selfAudit:
      "Unified two parallel Android branches (DIVYA and FreeFall-Android) into a single verifiable release artifact after catching build-flavor drift on low-RAM emulators.",
  },
  {
    id: "ai-mansion-studio",
    index: "04",
    title: "AI Mansion Studio v4.6.0",
    category: "Real-Time 3D WebGL2",
    year: "2026",
    oneLiner:
      "Interactive Three.js WebGL2 3D multiverse built in pure code with zero SwiftShader runtime errors.",
    headlineMetric: "WebGL2 · 0 SwiftShader errors",
    stack: ["Three.js", "WebGL2", "Next.js", "TypeScript"],
    problem:
      "Browser-based 3D worlds frequently break on software rasterizers or low-end integrated GPUs with shader compilation errors and stalled frames.",
    architecture: [
      "Procedural Three.js WebGL2 scene graph with calibrated lighting, camera rigs, and interactive spatial zones.",
      "Defensive shader and renderer pipeline validated under headless SwiftShader as well as hardware GPUs.",
    ],
    verifiedProof: [
      { label: "Version", value: "v4.6.0" },
      { label: "Renderer", value: "Three.js WebGL2" },
      { label: "SwiftShader Errors", value: "0 runtime errors" },
      { label: "Deployment", value: "Live on Vercel" },
    ],
    selfAudit:
      "Verified headless WebGL2 stability under SwiftShader to ensure visitors without dedicated GPUs still receive a responsive 3D scene.",
  },
  {
    id: "news-pulse",
    index: "05",
    title: "News Pulse",
    category: "Full-Stack Data Pipeline",
    year: "2026",
    oneLiner:
      "End-to-end news intelligence pipeline ingesting BBC, NPR, and Guardian RSS feeds with TF-IDF story clustering.",
    headlineMetric: "Python → Postgres → Next.js",
    stack: ["Python", "TF-IDF", "Supabase Postgres", "Node/Express", "Next.js"],
    problem:
      "Tracking defence, technology, and international relations across multiple global outlets produces duplicate headlines and fragmented context.",
    architecture: [
      "Python ingestion worker polling BBC, NPR, and Guardian RSS feeds with URL deduplication and TF-IDF topic clustering.",
      "Supabase Postgres storage layer behind a Node/Express REST API.",
      "Next.js/React reader interface grouping multi-source coverage into clean topic clusters.",
    ],
    verifiedProof: [
      { label: "Sources", value: "BBC · NPR · Guardian RSS" },
      { label: "Clustering", value: "Python TF-IDF + dedup" },
      { label: "Backend", value: "Supabase + Node/Express" },
      { label: "Frontend", value: "Next.js / React" },
    ],
    selfAudit:
      "Built to mirror the exact discipline required for curating an 800-topic defence and international-affairs dataset—prioritizing deduplication accuracy over flashy feed widgets.",
  },
  {
    id: "hanovia-2",
    index: "06",
    title: "HANOVIA 2.0",
    category: "Commerce & RBAC Architecture",
    year: "2026",
    oneLiner:
      "Dual-mode retail and distributor commerce staging platform with 7-role RBAC console and Supabase migrations.",
    headlineMetric: "16 SKUs · 7-role RBAC",
    stack: ["Next.js", "Supabase SQL", "RBAC", "TypeScript"],
    problem:
      "Growing consumer brands struggle to serve direct retail buyers and wholesale distributors from a single catalog without leaking internal pricing or admin permissions.",
    architecture: [
      "Dual-mode catalog handling 16 SKUs across retail and distributor workflows.",
      "7-role Role-Based Access Control (RBAC) admin console backed by 3 versioned Supabase SQL migrations.",
      "Unit-tested pricing and role-guard logic deployed to Vercel staging.",
    ],
    verifiedProof: [
      { label: "Catalog", value: "16 structured SKUs" },
      { label: "Access Control", value: "7-role RBAC console" },
      { label: "Schema", value: "3 Supabase SQL migrations" },
      { label: "Unit Tests", value: "9 / 9 passing" },
    ],
    selfAudit:
      "Kept database schema changes strictly in reproducible SQL migrations so staging resets and permission audits stay deterministic.",
  },
];

export const DEVRAYOG_SERVICES: DevrayogService[] = [
  {
    id: "krayproof-qa",
    index: "01",
    title: "KrayProof Checkout & Revenue-Leak QA",
    unit: "KrayProof by DEVRAYOG",
    summary:
      "Live-browser 25-point mobile and desktop checkout audit for Indian D2C storefronts—documenting real DOM, cart, coupon, UPI, and COD failures before they silently drain ad spend.",
    deliverables: [
      "25-point live-browser audit across 390px mobile and 1440px desktop viewports",
      "Timestamped screenshots, DOM reproduction steps, and severity-ranked fix list (P0–P3)",
      "Async written teardown delivered directly to your inbox—zero sales calls",
    ],
    proofReference: {
      label: "Live Storefront",
      detail: "krayproof.vercel.app",
    },
    ctaSubject: "KrayProof 25-Point Checkout Audit Inquiry",
    ctaLabel: "Request async checkout teardown",
  },
  {
    id: "pure-code-video",
    index: "02",
    title: "Pure-Code 3D & 2D Video Production",
    unit: "Dev Hermes Studio (@Hermesdev8)",
    summary:
      "Zero-AI-video-model explainers, product visuals, and Shorts rendered programmatically in Blender PBR and Three.js WebGL2 at true 24–30fps with broadcast-mastered narration.",
    deliverables: [
      "True 3D Blender 3.4.1 PBR or Three.js WebGL2 camera animation (no static-image Ken Burns fakes)",
      "Frame-audited 24–30fps unique motion with speech-aligned kinetic captions",
      "Broadcast-mastered -15 LUFS audio ready for YouTube Shorts and DTC ad placements",
    ],
    proofReference: {
      label: "Published Channel",
      detail: "Dev Hermes (@Hermesdev8)",
    },
    ctaSubject: "DEVRAYOG Pure-Code 3D Video Brief",
    ctaLabel: "Send async video brief",
  },
  {
    id: "fullstack-ai-engineering",
    index: "03",
    title: "PRD-First Web & Deterministic AI Builds",
    unit: "Devrayog Setu Lab",
    summary:
      "Fast, verifiable Next.js, React, Tailwind, and Supabase builds—from storefront architecture and RBAC consoles to zero-paid-API deterministic analyst tools.",
    deliverables: [
      "Written PRD, locked design-token sheet, and real data contract before writing code",
      "Automated typecheck, lint, unit tests, and desktop/mobile visual verification before deploy",
      "Clean GitHub repository and production Vercel deployment you own outright",
    ],
    proofReference: {
      label: "Verified Build",
      detail: "Universal Ad Intel OS (105/105 tests)",
    },
    ctaSubject: "DEVRAYOG Web Engineering Scope",
    ctaLabel: "Share project scope async",
  },
];

export const DOSSIER_TIMELINE: DossierMilestone[] = [
  {
    period: "2025 — 2026",
    title: "3× NDA Written Qualifier",
    organization: "Union Public Service Commission (NDA-II 2025 · NDA-I 2026 · NDA-II 2026)",
    detail:
      "Cleared the National Defence Academy written examination three consecutive times targeting Indian Navy Permanent Commission; attended 12 SSB Bengaluru & SSB Bhopal and curated an 800-topic defence, technology, and international relations dataset.",
  },
  {
    period: "2025 — 2028",
    title: "B.Sc. (General — PCM), 2nd Year",
    organization: "Aravali P.G. College, Neem Ka Thana (PDUSU)",
    detail:
      "Sem I SGPA 7.28. Prior academic record: Class XII 86.40% (RDA Sikar, 2025) and Class X 87.17% (Eternal Life Sr. Sec. School, 2023).",
  },
  {
    period: "2023 — Present",
    title: "Community Operations, Teaching & Athletics",
    organization: "Team Chetak (Atomy India) · Independent Tutoring · Endurance",
    detail:
      "Organized web and event operations for Team Chetak (Team-Chetak-26), tutored K–10 students for 2–3 years (including Filo), certified yoga trainer, and 5 km marathon finisher.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { issuer: "Anthropic", title: "AI Fluency Framework & Foundations", year: "2026" },
  { issuer: "Anthropic", title: "Claude 101", year: "2026" },
  { issuer: "Walmart USA", title: "Advanced Software Engineering Simulation", year: "2026" },
  { issuer: "Goldman Sachs", title: "Controllers & Operations Simulations", year: "2026" },
  { issuer: "HPE", title: "Digital Sales Simulation", year: "2026" },
  { issuer: "TCS iON", title: "AI Foundation & PowerBI Workshop", year: "2026" },
];

export const STACK_GROUPS = [
  { label: "Frontend & 3D", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js / WebGL2"] },
  { label: "Backend & Data", items: ["Python", "Node / Express", "Flask", "Supabase Postgres", "SQL Migrations"] },
  { label: "ML, Edge & Media", items: ["scikit-learn", "TensorFlow", "TF-IDF", "Android 11 (arm64)", "Blender 3.4.1 PBR"] },
];
