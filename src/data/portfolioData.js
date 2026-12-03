export const PROFILE = {
  brand: 'ISHAK.',
  firstName: 'ISHAK',
  lastName: 'SHEIKH',
  fullName: 'Ishak Sheikh',
  eyebrow: '// BACKEND SOFTWARE ENGINEER • AI BUILDER',
  subtitle: 'PYTHON & DJANGO / REST APIS • AI & AUTOMATION',
  tagline:
    'Building scalable backend systems, REST APIs, AI/LLM integrations, WhatsApp/Meta automation, and real-time applications.',
  location: 'Bangladesh',
  availability: 'Open to Opportunities',
  email: 'ishak.sk074@gmail.com',
  whatsappNumber: '8801902763422',
  whatsappDisplay: '+880 1902-763422',
  github: 'https://github.com/ishak174363',
  linkedin: 'https://www.linkedin.com/in/ishak074/',
  instagram: 'https://www.instagram.com/ishk_074?avpt=NDJleTljaXB2cHJx',
  instagramHandle: '@ishk_074',
  portrait: '/ishak.jpg',
  bioParagraphs: [
    'I’m a Backend Software Engineer specializing in Python, Django, Django REST Framework, API development, automation, and AI integration.',
    'I build scalable and secure backend systems, including REST APIs, SaaS applications, AI-powered solutions, payment integrations, WhatsApp/Meta automation, and real-time applications.',
    'I enjoy solving complex backend problems and turning business requirements into reliable, maintainable, and production-ready applications.',
  ],
  coreTechnologies: [
    'Python',
    'Django',
    'DRF',
    'PostgreSQL',
    'Redis',
    'Celery',
    'Django Channels',
    'OpenAI',
    'Google Gemini',
    'Stripe',
    'Meta APIs',
  ],
  areasOfFocus: [
    'Backend Systems & REST APIs',
    'AI / LLM Integrations',
    'WhatsApp & Meta Automation',
    'Real-Time Apps & Payment Flows',
  ],
  education: [
    {
      degree: 'Master in Information Technology (MIT)',
      institution: 'Institute of Information Technology (IIT), Jahangirnagar University',
      tag: 'POSTGRADUATE',
    },
    {
      degree: 'B.Sc. in Computer Science & Engineering (CSE)',
      institution: 'Faridpur Engineering College',
      tag: 'UNDERGRADUATE',
    },
  ],
};

export const HERO_STATS = [
  {
    value: 5,
    suffix: '+',
    label: 'FEATURED AI & BACKEND APPS',
    sub: 'Production-Ready Systems',
  },
  {
    value: 15,
    suffix: '+',
    label: 'CORE TECHNOLOGIES',
    sub: 'Python • Django • AI • Async',
  },
  {
    value: 160,
    suffix: '+',
    label: 'GLOBAL API ENDPOINTS & RATES',
    sub: 'Real-Time Integrations',
  },
];

export const PROJECTS = [
  {
    index: '01',
    title: 'AI-CV-Resume-Screener',
    category: 'AI / LLM BACKEND API',
    summary:
      'AI-powered CV screening and candidate ranking API — POST a job description plus resumes and receive structured, ranked candidates with reasoning.',
    tech: ['Python', 'REST API', 'LLM Screening', 'JSON Scoring'],
    github: 'https://github.com/ishak174363/AI-CV-Resume-Screener',
    previewType: 'api-score',
    metrics: [
      { label: 'POST /screen', value: '200 OK' },
      { label: 'Ranking', value: 'AI Reasoned' },
    ],
  },
  {
    index: '02',
    title: 'Bangla-AI',
    category: 'FULL-STACK AI PLATFORM',
    summary:
      'Comprehensive AI-powered application combining a robust Django backend architecture with a responsive React + Vite frontend experience.',
    tech: ['Django', 'Python', 'React', 'Vite'],
    github: 'https://github.com/ishak174363/Bangla-AI',
    previewType: 'chat-wave',
    metrics: [
      { label: 'Backend', value: 'Django' },
      { label: 'Frontend', value: 'React / Vite' },
    ],
  },
  {
    index: '03',
    title: 'Gemini Sales Telegram Bot',
    category: 'BOT & LLM AUTOMATION',
    summary:
      'Intelligent sales assistant for "Delicios Pizzo" powered by Google Gemini API — handles menu suggestions, order placement, and natural conversation.',
    tech: ['Python', 'Gemini API', 'Telegram Bot', 'Automation'],
    github: 'https://github.com/ishak174363/Telegram-Bot-_Integrated-with-GEMINI-API',
    previewType: 'bot-flow',
    metrics: [
      { label: 'Assistant', value: 'Delicios Pizzo' },
      { label: 'Engine', value: 'Gemini API' },
    ],
  },
  {
    index: '04',
    title: 'Weather-Forecast',
    category: 'DRF & TAILWIND APP',
    summary:
      'Professional weather forecasting web application powered by a Django REST Framework backend and a bespoke Tailwind CSS interface.',
    tech: ['Django REST', 'Python', 'Tailwind CSS', 'External API'],
    github: 'https://github.com/ishak174363/Weather-Forecast',
    previewType: 'telemetry',
    metrics: [
      { label: 'API Layer', value: 'DRF' },
      { label: 'UI', value: 'Tailwind CSS' },
    ],
  },
  {
    index: '05',
    title: 'Currency-Converter',
    category: 'CLOUD FULL-STACK APP',
    summary:
      'Full-stack real-time currency converter supporting 160+ world currencies with live exchange rates, responsive UI, and cloud deployment.',
    tech: ['Python', 'Full-Stack', '160+ Currencies', 'Cloud Deploy'],
    github: 'https://github.com/ishak174363/Currency-Converter',
    previewType: 'fx-chart',
    metrics: [
      { label: 'Coverage', value: '160+ FX' },
      { label: 'Rates', value: 'Real-Time' },
    ],
  },
];

