export type AudienceMode = "engineering" | "devrayog";
export type ThemeMode = "dark" | "light";
export type MaterialMode = "titanium" | "glass";
export type FreqMode = 528 | 432;

export type StationCategory =
  | "security"
  | "product"
  | "devrayog"
  | "media"
  | "credentials";

export type MonumentKind =
  | "firewall-arch"
  | "prism-obelisk"
  | "dual-monolith"
  | "glass-dome"
  | "radar-dishes"
  | "luxury-plinth"
  | "qa-gate"
  | "cinema-spire"
  | "tactical-tower"
  | "relay-hub"
  | "mech-console"
  | "naval-compass";

export interface StationMetric {
  label: string;
  value: string;
}

export interface PortfolioStation {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  category: StationCategory;
  audienceFocus: AudienceMode | "both";
  tagline: string;
  summary: string;
  problem: string;
  built: string;
  whatBroke: string;
  howFixed: string;
  stack: string[];
  metrics: StationMetric[];
  githubUrl?: string;
  liveUrl?: string;
  monument: MonumentKind;
  position: [number, number];
  accentHex: string;
}

export const SSC_STUDY_MODES = [
  "NEW",
  "REVISION",
  "RETEST",
  "MISTAKE CORRECTION",
  "TIMED PRACTICE",
  "MIXED PRACTICE",
  "TIMED MOCK",
] as const;

export const PROFILE = {
  name: "Devanshu Sharma",
  handle: "dev2089",
  email: "devanshu2089@gmail.com",
  github: "https://github.com/dev2089",
  linkedin: "https://in.linkedin.com/in/dev2089",
  youtube: "https://www.youtube.com/@Hermesdev8",
  instagram: "https://instagram.com/behonest2089",
  locations: "New Delhi & Neem Ka Thana, Rajasthan",
  headlineEngineering:
    "AI Systems Builder · Application Security & Android Engineering · 3× NDA Written Qualifier",
  headlineDevrayog:
    "DEVRAYOG Studio · Live-Browser D2C Checkout QA, Full-Stack Commerce & Autonomous Workflow Systems",
  motto: "I'm early. I'm still learning. I also ship.",
  backbone: "Build → test → audit → prove → improve.",
};

