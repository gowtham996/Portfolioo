// ---------------------------------------------------------------------------
// content.js — SINGLE SOURCE OF TRUTH
// Every value here is pulled directly from Gowtham Vallate's resume.
// No placeholders, no invented projects.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Gowtham Vallate',
  nameParts: ['GOWTHAM', 'VALLATE'], // for the stacked hero display
  role: 'AI Engineer',
  location: 'Hyderabad, India',
  tagline: 'Building production LLM systems',
  // Hero copy — two quiet lines, then the emphasised one.
  heroLines: ['Building production AI systems.', 'Solving real-world problems.'],
  heroEmphasis: 'Turning ideas into impact.',
  // Vertical-style manga epigraph above the hero name (original line).
  quote: { jp: 'どんなに複雑でも、必ず動かす。', en: 'However complex, I make it run.' },
  // Hyderabad, India
  coords: { lat: '17.3850° N', lng: '78.4867° E' },
  summary:
    'AI Engineer building production LLM systems — RAG pipelines, multi-agent workflows, and vector search at scale. Three deployed AI services in production. Full-stack background across Python, FastAPI, Django, and React Native, with an emphasis on shipping end-to-end.',
  // Short lines used in the editorial About block
  aboutLead:
    'I ship AI features end-to-end — from vector search and retrieval to the API and the UI in front of it.',
  stats: [
    { value: '3', label: 'AI services in production' },
    { value: '736ms', label: 'p95 RAG pipeline latency' },
    { value: '~175', label: 'screens migrated to mobile' },
    { value: '10x', label: 'memory footprint cut' },
  ],
}

export const contact = {
  email: 'vallategowthamp@gmail.com',
  phone: '720-754-8378',
  resumeUrl: '/resume.pdf',
  github: 'https://github.com/gowtham996',
  githubHandle: 'github.com/gowtham996',
  linkedin: 'https://linkedin.com/in/gowtham-vallatee',
  linkedinHandle: 'linkedin.com/in/gowtham-vallatee',
  location: 'Hyderabad, India',
}