export const SERVICES = [
  {
    index: '01',
    title: 'Backend APIs & SaaS Architecture',
    badge: 'DJANGO • DRF • POSTGRES',
    description:
      'Design and build scalable, well-documented REST APIs, multi-tenant SaaS backends, role-based auth, and optimized PostgreSQL data models ready for production traffic.',
    deliverables: ['RESTful APIs', 'Auth & Permissions', 'PostgreSQL Modeling'],
  },
  {
    index: '02',
    title: 'AI / LLM Powered Apps & Agents',
    badge: 'OPENAI • GEMINI',
    description:
      'Integrate OpenAI and Google Gemini into real workflows — from CV screening & ranking pipelines to conversational assistants, prompt orchestration, and structured JSON outputs.',
    deliverables: ['OpenAI & Gemini', 'Screening Pipelines', 'Structured AI APIs'],
  },
  {
    index: '03',
    title: 'WhatsApp, Meta & Payment Automation',
    badge: 'META APIS • STRIPE',
    description:
      'Automate customer journeys using WhatsApp & Meta APIs, webhook verification, automated order bots, and secure Stripe checkout & subscription billing integrations.',
    deliverables: ['WhatsApp / Meta Webhooks', 'Stripe Billing', 'Order Automation'],
  },
  {
    index: '04',
    title: 'Real-Time Systems & Background Queues',
    badge: 'CELERY • REDIS • CHANNELS',
    description:
      'Build low-latency WebSocket features with Django Channels alongside reliable asynchronous task pipelines, scheduled jobs, and high-speed caching using Celery and Redis.',
    deliverables: ['Django Channels', 'Celery Workers', 'Redis Caching'],
  },
  {
    index: '05',
    title: 'Full-Stack Web Applications',
    badge: 'DJANGO • REACT • TAILWIND',
    description:
      'Ship complete end-to-end web products pairing clean Python/Django backends with responsive Tailwind CSS, Bootstrap, or React/Vite interfaces.',
    deliverables: ['End-to-End Delivery', 'Responsive UI', 'Cloud Deployment'],
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    level: 'CORE',
    items: ['Python', 'C', 'C++'],
    note: 'Primary backend engineering in Python with strong CS fundamentals in C/C++.',
  },
  {
    title: 'Backend Frameworks',
    level: 'ADVANCED',
    items: ['Django', 'Django REST Framework', 'REST APIs'],
    note: 'Production API architecture, serialization, auth, and SaaS multi-tenancy.',
  },
  {
    title: 'Async & Real-Time',
    level: 'ADVANCED',
    items: ['Celery', 'Django Channels', 'WebSockets'],
    note: 'Distributed background job queues and real-time event streaming.',
  },
  {
    title: 'Databases & Caching',
    level: 'PROFICIENT',
    items: ['PostgreSQL', 'Redis'],
    note: 'Relational schema optimization, indexing, and in-memory caching/brokerage.',
  },
  {
    title: 'AI, Payments & Automation',
    level: 'ADVANCED',
    items: ['OpenAI', 'Google Gemini', 'Stripe', 'Meta / WhatsApp APIs'],
    note: 'LLM pipelines, Telegram/WhatsApp bots, webhooks, and third-party APIs.',
  },
  {
    title: 'Frontend & Dev Tools',
    level: 'PROFICIENT',
    items: ['HTML', 'CSS', 'Bootstrap', 'Tailwind CSS', 'Git', 'GitHub', 'Docker (Basic)'],
    note: 'Clean UI integration, version control workflows, and container basics.',
  },
];

export const TECH_STACK_TILES = [
  { name: 'Python', short: 'Py', category: 'Language' },
  { name: 'Django', short: 'Dj', category: 'Framework' },
  { name: 'DRF', short: 'API', category: 'REST APIs' },
  { name: 'PostgreSQL', short: 'PG', category: 'Database' },
  { name: 'Redis', short: 'Rd', category: 'Cache' },
  { name: 'Celery', short: 'Ce', category: 'Workers' },
  { name: 'Channels', short: 'WS', category: 'Real-Time' },
  { name: 'OpenAI', short: 'AI', category: 'LLM' },
  { name: 'Gemini', short: 'Gm', category: 'LLM' },
  { name: 'Stripe', short: 'St', category: 'Payments' },
  { name: 'Meta APIs', short: 'WA', category: 'Automation' },
  { name: 'Tailwind', short: 'TW', category: 'Frontend' },
  { name: 'Git / GitHub', short: 'Git', category: 'VCS' },
  { name: 'Docker', short: 'Dk', category: 'Containers' },
];