export const STATIONS: PortfolioStation[] = [
  {
    id: "waf-ml",
    code: "ST-01",
    title: "Swavlamban WAF-ML",
    shortTitle: "WAF-ML",
    category: "security",
    audienceFocus: "engineering",
    tagline: "ML Web Application Firewall & DLP Engine (v1.0.1)",
    summary:
      "Hybrid signature + machine-learning firewall engineered for the Indian Navy Swavlamban Innovathon track, classifying SQLi, XSS, DDoS, brute-force, and sensitive DLP leaks at sub-10ms p95 latency.",
    problem:
      "Traditional regex WAFs miss obfuscated payloads while heavy deep-learning firewalls blow past real-time latency budgets.",
    built:
      "Flask + scikit-learn + TensorFlow hybrid inspection pipeline with deterministic rule guards, telemetry benchmarks, and automated red-team test suites.",
    whatBroke:
      "Publicly self-audited an earlier build where model training expected 15 features while live request extraction produced 18 — causing silent feature drift.",
    howFixed:
      "Locked a unified 18-feature schema with strict contract tests (PR #6 & PR #7), reaching 152/152 passing pytest checks and 0% benign false positives across the 20/20 red-team & DLP suite.",
    stack: ["Python", "scikit-learn", "TensorFlow", "Flask", "pytest"],
    metrics: [
      { label: "Pytest Suite", value: "152/152" },
      { label: "p50 / p95", value: "4.27ms / 8.72ms" },
      { label: "Throughput", value: "204.0 RPS" },
      { label: "Red-Team / FPR", value: "20/20 (0% FPR)" },
    ],
    githubUrl: "https://github.com/dev2089/swavlamban-waf-ml",
    monument: "firewall-arch",
    position: [0, -24],
    accentHex: "#38bdf8",
  },
  {
    id: "ad-intel",
    code: "ST-02",
    title: "Universal Ad Intel OS",
    shortTitle: "Ad Intel OS",
    category: "security",
    audienceFocus: "both",
    tagline: "Zero-Paid-API Competitive Ad Intelligence Workbench",
    summary:
      "Full-stack ad library intelligence OS indexing 631 saved ads across 8 deterministic zero-paid-API analyst engines for hook scoring, angle clustering, and creative teardowns.",
    problem:
      "Growth teams pay hundreds per month for brittle ad spy tools locked behind recurring API quotas.",
    built:
      "Next.js production workspace with 26 verified routes, deterministic creative classifiers, funnel analyzers, and automated CI unit verification.",
    whatBroke:
      "A React hook signature mismatch during the v14.6 merge broke a production build step before release.",
    howFixed:
      "Isolated and patched the hook signature (commit 476c9d2), re-ran all 105/105 tests and 26/26 production build routes to green on Vercel.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Deterministic NLP"],
    metrics: [
      { label: "Indexed Ads", value: "631" },
      { label: "Analyst Engines", value: "8 (Zero API $)" },
      { label: "Test Suite", value: "105/105" },
      { label: "Clean Routes", value: "26/26" },
    ],
    githubUrl: "https://github.com/dev2089/ad-intel-os",
    liveUrl: "https://ad-intel-os.vercel.app/",
    monument: "prism-obelisk",
    position: [15, -20],
    accentHex: "#818cf8",
  },
  {
    id: "krayproof",
    code: "ST-03",
    title: "KrayProof by DEVRAYOG",
    shortTitle: "KrayProof QA",
    category: "devrayog",
    audienceFocus: "devrayog",
    tagline: "Live-Browser Indian D2C Checkout & Revenue-Leak QA",
    summary:
      "DEVRAYOG's active D2C revenue-leak auditing service: live mobile and desktop browser inspection across 25 checkout failure points—UPI/COD friction, pincode checks, coupon bugs, and mobile layout breaks.",
    problem:
      "D2C brands spend heavily on Meta ads only to lose high-intent buyers silently to broken mobile carts, UPI handoff glitches, and hidden fees.",
    built:
      "25-point live-browser QA matrix, proof-first async Loom/screenshot breakdown workflow, and Sheets CRM tracking—100% async, custom scoped per brand with zero public pricing.",
    whatBroke:
      "Early cold outreach focused on generic promises instead of immediate visual proof, depressing founder response rates.",
    howFixed:
      "Pivoted to proof-first async teardowns showing verified live-browser bugs up front before pitching any remediation scope.",
    stack: ["Live Browser QA", "Mobile Checkout", "UPI/COD Flows", "Async Ops"],
    metrics: [
      { label: "Audit Matrix", value: "25 Checkpoints" },
      { label: "Channels", value: "Mobile + Desktop" },
      { label: "Delivery", value: "100% Async" },
      { label: "Pricing", value: "Private Scope" },
    ],
    monument: "qa-gate",
    position: [24, -8],
    accentHex: "#f59e0b",
  },
  {
    id: "divya",
    code: "ST-04",
    title: "DIVYA × FreeFall Android 11",
    shortTitle: "DIVYA Android",
    category: "product",
    audienceFocus: "engineering",
    tagline: "Offline-First Multilingual Android 11 arm64 Build (v0.1.74)",
    summary:
      "Production-signed arm64 Android application (com.dev2089.divya, v0.1.74) built with strict localization parity across 15 locales including Urdu and Arabic RTL layouts.",
    problem:
      "Offline utility apps frequently break RTL mirroring, miss translation keys across locales, or fail clean arm64 release signing.",
    built:
      "Unified Android 11 arm64 release pipeline with automated 15×202 key-parity validation, 127/127 passing unit tests, and signed 117.59 MiB APK packaging.",
    whatBroke:
      "RTL mirroring and missing locale strings silently surfaced on non-English Android viewports during early builds.",
    howFixed:
      "Enforced automated 15×202 locale key-parity tests and full RTL layout verification across 9 audit rounds before signing v0.1.74.",
    stack: ["Android 11", "Kotlin / Java", "arm64-v8a", "i18n / RTL", "Unit Tests"],
    metrics: [
      { label: "Release", value: "v0.1.74" },
      { label: "Unit Tests", value: "127/127" },
      { label: "Localization", value: "15 × 202 Keys" },
      { label: "Signed APK", value: "117.59 MiB" },
    ],
    monument: "dual-monolith",
    position: [24, 8],
    accentHex: "#10b981",
  },
  {
    id: "ai-mansion",
    code: "ST-05",
    title: "AI Mansion Studio 3D",
    shortTitle: "AI Mansion 3D",
    category: "product",
    audienceFocus: "engineering",
    tagline: "Three.js WebGL2 Interactive Architectural World (v4.6.0)",
    summary:
      "Real-time Three.js WebGL2 interactive 3D world engineered for deterministic desktop and mobile browser rendering with custom shaders and strict visual regression QA.",
    problem:
      "Browser 3D scenes often crash on SwiftShader/mobile GPUs or leak GPU buffers across scene transitions.",
    built:
      "Custom GLSL shaders, DPR-capped WebGL2 render pipeline, and automated multi-viewport visual verification achieving 0 SwiftShader runtime errors.",
    whatBroke:
      "Early WebGL builds suffered camera clipping and heavy shader overdraw on constrained mobile/software renderers.",
    howFixed:
      "Refactored shader octaves, enforced strict geometry/material disposal, and visually audited desktop + mobile renders to v4.6.0.",
    stack: ["Three.js", "WebGL2", "GLSL", "TypeScript", "Visual QA"],
    metrics: [
      { label: "Release", value: "v4.6.0" },
      { label: "Runtime", value: "0 SwiftShader Errs" },
      { label: "Engine", value: "Three.js WebGL2" },
      { label: "QA Gate", value: "Visual Audited" },
    ],
    githubUrl: "https://github.com/dev2089/ai-mansion-studio",
    monument: "glass-dome",
    position: [15, 20],
    accentHex: "#38bdf8",
  },
  {
    id: "news-pulse",
    code: "ST-06",
    title: "News Pulse Intelligence",
    shortTitle: "News Pulse",
    category: "product",
    audienceFocus: "engineering",
    tagline: "Multi-Outlet RSS Ingestion & TF-IDF Cosine Deduplication",
    summary:
      "Full-stack news aggregation and deduplication pipeline built for the Xponentium engineering assessment: BBC, NPR & Guardian RSS → TF-IDF cosine clustering → Supabase Postgres → Express API → Next.js UI.",
    problem:
      "Multi-source news feeds flood readers with duplicate syndicated stories covering the same underlying event.",
    built:
      "End-to-end ingestion worker, TF-IDF cosine similarity clustering engine, relational Postgres schema on Supabase, Express backend, and Next.js dashboard.",
    whatBroke:
      "Over-aggressive clustering thresholds merged distinct follow-up stories from the same news cycle.",
    howFixed:
      "Calibrated TF-IDF vectorization and tunable cosine similarity cutoffs so identical events cluster cleanly without collapsing separate angles.",
    stack: ["Next.js", "Express", "Supabase Postgres", "TF-IDF Cosine", "RSS"],
    metrics: [
      { label: "Feeds", value: "BBC / NPR / Guardian" },
      { label: "Clustering", value: "TF-IDF Cosine" },
      { label: "Storage", value: "Supabase Postgres" },
      { label: "Stack", value: "Express + Next.js" },
    ],
    monument: "radar-dishes",
    position: [-15, 20],
    accentHex: "#2dd4bf",
  },
  {
    id: "hanovia",
    code: "ST-07",
    title: "HANOVIA 2.0 Commerce",
    shortTitle: "HANOVIA 2.0",
    category: "devrayog",
    audienceFocus: "devrayog",
    tagline: "Luxury D2C Staging Platform with 7-Role RBAC & SQL Migrations",
    summary:
      "Staging full-stack commerce architecture under DEVRAYOG featuring 16 structured SKUs, 7-role RBAC access control, 3 ordered SQL migrations, and 9/9 passing verification checks.",
    problem:
      "Growing D2C brands outgrow flat single-admin storefronts and need clean separation between inventory, fulfillment, catalog, and finance roles.",
    built:
      "Relational Postgres schema with 3 clean SQL migrations, 7-tier RBAC permission matrix, 16-SKU catalog structure, and automated sanity checks.",
    whatBroke:
      "Early role policies overlapped write permissions between catalog editors and order fulfillment operators.",
    howFixed:
      "Normalized all 7 roles into strict least-privilege tables verified across 9/9 staging access and migration checks.",
    stack: ["Next.js", "Supabase SQL", "7-Role RBAC", "D2C Commerce"],
    metrics: [
      { label: "Catalog", value: "16 SKUs" },
      { label: "Access Control", value: "7-Role RBAC" },
      { label: "Migrations", value: "3 SQL Files" },
      { label: "Staging QA", value: "9/9 Passing" },
    ],
    monument: "luxury-plinth",
    position: [-24, 8],
    accentHex: "#f472b6",
  },
  {
    id: "dev-hermes",
    code: "ST-08",
    title: "Dev Hermes (@Hermesdev8)",
    shortTitle: "Dev Hermes",
    category: "media",
    audienceFocus: "both",
    tagline: "100% Pure-Code Blender & Three.js Technical Video Studio",
    summary:
      "Automated technical explainer & Shorts production pipeline using pure-code Blender / Three.js WebGL2 geometry, -15 LUFS broadcast audio mastering, and zero AI video generation models.",
    problem:
      "AI video generators hallucinate mechanical diagrams and produce inconsistent text/physics in engineering explainers.",
    built:
      "Deterministic Python + Blender + Three.js rendering pipeline with speech-aligned kinetic captions, -15 LUFS mastering, and 10+ published videos (Dec 26).",
    whatBroke:
      "Early dark low-poly 3D renders looked muddy on mobile screens and failed our hero-frame visual gate.",
    howFixed:
      "Enforced bright studio/blueprint lighting palettes, crisp CAD vector-motion framing, and mandatory hero-frame visual audits before full renders.",
    stack: ["Blender Python", "Three.js WebGL2", "FFmpeg -15 LUFS", "Pure Code"],
    metrics: [
      { label: "Channel", value: "@Hermesdev8" },
      { label: "Published", value: "10+ Videos (Dec 26)" },
      { label: "Audio Spec", value: "-15 LUFS" },
      { label: "AI Video Gen", value: "0% (Pure Code)" },
    ],
    liveUrl: "https://www.youtube.com/@Hermesdev8",
    monument: "cinema-spire",
    position: [-24, -8],
    accentHex: "#fb7185",
  },
  {
    id: "hackaverse",
    code: "ST-09",
    title: "Hackaverse Wave 6 Finals",
    shortTitle: "Hackaverse W6",
    category: "security",
    audienceFocus: "engineering",
    tagline: "Sovereign Red-Team Finals · 24 Teams · 276 Matches",
    summary:
      "Competitive AI-vs-AI sovereign red-team / blue-team hackathon finals testing adversarial robustness, prompt boundary defense, and systematic exploit reproduction across 276 round-robin matches.",
    problem:
      "Ad-hoc prompt defenses collapse under systematic multi-turn adversarial probing.",
    built:
      "Structured red-team probe suite and deterministic hardening counter-measures battle-tested against 23 rival finalist teams.",
    whatBroke:
      "Edge-case boundary phrasing bypassed initial keyword-based guardrails during mid-tournament rounds.",
    howFixed:
      "Hardened input normalization and deterministic policy checks with regression replay against every discovered bypass.",
    stack: ["AI Red-Teaming", "Blue-Team Defense", "Adversarial QA"],
    metrics: [
      { label: "Stage", value: "Wave 6 Finals" },
      { label: "Field", value: "24 Teams" },
      { label: "Tournament", value: "276 Matches" },
      { label: "Track", value: "Sovereign Red-Team" },
    ],
    monument: "tactical-tower",
    position: [-15, -20],
    accentHex: "#ef4444",
  },
  {
    id: "team-chetak",
    code: "ST-10",
    title: "Team Chetak / Atomy Systems",
    shortTitle: "Team Chetak",
    category: "devrayog",
    audienceFocus: "devrayog",
    tagline: "Field Event Ops & Onboarding Systems (Udaipur & Mumbai, 2026)",
    summary:
      "Operational coordination and onboarding systems under Team-Chetak-26 supporting a 75-guest Udaipur seminar and hands-on Mumbai workshop in 2026.",
    problem:
      "In-person multi-city seminars lose momentum when registration, live demo flow, and post-event follow-ups live in scattered chats.",
    built:
      "Structured attendee intake, session pacing checklists, and repeatable partner onboarding workflows executed across Udaipur and Mumbai.",
    whatBroke:
      "Manual check-in lists created arrival bottlenecks during peak seminar entry.",
    howFixed:
      "Standardized pre-event confirmation lists and clear role handoffs across the volunteer team.",
    stack: ["Event Ops", "Onboarding Systems", "Team Coordination"],
    metrics: [
      { label: "Initiative", value: "Team-Chetak-26" },
      { label: "Udaipur", value: "75-Guest Seminar (2026)" },
      { label: "Mumbai", value: "Workshop (2026)" },
      { label: "Focus", value: "Repeatable Ops" },
    ],
    monument: "relay-hub",
    position: [28, -14],
    accentHex: "#fbbf24",
  },
  {
    id: "yogesh-ssc",
    code: "ST-11",
    title: "Yogesh Frame R&D × SSC Command X",
    shortTitle: "Frame R&D × X",
    category: "product",
    audienceFocus: "both",
    tagline: "4-Station Passive Mechanical R&D + 7-Mode SSC CHSL Engine",
    summary:
      "Combines hands-on 4-station passive photo-frame workshop automation R&D with dev2089/X — a zero-fluff 7-state SSC CHSL daily study & timed-mock command system.",
    problem:
      "Both workshop benches and competitive exam prep stall when workflows rely on memory instead of explicit state machines.",
    built:
      "4-station passive mechanical layout for Yogesh Photo Frame R&D alongside the 7-mode SSC CHSL state tracker on GitHub (dev2089/X).",
    whatBroke:
      "Unstructured revision sessions skipped mistake correction before timed mocks.",
    howFixed:
      "Split every daily cycle into 7 explicit states (NEW, REVISION, RETEST, MISTAKE CORRECTION, TIMED PRACTICE, MIXED PRACTICE, TIMED MOCK) so nothing slips.",
    stack: ["Mechanical R&D", "State Machines", "Systems Design", "GitHub X"],
    metrics: [
      { label: "Workshop R&D", value: "4 Passive Stations" },
      { label: "Study States", value: "7 Tracked Modes" },
      { label: "Repo", value: "dev2089/X" },
      { label: "Design Ethos", value: "Zero-Fluff Utility" },
    ],
    githubUrl: "https://github.com/dev2089/X",
    monument: "mech-console",
    position: [-28, -14],
    accentHex: "#a78bfa",
  },
  {
    id: "defence-edu",
    code: "ST-12",
    title: "Defence, Academics & Async Command",
    shortTitle: "Defence & Edu",
    category: "credentials",
    audienceFocus: "both",
    tagline: "Indian Navy Track · 3× NDA Written · Academics & Certs",
    summary:
      "Complete verified record of Defence/SSB discipline, undergraduate science & electrical foundations, industry certifications, athletics, K-10 tutoring, and 100% async contact.",
    problem:
      "Recruiters and founders want verifiable discipline, fundamentals, and communication clarity in one place—not inflated resume buzzwords.",
    built:
      "Transparent ledger of NDA written qualifications, SSB appearances, academic marks, verified certifications, and direct async email access.",
    whatBroke:
      "Day-1 SSB screening outs at 12 SSB Bengaluru and SSB Bhopal exposed areas to sharpen under pressure.",
    howFixed:
      "Built an 800-topic structured preparation corpus, daily physical conditioning (5 km marathon & yoga), and disciplined iteration toward NSB Visakhapatnam (NDA-158).",
    stack: ["Indian Navy Track", "B.Sc. PCM", "Electrical Diploma", "8 Certs"],
    metrics: [
      { label: "NDA Written", value: "3× Qualified" },
      { label: "Prep Corpus", value: "800 Topics" },
      { label: "B.Sc. Sem I", value: "7.28 SGPA" },
      { label: "Class XII / X", value: "86.40% / 87.17%" },
    ],
    monument: "naval-compass",
    position: [0, 31],
    accentHex: "#e2e8f0",
  },
];