// Skills grouped by category — rendered as a typographic grid.
export const skillGroups = [
  {
    id: 'ai',
    label: 'AI / LLM',
    jp: '人工知能',
    accent: 'red',
    items: [
      'RAG',
      'LangChain',
      'LangGraph',
      'Groq API',
      'pgvector',
      'ChromaDB',
      'FastEmbed',
      'Embeddings',
      'Prompt Engineering',
      'Multi-Agent Systems',
      'Vision LLM OCR',
    ],
  },
  {
    id: 'languages',
    label: 'Languages',
    jp: '言語',
    accent: 'blue',
    items: ['Python', 'Java', 'SQL', 'JavaScript'],
  },
  {
    id: 'backend',
    label: 'Backend & Frameworks',
    jp: '基盤',
    accent: 'gold',
    items: [
      'FastAPI',
      'Django',
      'Django REST Framework',
      'REST API Design',
      'Pydantic',
      'SQLAlchemy',
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    jp: 'データ',
    accent: 'green',
    items: ['PostgreSQL (pgvector)', 'MySQL', 'Redis', 'Supabase'],
  },
  {
    id: 'frontend',
    label: 'Frontend & Mobile',
    jp: '画面',
    accent: 'blue',
    items: ['React', 'React Native', 'JavaScript'],
  },
  {
    id: 'tools',
    label: 'Tools & Deployment',
    jp: '道具',
    accent: 'red',
    items: ['Git', 'GitHub', 'Docker', 'Render', 'Uvicorn', 'Power BI', 'n8n'],
  },
  {
    id: 'cs',
    label: 'CS Fundamentals',
    jp: '基礎',
    accent: 'gold',
    items: [
      'Data Structures & Algorithms',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
]

// Projects — bold cards with tech stack.
export const projects = [
  {
    id: 'second-brain',
    index: '01',
    title: 'Second Brain',
    subtitle: 'Personal Knowledge Assistant',
    year: '2026',
    stack: ['FastAPI', 'LangGraph', 'pgvector', 'Supabase', 'Groq', 'FastEmbed'],
    highlights: [
      'Multi-source knowledge base ingesting PDFs, web articles, and notes into PostgreSQL with pgvector — chunked, embedded, and indexed with HNSW for fast semantic retrieval.',
      'Combined metadata filtering and vector similarity in a single SQL query — enabling queries like “summarize what I saved about X in the last 7 days” that pure vector stores cannot express.',
      'A LangGraph synthesis agent retrieves across multiple documents and generates a unified, source-attributed answer rather than raw chunks — shipped as a 7-endpoint REST API with a web UI.',
    ],
    tags: ['Agents', 'RAG', 'Vector Search'],
  },
  {
    id: 'rag-api',
    index: '02',
    title: 'Production RAG API',
    subtitle: 'Document Q&A, deployed',
    year: '2026',
    stack: ['FastAPI', 'LangChain', 'ChromaDB', 'Groq', 'FastEmbed'],
    highlights: [
      'Deployed a document Q&A API — PDF upload, semantic chunking (1000-char with 200-char overlap), vector storage, and cited natural-language answers.',
      'Achieved p95 latency of 736ms for the full pipeline including vector search and LLM generation, measured across live requests.',
      'Hallucination guard via system-prompt grounding — the model refuses to answer outside the uploaded document context, verified against out-of-scope queries.',
      'Resolved a free-tier out-of-memory failure by replacing sentence-transformers/PyTorch with ONNX-based FastEmbed, cutting the memory footprint by roughly 10x.',
    ],
    tags: ['RAG', 'Latency', 'Deployment'],
  },
  {
    id: 'research-agent',
    index: '03',
    title: 'LangGraph Research Agent',
    subtitle: 'Autonomous web research',
    year: '2026',
    stack: ['LangGraph', 'LangChain', 'Groq', 'Tavily API', 'FastAPI'],
    highlights: [
      'Autonomous research agent built as a LangGraph state machine — it searches the web, evaluates result sufficiency via conditional edges, generates follow-up queries, and loops until it has enough context.',
      'Produces structured multi-section reports (executive summary, key findings, analysis, sources) grounded strictly in retrieved sources; ~5s end-to-end for a two-search research cycle.',
    ],
    tags: ['Agents', 'State Machine', 'Web Search'],
  },
  {
    id: 'url-shortener',
    index: '04',
    title: 'URL Shortener & Analytics API',
    subtitle: 'Scalable, rate-limited',
    year: '2026',
    stack: ['Django REST Framework', 'Redis', 'PostgreSQL', 'Docker'],
    highlights: [
      'URL shortening service handling 10,000+ requests/min using Django REST Framework and Redis caching — reducing average DB load by 60%; PostgreSQL analytics pipeline returns sub-50ms indexed queries under concurrent load.',
      'Rate-limiting middleware using a Redis sliding-window algorithm — enforcing per-user API quotas and protecting backend services from traffic spikes.',
    ],
    tags: ['Scale', 'Caching', 'Rate Limiting'],
  },
]

// Experience — timeline.
export const experience = [
  {
    id: 'erpdirect',
    company: 'ERPDirect.ai',
    role: 'AI Engineer',
    location: 'Hyderabad, India',
    period: '2025 — Present',
    current: true,
    points: [
      'Build and ship AI features across the company’s enterprise SaaS product suite — LLM integrations, document-extraction pipelines, and internal AI tooling using Python and FastAPI.',
      'Lead migration of a large multi-tenant SaaS platform (~175 screens) from React web to a bare React Native mobile app — covering auth, navigation, state management, and API integration.',
      'Developed a vision-LLM OCR pipeline for utility meter reading — per-meter structural metadata prevents order-of-magnitude billing errors, with a severity-tiered caution system for low-confidence reads.',
      'Identified and remediated production defects including a hardcoded auth bypass and a floating-point rounding error in bill generation affecting high-volume accounts.',
    ],
  },
  {
    id: 'makari',
    company: 'MAKARI Solutions',
    role: 'Data Analyst Intern',
    location: 'Hyderabad, India',
    period: 'May 2024 — June 2024',
    current: false,
    points: [
      'Analyzed 25,000+ retail transaction records using Python and Excel, extracting insights that supported inventory and pricing decisions.',
    ],
  },
]

// Education & certifications.
export const education = {
  school: 'Institute of Aeronautical Engineering',
  degree: 'B.Tech, Information Technology',
  location: 'Hyderabad, Telangana',
  period: 'Nov 2021 — May 2025',
  certifications: [
    { name: 'Data Analysis with Python', issuer: 'IBM / Coursera', year: '2025' },
    { name: 'ChatGPT Prompt Engineering', issuer: 'DeepLearning.AI', year: '2025' },
    { name: 'Python for Data Science', issuer: 'NPTEL / IIT Madras', year: '2023' },
  ],
}

// Section legend — drives the fixed right-edge manga "power-system" index.
export const sections = [
  { id: 'hero', num: '00', label: 'INDEX', nav: 'Home', jp: '表紙', accent: 'red' },
  { id: 'about', num: '01', label: 'PROFILE', nav: 'About', jp: '紹介', accent: 'blue' },
  { id: 'projects', num: '02', label: 'WORKS', nav: 'Projects', jp: '作品', accent: 'red' },
  { id: 'skills', num: '03', label: 'ARSENAL', nav: 'Skills', jp: '技術', accent: 'gold' },
  { id: 'experience', num: '04', label: 'RECORD', nav: 'Experience', jp: '経歴', accent: 'green' },
  { id: 'contact', num: '05', label: 'CONTACT', nav: 'Contact', jp: '連絡', accent: 'red' },
]

// Hero side legends — a manga "power-system" index, mirrored on both edges.
// Each glyph is a discipline; clicking jumps to the section that shows it.
export const legend = [
  { id: 'about', label: 'Enhancement', shape: 'cross', accent: 'red' },
  { id: 'projects', label: 'Emission', shape: 'star', accent: 'green' },
  { id: 'skills', label: 'Manipulation', shape: 'diamond', accent: 'violet' },
  { id: 'experience', label: 'Specialization', shape: 'circle', accent: 'gold' },
]
