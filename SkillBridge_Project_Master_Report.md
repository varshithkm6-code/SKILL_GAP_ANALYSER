# 🌉 SkillBridge: Project Architecture & Technical Master Report

**Project Code**: `sg` / `SKILL_GAP_ANALYSER`  
**Current Release**: `v0.1.0` (Production Ready)  
**Primary Repository**: [SkillBridge Workspace](file:///c:/Users/kpmun/OneDrive/Desktop/sg)  
**Target Audience**: Students, Job Seekers, Career Switchers, University Career Centers, and Technical Recruiters.

---

## 1. Executive Summary & Core Value Proposition

**SkillBridge** is an enterprise-grade, full-stack career intelligence platform designed to eliminate the guesswork from career transitions and hiring readiness. Traditional career tools rely either on subjective self-assessments or black-box generative AI models that hallucinate inconsistent scores and arbitrary ratings. 

SkillBridge solves this with a **dual-engine architecture**:
1. **Deterministic Mathematical Scoring Engine**: Computes an auditable, bias-free 0–100 **Career Readiness Score** evaluating skill coverage (40%), proficiency depth (30%), evidence reliability (20%), nice-to-have bonuses (5%), and soft skills (5%).
2. **Targeted Generative AI Guidance**: Uses Google Gemini 1.5 Flash (with offline deterministic heuristic fallback) exclusively where natural language understanding is needed—parsing unstandardized resume text, extracting skills from raw job descriptions, generating tailored interview preparation tips, and optimizing resume action bullets.

Furthermore, SkillBridge features an **interactive 30/60/90-day learning roadmap** where checking off completed milestones dynamically recalibrates the candidate's Career Readiness Score in real time.

---

## 2. High-Level System Architecture

```mermaid
graph TD
    subgraph ClientLayer ["Client Layer (Next.js 16 + React 19)"]
        UI["Modern Web Client (Tailwind CSS v4 + Radix UI)"]
        Dash["Readiness Dashboard & Score Gauge"]
        Radar["Skill Competency Radar (Recharts)"]
        Roadmap["Live 30/60/90-Day Roadmap (Interactive)"]
        ResumeBuilder["ATS Resume Builder Tool"]
        CounselorPortal["Advisor / Cohort Management Portal"]
    end

    subgraph ServerLayer ["Server & Application Logic (Next.js App Router)"]
        AuthService["Auth.js v5 (Stateless JWT + RBAC)"]
        IngestionService["Document Ingestion (pdf-parse + mammoth)"]
        Normalizer["Skill Taxonomy & Alias Normalizer (150+ Skills)"]
        ScoringCore["Deterministic Scoring Engine (Pure Math, 0-100)"]
        RoadmapGen["Dynamic Roadmap Generator"]
        CryptoService["AES-256-GCM Resume Encryption Service"]
    end

    subgraph AILayer ["AI & Intelligence Layer"]
        AIService["AI Provider Interface"]
        Gemini["Google Gemini 1.5 Flash API (Zod Validated)"]
        MockAI["Deterministic Heuristic Fallback Engine"]
    end

    subgraph DataLayer ["Data & Persistence Layer"]
        PrismaORM["Prisma ORM 6.19.3"]
        DevDB["SQLite (Zero-Config Dev: dev.db)"]
        ProdDB["MongoDB Atlas (Cloud Production)"]
        DockerDB["PostgreSQL (Containerized Option)"]
    end

    UI --> AuthService
    UI --> IngestionService
    IngestionService --> CryptoService
    IngestionService --> Normalizer
    Normalizer --> ScoringCore
    ScoringCore --> Dash
    ScoringCore --> Radar
    ScoringCore --> RoadmapGen
    RoadmapGen --> Roadmap
    ScoringCore --> AIService
    AIService --> Gemini
    AIService -. Fallback .-> MockAI
    ServerLayer --> PrismaORM
    PrismaORM --> DevDB
    PrismaORM --> ProdDB
    PrismaORM --> DockerDB
```

---

## 3. Complete Technology Stack & Dependencies

The project is built on modern, strictly-pinned dependencies:

| Category | Technology | Version | Purpose & Usage |
|---|---|---|---|
| **Core Framework** | [Next.js](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L42) | `16.4.0` | App Router, Turbopack, Server Components, API route handlers |
| **UI Library** | [React](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L45) & [React DOM](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L46) | `19.3.0` | Concurrent rendering, modern hooks, server actions |
| **Language** | [TypeScript](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L62) | `5.x` | Strict type safety across frontend, scoring, and data models |
| **Styling & Design** | [Tailwind CSS](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L61) | `v4` | Clinical Editorial design system tokens, responsive utilities |
| **UI Primitives** | [Radix UI](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L25-L34) | `Latest` | Accessible headless components (Dialog, Dropdown, Avatar, Progress, Tooltip, Toast, Tabs) |
| **Animations** | [Framer Motion / Motion](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L38-L41) | `14.0.0` | Fluid micro-animations, drawer transitions, and interactive controls |
| **Iconography** | [Lucide React](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L39) | `1.52.0` | Crisp SVG UI icons throughout the entire platform |
| **Data Visualizations** | [Recharts](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L47) | `3.10.1` | Competency Radar polygons, score trend area charts, cohort bar charts |
| **Authentication** | [Auth.js (NextAuth)](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L43) | `5.0.0-beta.32` | Credentials provider, JWT sessions, role-based protection (`CANDIDATE` / `COUNSELOR`) |
| **Password Hashing** | [bcryptjs](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L35) | `3.0.3` | Salted SHA-512 password hashing |
| **Database ORM** | [Prisma Client & CLI](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L24-L60) | `6.19.3` | Multi-database schema modeling, migrations, seeders, and types |
| **Databases Supported** | SQLite / MongoDB Atlas / PostgreSQL | — | SQLite (`file:./dev.db`) for instant zero-setup dev; MongoDB Atlas for Vercel cloud prod; PostgreSQL for Docker |
| **AI / LLM Integration** | [@google/generative-ai](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L23) | `0.24.1` | Google Gemini 1.5 Flash API for resume parsing & interview tips |
| **Schema Validation** | [Zod](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L50) | `4.6.5` | Strict runtime typing and schema validation for AI JSON responses |
| **Document Parsing** | [pdf-parse](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L44) & [mammoth](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L40) | `2.4.5` / `1.13.0` | Server-side binary buffer parsing for PDF and DOCX resume uploads |
| **Data Encryption** | Node.js native `crypto` | — | AES-256-GCM symmetric cipher for encrypting raw resume text at rest |
| **Unit Testing** | [Vitest](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L63) | `2.1.9` | 28 automated tests for scoring math and AI schema validation |
| **E2E Testing** | [Playwright](file:///c:/Users/kpmun/OneDrive/Desktop/sg/package.json#L53) | `1.64.0` | Desktop & Mobile Chromium automated workflow testing |

---

## 4. Core Modules & Platform Capabilities

### 4.1. Assessment & Readiness Dashboard (`/dashboard`)
The central engine of the application. Operates via a structured 3-step intake and evaluation workflow:
- **Step 1: Profile Intake**
  - Drag-and-drop resume ingestion (PDF, DOCX, TXT) with automatic text and skill extraction.
  - 1-Click demo profile loader (`Alex Chen - CS Graduate` or `Jordan Kim - Career Switcher`).
  - Interactive Competency Editor: star-ratings (1 to 5) and evidence reliability tiers:
    - *Certification*: `1.00x` weight
    - *Work Experience*: `0.95x` weight
    - *Project*: `0.90x` weight
    - *Self-Rated*: `0.75x` weight
- **Step 2: Target Role Selection**
  - Selection from 12+ pre-configured industry benchmark roles across Seniority tiers (`Entry`, `Mid`, `Senior`).
  - **Custom Job Description (JD) Mode**: Paste any job description to extract target competencies using Gemini AI.
- **Step 3: Readiness Intelligence**
  - **Animated SVG Score Gauge**: 0–100 score with visual color tiering (Red `<50`, Amber `50-74`, Green `≥75`) and evidence confidence indicator.
  - **Competency Radar Chart**: User competency polygon superimposed on role threshold benchmarks.
  - **Score Breakdown Drawer**: Explicit mathematical points earned across the 5 pillars.
  - **Prioritized Gap Matrix**: Sortable into *Critical Gaps*, *Missing Skills*, *Partial Gaps*, and *Strong Matches*.
  - **AI Strategic Insights**: Strengths, resume bullet optimizations, and role-specific technical interview prep questions.
  - **Interactive 30/60/90-Day Roadmap**: Phased milestones with task estimates. Checkboxes toggle completion status and trigger **live score recalculation**.
  - **Print / PDF Export**: Formatted printable view for career counseling meetings.

### 4.2. Post-Login Feature Hub (`/hub`)
The command center after logging in, directing users to all platform utilities:
- Direct launchpad to the Skill Gap Analyzer.
- Quick navigation to Resume Builder, Courses, Guides, and Messages.
- Active progress highlights and account status.

### 4.3. Counselor Cohort Portal (`/counselor`)
Tailored for academic advisors, bootcamp instructors, and university career centers:
- **Cohort Aggregations**: Average readiness score, count of job-ready students (`≥75`), and at-risk alerts (`<50`).
- **Student Roster**: Filterable list with individual benchmark roles and readiness scores.
- **Student Inspector**: Detailed drill-down view showing an advisee's specific skill gap distribution, completed roadmap tasks, and progress over time.

### 4.4. Assessment History (`/history`)
- Chronological timeline of all completed assessments.
- Interactive Recharts **Area Chart** showing score trajectory across multiple evaluations.
- Audit trail of closed skill gaps and completed roadmap milestones.

### 4.5. Benchmark Role Library (`/roles`)
- Public directory of 12+ curated tech roles (`Frontend Engineer`, `Backend Engineer`, `Full-Stack Developer`, `DevOps Engineer`, `Data Analyst`, `ML Engineer`, `Mobile Developer`, `Cloud Architect`, `Security Engineer`, `Product Manager`, `QA Automation`, `Systems Engineer`).
- Full transparency on mandatory skills, nice-to-haves, minimum proficiency bars, and skill category weightings.

### 4.6. ATS Resume Builder (`/tools/resume-builder`)
- Interactive, multi-section resume composer with pre-filled technical presets.
- Live ATS preview with real-time formatting.
- Plaintext and formatted PDF print export capabilities.

### 4.7. Learning Ecosystem & Community
- **Courses Catalog (`/courses`)**: Curated online courses mapped directly to required technical competencies.
- **Career Guides (`/career-guides`)**: Deep architectural roadmaps detailing how to transition into specific roles.
- **National Skill Programs (`/government-skill-programs`)**: Directory of official Indian government skilling schemes (PMKVY 4.0, Skill India Digital Hub, NASSCOM FutureSkills Prime, NSDC).
- **Community Feed (`/blog`)**: Collaborative knowledge sharing where users read articles, upvote posts, and share advice.
- **Counselor Messaging (`/messages`)**: Direct communication channel between candidates and academic counselors with quick prompt templates.

---

## 5. Mathematical Scoring Engine Specification

The Career Readiness Score is calculated deterministically via [`src/scoring/engine.ts`](file:///c:/Users/kpmun/OneDrive/Desktop/sg/src/scoring/engine.ts):

$$\text{Score} = \text{round}\left(\min\left(100, \max\left(0, \sum_{i=1}^{5} W_i \times C_i \times 100\right)\right)\right)$$

### 5.1. Component Weights & Formulae

| # | Metric | Weight ($W_i$) | Max Points | Evaluation Function |
|---|---|---|---|---|
| 1 | **Core Skill Coverage** | **0.40** | 40 pts | Ratio of weighted must-have skills where $\text{userProf}_r \ge \text{minProf}_r$ |
| 2 | **Proficiency Depth** | **0.30** | 30 pts | $\frac{\sum_{r \in \text{MustHave}} w_r \times \frac{\min(\text{userProf}_r, \text{minProf}_r)}{\text{minProf}_r}}{\sum_{r \in \text{MustHave}} w_r}$ |
| 3 | **Evidence Reliability** | **0.20** | 20 pts | Average multiplier across verified skills: Cert (1.00), Exp (0.95), Project (0.90), Self (0.75), None (0.00) |
| 4 | **Nice-to-Have Bonus** | **0.05** | 5 pts | Percentage of optional requirements satisfied ($\text{userProf} \ge 1$) |
| 5 | **Soft Skills & Team Fit** | **0.05** | 5 pts | Share of soft skill requirements meeting role thresholds |
| **Total** | | **1.00** | **100 pts** | |

### 5.2. Gap Classification Logic

For each role requirement $r$:
- **`STRONG`**: $\text{userProficiency} \ge \text{minProficiency}$
- **`PARTIAL_GAP`**: $0 < \text{userProficiency} < \text{minProficiency}$ AND ($\frac{\text{userProficiency}}{\text{minProficiency}} \ge 0.6$ OR requirement is optional)
- **`CRITICAL_GAP`**: $0 < \text{userProficiency} < \text{minProficiency}$ AND requirement is mandatory MUST-HAVE with $< 60\%$ threshold ratio
- **`MISSING`**: $\text{userProficiency} = 0$

### 5.3. Evidence Confidence Metric
$$\text{Confidence} = \max\left(0.3, 1.0 - 0.5 \times \frac{\text{count}(\text{SelfRated})}{\text{count}(\text{TotalSkills})}\right)$$

---

## 6. AI & LLM Architecture

SkillBridge implements a resilient multi-provider AI design located in [`src/ai/`](file:///c:/Users/kpmun/OneDrive/Desktop/sg/src/ai):

1. **Provider Isolation ([`src/ai/index.ts`](file:///c:/Users/kpmun/OneDrive/Desktop/sg/src/ai/index.ts))**:
   - Checks for `GEMINI_API_KEY`. If present, instantiates `GeminiProvider`. If missing or invalid, seamlessly falls back to `MockAIProvider` without breaking the application or degrading the user experience.
2. **Schema Enforcement & Retry Loops ([`src/ai/gemini-provider.ts`](file:///c:/Users/kpmun/OneDrive/Desktop/sg/src/ai/gemini-provider.ts))**:
   - Structured JSON output mode (`responseMimeType: "application/json"`).
   - 3-attempt retry loop with exponential backoff and timeout race guards (30,000ms).
   - Runtime validation using [Zod](file:///c:/Users/kpmun/OneDrive/Desktop/sg/src/ai/types.ts).
3. **Anti-Bias Ethical Guardrails**:
   - Prompts contain strict negative constraints forbidding references to age, gender, race, institution prestige, or geographical location.

---

## 7. Data Models & Database Schemas

Defined in [`prisma/schema.prisma`](file:///c:/Users/kpmun/OneDrive/Desktop/sg/prisma/schema.prisma) and [`prisma/schema.mongo.prisma`](file:///c:/Users/kpmun/OneDrive/Desktop/sg/prisma/schema.mongo.prisma):

```mermaid
erDiagram
    User ||--o{ Account : has
    User ||--o{ Session : has
    User ||--o| Profile : owns
    User ||--o{ Analysis : performs
    User ||--o{ ProgressEvent : logs

    Profile ||--o{ ProfileSkill : contains
    Skill ||--o{ ProfileSkill : mapped_to
    Skill ||--o{ RoleSkill : required_in
    Skill ||--o{ Gap : identified_in
    Skill ||--o{ RoadmapItem : targeted_in

    Role ||--o{ RoleSkill : defines
    Role ||--o{ Analysis : target_of

    Analysis ||--o{ Gap : calculates
    Analysis ||--o{ RoadmapItem : generates
```

### Key Entities:
- **`User`**: Account credentials, email, role (`CANDIDATE` or `COUNSELOR`), cohort affiliation.
- **`Profile`**: User's parsed resume history and AES-256 encrypted raw text (`rawTextEnc`).
- **`ProfileSkill`**: User-claimed competencies with proficiency level (1-5) and evidence tier (`SELF_RATED`, `PROJECT`, `EXPERIENCE`, `CERTIFICATION`).
- **`Skill`**: Canonical skill taxonomy (114+ pre-seeded skills) with aliases and category tags.
- **`Role`**: Industry benchmarks (12+ pre-seeded) with seniority levels and requirement weights.
- **`Analysis`**: Historical assessment runs capturing final score, 5-pillar breakdown JSON, AI insights, and confidence factor.
- **`Gap`**: Detailed gap status (`CRITICAL_GAP`, `PARTIAL_GAP`, `MISSING`, `STRONG`) per skill.
- **`RoadmapItem`**: Generated 30/60/90-day learning milestone with completion flag and sort order.

---

## 8. Security & Privacy Architecture

- **Stateless NextAuth v5**: Employs encrypted JSON Web Tokens (JWT) for session management, avoiding stateful database session bottlenecks.
- **At-Rest AES-256-GCM Encryption**: Raw uploaded resume text is encrypted using AES-256-GCM with a unique 12-byte initialization vector (IV) and 16-byte authentication tag before database persistence ([`src/lib/crypto.ts`](file:///c:/Users/kpmun/OneDrive/Desktop/sg/src/lib/crypto.ts)).
- **Role-Based Access Control (RBAC)**: Middleware and API route guards strictly isolate candidate data and restrict counselor-only endpoints (`/counselor`, `/api/counselor/*`).
- **Sanitized Upload Ingestion**: Document processing is kept strictly server-side (`import "server-only"`) to prevent Node.js binary parser injection vulnerabilities.

---

## 9. Testing & Verification

The project includes thorough multi-tiered testing:

1. **Vitest Unit Tests (28 passing tests)**:
   - [`tests/unit/scoring.test.ts`](file:///c:/Users/kpmun/OneDrive/Desktop/sg/tests/unit/scoring.test.ts): Verifies 100% boundary conditions of the scoring formula, edge-case handling (empty profiles, perfect matches), and gap classification thresholds.
   - [`tests/unit/ai-provider.test.ts`](file:///c:/Users/kpmun/OneDrive/Desktop/sg/tests/unit/ai-provider.test.ts): Validates Zod output schemas, fallback behavior, and timeout recovery.
2. **Playwright E2E Tests**:
   - [`tests/e2e/workflow.spec.ts`](file:///c:/Users/kpmun/OneDrive/Desktop/sg/tests/e2e/workflow.spec.ts): Automates login, resume upload, role selection, score rendering, and roadmap interaction across Desktop and Mobile viewports.
3. **Automated Verification Scripts**:
   - `npx tsx scripts/verify-e2e.ts`: Complete end-to-end integration run testing database seeding, authentication, scoring, roadmap item generation, and live milestone score recalculation.
   - `npx tsx scripts/verify-atlas.ts`: Validates MongoDB Atlas connection, read/write latency, and collection indexing.

---

## 10. Deployment & Operations

- **Local Zero-Config Run**: Runs out of the box using SQLite (`file:./dev.db`) with zero external database processes required.
- **Production Cloud Deployment (Vercel + MongoDB Atlas)**: Fully documented in [`DEPLOY.md`](file:///c:/Users/kpmun/OneDrive/Desktop/sg/DEPLOY.md). Utilizes MongoDB Atlas M0/Dedicated cluster with Prisma MongoDB driver and Vercel serverless edge deployment.
- **Containerized Run**: Multi-stage [`Dockerfile`](file:///c:/Users/kpmun/OneDrive/Desktop/sg/Dockerfile) and [`docker-compose.yml`](file:///c:/Users/kpmun/OneDrive/Desktop/sg/docker-compose.yml) configured for running the entire stack alongside PostgreSQL.
