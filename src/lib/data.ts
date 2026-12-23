export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  tagline: string;
  bio: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  location: string;
  currentCompany: string;
  currentRole: string;
  github: string;
  linkedin: string;
  resumePdf: string;
  avatarUrl: string;
  experienceYears: string;
  languages: string[];
}

export interface NavItem {
  id: string;
  label: string;
  index: string;
}

export interface SkillItem {
  atomicNumber: number;
  symbol: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Cloud & DevOps' | 'Security & Auth' | 'AI & LLM';
  level: 'Expert' | 'Advanced' | 'Proficient';
  experience: string;
  description: string;
  highlightIn: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  kicker: string;
  period: string;
  description: string;
  decisions: { title: string; detail: string }[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  image?: { src: string; alt: string };
  status?: string;
}

export interface AiProjectItem {
  id: string;
  title: string;
  kicker: string;
  description: string;
  steps: { title: string; detail: string }[];
  techStack: string[];
  status: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  company: string;
  location: string;
  period: string;
  badge: string;
  type: 'work' | 'education';
  highlights: string[];
  tech: string[];
}

export const PROFILE: Profile = {
  name: "Sandip Maity",
  firstName: "Sandip",
  lastName: "Maity",
  role: "Full Stack & AI Engineer",
  tagline: "Building full-stack systems, enterprise ERPs, and AI features with guardrails.",
  bio: "Software Engineer working on Next.js and React frontends, NestJS services, role-based access control and LLM integration. Currently building ERP, HRMS and CRM systems at Tedekstra Limited (UK).",
  email: "sandipmaity21052003@gmail.com",
  phone: "+917908729570",
  phoneDisplay: "+91 7908729570",
  location: "West Bengal, India",
  currentCompany: "Tedekstra Limited (UK)",
  currentRole: "Software Engineer (Remote)",
  github: "https://github.com/San-Dip-Maity",
  linkedin: "https://www.linkedin.com/in/sandipmaity21/",
  resumePdf: "/Sandip_Resume.pdf",
  avatarUrl: "/sandip.jpg",
  experienceYears: "2+ Years",
  languages: ["English", "Hindi", "Bengali"],
};

export const NAV_ITEMS: NavItem[] = [
  { id: "hero", label: "Overview", index: "00" },
  { id: "about", label: "Philosophy", index: "01" },
  { id: "ai", label: "AI Engineering", index: "02" },
  { id: "projects", label: "Systems & Work", index: "03" },
  { id: "skills", label: "Stack & Matrix", index: "04" },
  { id: "experience", label: "Journey", index: "05" },
  { id: "terminal", label: "Console", index: "06" },
  { id: "contact", label: "Connect", index: "07" },
];

export const SKILL_CATEGORIES = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Cloud & DevOps",
  "Security & Auth",
  "AI & LLM",
] as const;