export const CREDENTIALS = {
  ndaWritten: [
    { exam: "NDA-II 2025", detail: "Written Qualified · Indian Navy Preference" },
    { exam: "NDA-I 2026", detail: "Written Qualified · Indian Navy Track" },
    { exam: "NDA-II 2026", detail: "Written Qualified · 800-Topic Structured Corpus" },
  ],
  ssbTrack: [
    { board: "12 SSB Bengaluru", date: "Jan 2026", outcome: "Appeared (Screened out Day 1)" },
    { board: "SSB Bhopal", date: "Jul 2026", outcome: "Appeared (Screened out Day 1)" },
    { board: "NSB Visakhapatnam (NDA-158)", date: "Jan 2027", outcome: "Scheduled Naval Selection Board" },
  ],
  education: [
    {
      title: "B.Sc. (General — PCM)",
      org: "Aravali P.G. College, Neem Ka Thana (PDUSU)",
      period: "2025–2028",
      score: "Sem I: 7.28 SGPA · 21/24 credits (87.50%)",
    },
    {
      title: "Diploma in Electrical Engineering",
      org: "HSBTE",
      period: "Parallel Technical Track",
      score: "Core Electrical & Systems Foundations",
    },
    {
      title: "Class XII (RBSE)",
      org: "RDA Sikar",
      period: "2025",
      score: "86.40% (432/500 · 3rd in batch — Chem 93, Maths 92, Eng 89, Phy 81, 5th Sub 77)",
    },
    {
      title: "Class X (RBSE)",
      org: "Eternal Life Sr. Sec. School",
      period: "2023",
      score: "87.17% (1st in class)",
    },
  ],
  certifications: [
    "Anthropic — AI Fluency Framework & Foundations",
    "Anthropic — Claude 101",
    "Walmart USA — Advanced Software Engineering",
    "Goldman Sachs — Controllers Job Simulation",
    "Goldman Sachs — Operations Job Simulation",
    "HPE — Digital Sales",
    "TCS iON — AI Foundation",
    "PowerBI Workshop & Resume Writing with AI Support",
  ],
  leadershipAthletics: [
    "Athletics: 4×100m Relay (1st), 400m (3rd), Football Winner, 5 km Marathon (May 2026)",
    "Yoga Trainer & Wellness Coach (May 2026–present)",
    "Filo / Informal K-10 & NDA-Foundation Tutoring (~2–3 yrs, 15–17 learners, EN/HI/Hinglish)",
    "Leadership: 4× Parade, Class & Agni House Rep, Debate (2nd/3rd), Rangoli (3rd), Event Organizer & Choreographer",
  ],
};