export const SKILLS: SkillItem[] = [
  // Frontend
  {
    atomicNumber: 1,
    symbol: "Nx",
    name: "Next.js",
    category: "Frontend",
    level: "Expert",
    experience: "Production",
    description: "App Router, SSR, Server Components, static generation, dynamic routing, and caching architecture.",
    highlightIn: "SyncSpace, PeopleOS, Tedekstra ERP",
  },
  {
    atomicNumber: 2,
    symbol: "Re",
    name: "React.js",
    category: "Frontend",
    level: "Expert",
    experience: "Production",
    description: "React 19 hooks, concurrent rendering, state management, synthetic events, and custom hook primitives.",
    highlightIn: "SyncSpace, PeopleOS",
  },
  {
    atomicNumber: 3,
    symbol: "Ts",
    name: "TypeScript",
    category: "Frontend",
    level: "Expert",
    experience: "Production",
    description: "Strict typing, generics, branded types, discriminated unions, and compile-time contract enforcement.",
    highlightIn: "All Core Repositories",
  },
  {
    atomicNumber: 4,
    symbol: "Js",
    name: "JavaScript (ES6+)",
    category: "Frontend",
    level: "Expert",
    experience: "Production",
    description: "Event loop, closures, asynchronous streams, web workers, and modern ECMAScript specifications.",
    highlightIn: "All Core Systems",
  },
  {
    atomicNumber: 5,
    symbol: "Tw",
    name: "Tailwind CSS",
    category: "Frontend",
    level: "Expert",
    experience: "Production",
    description: "Tailwind CSS v4, custom utility scales, fluid typography, dark mode CSS variables, and design tokens.",
    highlightIn: "SyncSpace, Enterprise Portals",
  },
  {
    atomicNumber: 6,
    symbol: "Ht",
    name: "HTML5 & CSS3",
    category: "Frontend",
    level: "Expert",
    experience: "Production",
    description: "Semantic layouts, accessibility (WCAG 2.1), responsive viewport ergonomics, and CSS grid / flexbox.",
    highlightIn: "All Frontend Surfaces",
  },
  {
    atomicNumber: 7,
    symbol: "Bs",
    name: "Bootstrap",
    category: "Frontend",
    level: "Proficient",
    experience: "Production",
    description: "Responsive layouts, rapid prototype drafting, grid system customization, and legacy UI migration.",
    highlightIn: "Client Legacy Portals",
  },
  {
    atomicNumber: 8,
    symbol: "Ws",
    name: "WebSockets Client",
    category: "Frontend",
    level: "Advanced",
    experience: "Production",
    description: "Live state synchronization, reconnection backoff strategies, binary message payloads, and presence queues.",
    highlightIn: "SyncSpace Collaborative UI",
  },

  // Backend
  {
    atomicNumber: 9,
    symbol: "Nd",
    name: "Node.js",
    category: "Backend",
    level: "Expert",
    experience: "Production",
    description: "High-concurrency event-driven architecture, streaming I/O, child processes, and cluster optimization.",
    highlightIn: "Tedekstra ERP, SyncSpace Backend",
  },
  {
    atomicNumber: 10,
    symbol: "Ex",
    name: "Express.js",
    category: "Backend",
    level: "Expert",
    experience: "Production",
    description: "Middleware pipelines, RESTful routing, input validation sanitizers, rate limiting, and error boundaries.",
    highlightIn: "Tangent Tech services",
  },
  {
    atomicNumber: 11,
    symbol: "Ns",
    name: "NestJS",
    category: "Backend",
    level: "Advanced",
    experience: "Production",
    description: "Dependency injection, modular architectures, microservice transports, guards, and interceptors.",
    highlightIn: "Tedekstra ERP & HRMS Microservices",
  },
  {
    atomicNumber: 12,
    symbol: "Rt",
    name: "REST APIs",
    category: "Backend",
    level: "Expert",
    experience: "Production",
    description: "OpenAPI specification, idempotent mutations, status code discipline, and paginated payload streaming.",
    highlightIn: "Enterprise CRM & HRMS APIs",
  },
  {
    atomicNumber: 13,
    symbol: "Wb",
    name: "WebSockets (Server)",
    category: "Backend",
    level: "Advanced",
    experience: "Production",
    description: "Bidirectional multiplexing, room broadcasting, heartbeat pings, and heartbeat-loss self-recovery.",
    highlightIn: "SyncSpace Real-Time Server",
  },
  {
    atomicNumber: 14,
    symbol: "Fb",
    name: "Firebase",
    category: "Backend",
    level: "Proficient",
    experience: "Production",
    description: "Cloud Firestore, Cloud Functions, real-time listeners, serverless integrations, and Firebase Auth.",
    highlightIn: "Rapid Cloud Prototypes",
  },

  // Database
  {
    atomicNumber: 15,
    symbol: "Mg",
    name: "MongoDB",
    category: "Database",
    level: "Expert",
    experience: "Production",
    description: "Aggregation pipelines, complex indexing, multi-tenant database partitioning, and document optimization.",
    highlightIn: "Tedekstra ERP, HRMS and CRM",
  },
  {
    atomicNumber: 31,
    symbol: "Pg",
    name: "PostgreSQL",
    category: "Database",
    level: "Advanced",
    experience: "Personal projects",
    description: "Relational modelling, transactions, row locks, row-level security and versioned migrations.",
    highlightIn: "My-ERP, SyncSpace, PeopleOS",
  },
  {
    atomicNumber: 16,
    symbol: "Sq",
    name: "MySQL",
    category: "Database",
    level: "Advanced",
    experience: "Production",
    description: "Relational modeling, ACID transactions, foreign key constraints, indexing strategies, and query profiling.",
    highlightIn: "Enterprise Billing & HRMS",
  },
  {
    atomicNumber: 17,
    symbol: "Pr",
    name: "Prisma ORM",
    category: "Database",
    level: "Advanced",
    experience: "Production",
    description: "Type-safe database client generation, automated schema migrations, relation queries, and connection pools.",
    highlightIn: "My-ERP, SyncSpace, PeopleOS",
  },

  // Cloud & DevOps
  {
    atomicNumber: 18,
    symbol: "Dk",
    name: "Docker",
    category: "Cloud & DevOps",
    level: "Advanced",
    experience: "Production",
    description: "Multi-stage production builds, container optimization, docker-compose orchestration, and isolated networks.",
    highlightIn: "Tedekstra Microservices & CI",
  },
  {
    atomicNumber: 19,
    symbol: "Ng",
    name: "Nginx",
    category: "Cloud & DevOps",
    level: "Advanced",
    experience: "Production",
    description: "Reverse proxying, SSL/TLS termination, upstream load balancing, gzip compression, and caching headers.",
    highlightIn: "Production Server Gateway",
  },
  {
    atomicNumber: 20,
    symbol: "Lx",
    name: "Linux",
    category: "Cloud & DevOps",
    level: "Advanced",
    experience: "Production",
    description: "Ubuntu/Debian server administration, systemd service units, cron automation, SSH hardening, and bash scripting.",
    highlightIn: "All Production Deployments",
  },
  {
    atomicNumber: 21,
    symbol: "Gt",
    name: "Git & GitHub",
    category: "Cloud & DevOps",
    level: "Expert",
    experience: "Production",
    description: "Git flow, semantic commits, PR reviews, merge conflict resolution, and automated GitHub Actions CI/CD.",
    highlightIn: "All Engineering Repositories",
  },

  // Security & Auth
  {
    atomicNumber: 22,
    symbol: "Rb",
    name: "RBAC Architecture",
    category: "Security & Auth",
    level: "Expert",
    experience: "Production",
    description: "Role-based access control models, hierarchical permission matrices, granular resource-level guards.",
    highlightIn: "PeopleOS & Tedekstra HRMS",
  },
  {
    atomicNumber: 23,
    symbol: "Me",
    name: "Microsoft Entra ID",
    category: "Security & Auth",
    level: "Advanced",
    experience: "Production",
    description: "Enterprise Azure AD identity federation, OAuth2 / OIDC token claims, SSO integration, and tenant isolation.",
    highlightIn: "Enterprise Corporate Security",
  },
  {
    atomicNumber: 24,
    symbol: "Jw",
    name: "JWT & Auth",
    category: "Security & Auth",
    level: "Expert",
    experience: "Production",
    description: "HMAC/RSA token signing, refresh token rotation, httpOnly cookie sessions, and CSRF mitigation.",
    highlightIn: "Tangent Tech & SyncSpace",
  },

  // AI & LLM
  {
    atomicNumber: 25,
    symbol: "Cl",
    name: "Claude Agent SDK",
    category: "AI & LLM",
    level: "Proficient",
    experience: "Personal project",
    description: "Task-specific models and prompts, budgets and timeouts per call, and clear handling of refusals and rate limits.",
    highlightIn: "CareerOS",
  },
  {
    atomicNumber: 26,
    symbol: "Oa",
    name: "OpenAI-Compatible APIs",
    category: "AI & LLM",
    level: "Proficient",
    experience: "Personal project",
    description: "Provider-independent chat completions with timeouts, usage logs and a rule-based fallback.",
    highlightIn: "My-ERP Copilot",
  },
  {
    atomicNumber: 27,
    symbol: "So",
    name: "Structured Outputs",
    category: "AI & LLM",
    level: "Proficient",
    experience: "Personal project",
    description: "JSON Schema responses generated from Zod types and validated again before the application uses them.",
    highlightIn: "CareerOS",
  },
  {
    atomicNumber: 28,
    symbol: "Gr",
    name: "LLM Guardrails",
    category: "AI & LLM",
    level: "Proficient",
    experience: "Personal project",
    description: "Prompt-injection defences, claim checks against source facts, spending caps and human approval.",
    highlightIn: "CareerOS, My-ERP Copilot",
  },
  {
    atomicNumber: 29,
    symbol: "Kr",
    name: "Knowledge Retrieval",
    category: "AI & LLM",
    level: "Proficient",
    experience: "Personal project",
    description: "Document chunking and keyword retrieval that respects tenant and role access and returns its sources.",
    highlightIn: "My-ERP Copilot",
  },
  {
    atomicNumber: 30,
    symbol: "Mc",
    name: "Claude Code & MCP",
    category: "AI & LLM",
    level: "Proficient",
    experience: "Daily workflow",
    description: "Coding agents connected to MCP tools, guided by shared engineering skills, standards and approval steps.",
    highlightIn: "Development workflow",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "my-erp",
    index: "01",
    title: "My-ERP",
    kicker: "ERP for small Indian companies",
    period: "2026",
    description:
      "Purchasing, stock, sales, production and payroll on one double-entry ledger. Each step posts its own balanced entry, so nobody retypes figures into the accounts.",
    decisions: [
      {
        title: "Tenant isolation in the database",
        detail:
          "PostgreSQL row-level security limits every query to one company, in addition to the checks in the application code.",
      },
      {
        title: "Safe under retries and double clicks",
        detail:
          "Idempotency keys stop a repeated request from posting twice. Row locks stop two people from approving or shipping the same document at once.",
      },
      {
        title: "Controls that say no",
        detail:
          "Nobody can approve their own purchase order, and a supplier bill is blocked until the goods have arrived.",
      },
    ],
    techStack: ["NestJS", "Next.js", "TypeScript", "PostgreSQL", "Prisma", "Turborepo", "Docker"],
    liveUrl: "https://my-erp-pi.vercel.app",
    liveLabel: "See the product page",
    image: {
      src: "/projects/my-erp.webp",
      alt: "My-ERP overview screen with cash, receivables, payables and a six-month revenue and expense chart",
    },
    status:
      "Works end to end locally, with integration and browser tests. The product page is online, but sign-in is not, because the API is not hosted yet.",
  },
  {
    id: "syncspace",
    index: "02",
    title: "SyncSpace",
    kicker: "Real-time document editor",
    period: "2026",
    description:
      "Several people edit the same document at once and see each other's cursors. It also has comments, share links, document roles and version history.",
    decisions: [
      {
        title: "Merge edits instead of locking",
        detail:
          "Documents are Yjs CRDTs, so simultaneous edits from different people combine into the same result for everyone.",
      },
      {
        title: "A separate WebSocket server",
        detail:
          "Vercel functions cannot hold long-lived connections, so live editing runs on its own Node.js server that checks access before it joins anyone to a document.",
      },
      {
        title: "Store changes, then compact",
        detail:
          "Each edit is saved as a small binary update. The server regularly merges them into one snapshot to keep loading fast.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "WebSockets", "Yjs", "PostgreSQL", "Prisma"],
    githubUrl: "https://github.com/San-Dip-Maity/SyncSpace",
    liveUrl: "https://sync-space-indol-one.vercel.app",
    image: {
      src: "/projects/syncspace.webp",
      alt: "SyncSpace editor showing a document with another user's named cursor in the text",
    },
    status:
      "Live. The free realtime server sleeps when idle, so the first connection can take about a minute.",
  },
  {
    id: "peopleos",
    index: "03",
    title: "PeopleOS",
    kicker: "Multi-tenant HR platform",
    period: "2026",
    description:
      "Employee records, attendance, leave, payroll runs, recruitment and approvals for several organizations on one deployment.",
    decisions: [
      {
        title: "The tenant comes from the session",
        detail:
          "Requests never choose their own organization, so changing an ID in a URL does not reach another company's records.",
      },
      {
        title: "Denied by default",
        detail:
          "Six roles map to explicit permissions, and every API route names the one it needs.",
      },
      {
        title: "One approval queue",
        detail:
          "Leave, attendance corrections and timesheets share a queue. A decision updates the original record in the same transaction.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Zod", "Tailwind CSS", "GitHub Actions"],
    githubUrl: "https://github.com/San-Dip-Maity/People-Os",
    liveUrl: "https://people-os-opal.vercel.app",
    image: {
      src: "/projects/peopleos.webp",
      alt: "PeopleOS dashboard with headcount, attendance, payroll status and a list of pending approvals",
    },
    status: "Live. Create an organization with made-up data to look around.",
  },
  {
    id: "tedekstra",
    index: "04",
    title: "ERP, HRMS and CRM at Tedekstra",
    kicker: "Client work, UK",
    period: "May 2025 – Present",
    description:
      "I develop and maintain business systems for UK clients with Next.js, NestJS and MongoDB, in a team split between the UK and India. The code is private.",
    decisions: [
      {
        title: "What I work on",
        detail: "Database query performance, multi-tenant data isolation, and features across ERP, HRMS and CRM.",
      },
      {
        title: "How we ship",
        detail: "Unit and integration tests, code review, and releases through CI/CD pipelines.",
      },
    ],
    techStack: ["Next.js", "NestJS", "Node.js", "MongoDB", "Docker", "Nginx"],
  },
  {
    id: "tangent",
    index: "05",
    title: "APIs and LLM features at Tangent Tech",
    kicker: "Client work, India",
    period: "Aug 2024 – Apr 2025",
    description:
      "I built full-stack applications from design to deployment with React, Node.js and MongoDB. The code is private.",
    decisions: [
      {
        title: "What I worked on",
        detail: "REST APIs and microservices with JWT authentication, and responsive React interfaces.",
      },
      {
        title: "LLM integration",
        detail: "Pipelines for document parsing and data classification inside full-stack services.",
      },
    ],
    techStack: ["React", "Node.js", "NestJS", "MongoDB", "REST APIs", "LLM integration"],
  },
];

export const AI_PROJECTS: AiProjectItem[] = [
  {
    id: "careeros",
    title: "CareerOS",
    kicker: "AI job-application assistant, 2026",
    description:
      "Reads job listings, compares them with a verified career history, and drafts a tailored resume and cover letter. Nothing is sent without the owner's approval.",
    steps: [
      {
        title: "Match the model to the task",
        detail:
          "Claude Haiku extracts requirements, Sonnet scores the match, and Opus writes the documents.",
      },
      {
        title: "Accept only typed answers",
        detail:
          "Every response must fit a closed JSON schema and is validated again with Zod before it is used.",
      },
      {
        title: "Check claims in code",
        detail:
          "Quotes must appear word for word in the listing. Numbers, skills and job titles must trace back to a stored fact.",
      },
      {
        title: "Assume the input is hostile",
        detail:
          "The model has no tools, runs in an isolated container, and can reach only the Claude API. Text in a listing is treated as data, never as instructions.",
      },
      {
        title: "Cap the cost up front",
        detail:
          "Each call reserves its maximum cost before it starts, so the daily limit holds during parallel calls and crashes.",
      },
    ],
    techStack: ["Claude Agent SDK", "TypeScript", "NestJS", "Next.js", "PostgreSQL", "Docker"],
    status: "Private build, in development. Automated tests run against a simulated model.",
  },
  {
    id: "my-erp-ai",
    title: "My-ERP Copilot",
    kicker: "AI layer for a multi-tenant ERP, 2026",
    description:
      "Lets staff ask about stock, invoices and approvals in plain language, without giving the model direct access to the database.",
    steps: [
      {
        title: "Permissions come first",
        detail:
          "The server fetches only data the signed-in user may see, then passes that verified context to the model.",
      },
      {
        title: "No generated SQL",
        detail:
          "Report requests map to a fixed list of parameterised reports, each with its own access check.",
      },
      {
        title: "Search with sources",
        detail:
          "Knowledge search respects tenant and role access, and returns the passages behind each result.",
      },
      {
        title: "Works without a model",
        detail:
          "It connects to any OpenAI-compatible provider, and falls back to rule-based answers if that provider is unavailable.",
      },
    ],
    techStack: ["OpenAI-compatible APIs", "NestJS", "PostgreSQL", "Prisma", "Next.js"],
    status: "Private build. Offline mode is tested; live model answers are still to be tested.",
  },
];

export const AI_PRACTICE: { title: string; detail: string }[] = [
  {
    title: "LLM integration at work",
    detail:
      "At Tangent Tech Solutions I integrated LLM pipelines for document parsing and data classification into full-stack services.",
  },
  {
    title: "AI-assisted development",
    detail:
      "I use Claude Code with MCP tools and a shared library of engineering skills and standards. Tests, type checks and review decide what ships.",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "tedekstra",
    index: "01",
    role: "Software Engineer (Remote)",
    company: "Tedekstra Limited",
    location: "Liverpool, United Kingdom",
    period: "May 2025 – Present",
    badge: "Current Role",
    type: "work",
    highlights: [
      "Developed and maintained complex ERP, HRMS, and CRM systems using Next.js, React, NestJS, Node.js, and MongoDB within Agile workflows.",
      "Engaged in rigorous code reviews, automated unit/integration testing, and CI/CD pipelines to guarantee high-performance, fault-tolerant deliveries.",
      "Collaborated remotely with international engineering teams across Liverpool and India, aligning architectural standards across microservices.",
      "Enhanced database query performance and multi-tenant data isolation for enterprise business clients."
    ],
    tech: ["Next.js", "React", "NestJS", "Node.js", "MongoDB", "Docker", "Nginx", "Git"],
  },
  {
    id: "tangent",
    index: "02",
    role: "Jr. Software Engineer (Remote)",
    company: "Tangent Tech Solutions",
    location: "New Town, Kolkata, India",
    period: "Aug 2024 – April 2025",
    badge: "Full-Stack Experience",
    type: "work",
    highlights: [
      "Engineered full-stack applications with Next.js, React, NestJS, Node.js, and MongoDB from design through deployment.",
      "Architected scalable microservices and RESTful APIs featuring secure JWT authentication and LLM integration.",
      "Implemented responsive, accessible frontend interfaces with Tailwind CSS and modular React state components.",
      "Participated in daily standups, sprint reviews, and technical documentation adhering to production engineering standards."
    ],
    tech: ["Next.js", "React", "NestJS", "Node.js", "MongoDB", "REST APIs", "JWT", "LLM Integration"],
  },
  {
    id: "btech-makaut",
    index: "03",
    role: "Bachelor of Technology — Computer Science & Engineering",
    company: "Gargi Memorial Institute of Technology (MAKAUT)",
    location: "Kolkata, West Bengal, India",
    period: "2021 – 2025",
    badge: "Degree",
    type: "education",
    highlights: [
      "Graduated with in-depth coursework in Data Structures & Algorithms, Operating Systems, Database Management Systems, Distributed Computing, and Computer Networks.",
      "Built multiple real-world full-stack web applications and led engineering peer workshops on modern JavaScript and React.",
      "Applied computer science theory to production development through hands-on internships and open-source contributions."
    ],
    tech: ["Data Structures", "Algorithms", "DBMS", "Operating Systems", "Networking", "Distributed Systems"],
  },
  {
    id: "school-wbchs",
    index: "04",
    role: "Senior Secondary (HS)",
    company: "Haldia Govt. Sponsored X Class Secondary School",
    location: "West Bengal, India (WBCHS)",
    period: "2019 – 2021",
    badge: "High School",
    type: "education",
    highlights: [
      "Completed Higher Secondary Education with focus on Mathematics, Physics, Chemistry, and Computer Science.",
      "Formed foundation in logical problem-solving and algorithmic thinking."
    ],
    tech: ["Mathematics", "Physics", "Computer Science"],
  },
];

export const TERMINAL_COMMANDS: Record<string, string> = {
  help: "Available commands:\n  • about       - Read engineering philosophy & bio\n  • skills      - View full technical stack breakdown\n  • ai          - View AI engineering work\n  • projects    - View flagship enterprise & real-time projects\n  • exp         - View career timeline & companies\n  • contact     - Display direct contact channels\n  • resume      - Download official PDF resume\n  • clear       - Clear terminal output\n  • status      - Check engineer status & availability",
  about: `Sandip Maity — Full Stack & AI Engineer\nLocation: West Bengal, India\nCurrent: Software Engineer (Remote) @ Tedekstra Limited (Liverpool, UK)\nFocus: Business systems, LLM integration, Next.js, React, NestJS, Node.js, MongoDB, WebSockets, RBAC.`,
  skills: `FRONTEND: Next.js, React.js, TypeScript, JavaScript, Tailwind CSS, Bootstrap, HTML5, CSS3, WebSockets.\nBACKEND:  Node.js, Express.js, NestJS, REST APIs, WebSockets, Firebase.\nDATABASE: PostgreSQL, MongoDB, MySQL, Prisma ORM.\nDEVOPS:   Docker, Nginx, Linux, Git, GitHub Actions, CI/CD.\nSECURITY: RBAC, Microsoft Entra ID (Azure AD), JWT Authentication.\nAI:       Claude Agent SDK, OpenAI-compatible APIs, Structured Outputs, Guardrails, Retrieval, MCP.`,
  ai: `1. CareerOS        - Job-application assistant on the Claude Agent SDK, with code-checked claims and human approval.\n2. My-ERP Copilot  - Permission-checked ERP assistant for OpenAI-compatible models. No generated SQL.\n3. Tangent Tech    - LLM pipelines for document parsing and data classification.\n4. Daily workflow  - Claude Code, MCP tools and shared engineering skills.`,
  projects: `1. My-ERP          - Multi-tenant ERP on one double-entry ledger (NestJS, PostgreSQL).\n2. SyncSpace       - Real-time document editor (Yjs, WebSockets).\n3. PeopleOS        - Multi-tenant HR platform (Next.js, Prisma, PostgreSQL).\n4. Tedekstra       - ERP, HRMS and CRM systems for UK clients.\n5. Tangent Tech    - REST APIs, JWT authentication and LLM pipelines.`,
  exp: `[2025 - Present] Software Engineer @ Tedekstra Limited (Liverpool, UK - Remote)\n[2024 - 2025]    Jr. Software Engineer @ Tangent Tech Solutions (Kolkata - Remote)\n[2021 - 2025]    B.Tech in CSE @ Gargi Memorial Institute of Technology (MAKAUT)`,
  contact: `Email:    sandipmaity21052003@gmail.com\nPhone:    +91 7908729570\nGitHub:   https://github.com/San-Dip-Maity\nLinkedIn: https://linkedin.com/in/sandipmaity21`,
  status: `STATUS: ONLINE & ACTIVE\nAVAILABILITY: Open to full-stack roles, remote first.\nLOCAL TIME: IST (UTC+5:30) / Liverpool Sync (UTC+0)`,
};

