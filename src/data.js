/**
 * @typedef {'personal'|'client'|'institutional'|'employment'|'confidential'|'pending'} Disclosure
 * @typedef {'active'|'development'|'private'|'archived'|'pending'} ProjectStatus
 * @typedef {'verified-public'|'pending-confirmation'|'sanitized'} EvidenceState
 * @typedef {{slug:string,name:string,shortName:string,summary:string,publicStatus:string,disclosure:Disclosure,status:ProjectStatus,evidence:EvidenceState,featured:boolean,role:string,problem:string,requirements:string[],architecture:{label:string,name:string}[],stack:string[],decisions:string[],challenges:string[],results:string,statusDetail:string,links:{label:string,url:string}[],visual:string,accent:string}}
 */

export const allowedDisclosures = ['personal', 'client', 'institutional', 'employment', 'confidential', 'pending'];
export const allowedStatuses = ['active', 'development', 'private', 'archived', 'pending'];
export const allowedEvidenceStates = ['verified-public', 'pending-confirmation', 'sanitized'];

export const profile = {
  name: 'Akomolafe Ayoyinka',
  brand: 'Burinious',
  primaryRole: 'Product Systems Engineer',
  supportingRoles: ['Technical Product Manager', 'Full-Stack Product Builder', 'ICT Operations Manager'],
  currentOrganization: 'Bamidele Olumilua University of Education, Science and Technology',
  headline: 'I turn complex problems into practical digital systems.',
  intro: 'I design, develop, and manage digital products, institutional systems, business applications, SaaS platforms, and AI-assisted solutions.',
  bio: 'My work sits at the seam between product intent and reliable implementation: clarifying the problem, shaping the system, and helping the people around it operate well.',
  email: 'akomolafeayoyinka@gmail.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/burinious' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/burinious' }
  ],
  publicEvidence: [
    'My GitHub profile includes public repositories you can explore.',
    'Client and institutional case studies describe workflows. Source code, private records and internal screens stay with their owners.'
  ]
};

export const capabilities = [
  { number: '01', name: 'Product systems', detail: 'From problem framing to usable workflows' },
  { number: '02', name: 'Full-stack delivery', detail: 'Interfaces, APIs, data, and release paths' },
  { number: '03', name: 'Technical product management', detail: 'Requirements, trade-offs, and team clarity' },
  { number: '04', name: 'ICT operations', detail: 'Institutional technology that keeps moving' },
  { number: '05', name: 'AI-assisted workflows', detail: 'Practical automation with explicit boundaries' }
];

export const experience = [
  {
    date: 'Current',
    title: 'Higher Operations Manager',
    organization: 'Bamidele Olumilua University of Education, Science and Technology',
    type: 'Institutional work'
  },
  {
    date: 'Current',
    title: 'Founder / Product Builder',
    organization: 'Burinious Web Solutions (B Web Solutions)',
    type: 'Entrepreneurial work'
  },
  {
    date: 'Current',
    title: 'Full-stack product development',
    organization: 'B2B payments sector',
    type: 'Confidential engagement'
  }
];

/** @type {Array<import('./data.js').Project>} */
export const projects = [
  {
    slug: 'sapatracker', name: 'SapaTracker', shortName: 'SapaTracker',
    summary: 'A personal finance app for budgets, subscriptions, loan tracking, and an optional AI money coach.',
    publicStatus: 'Personal product', disclosure: 'personal', status: 'development', evidence: 'pending-confirmation', featured: true,
    role: 'Founder and sole engineer',
    problem: 'Make everyday finance tracking useful across budgets, subscriptions, loans, and money-coaching workflows without making the product noisy.',
    requirements: ['Budget and subscription tracking', 'Loan tracking and useful summaries', 'Offline saving with an optional cloud mode'],
    architecture: [{ label: 'Capture', name: 'Finance inputs' }, { label: 'Logic', name: 'Budgets & rules' }, { label: 'Guidance', name: 'AI money coach' }],
    stack: ['React', 'Vite', 'Firebase', 'Capacitor (Android)'],
    decisions: ['Enforce per-user data isolation with tested security rules.', 'Support offline saving and a free on-device mode.', 'Keep Android release steps approval-gated.'],
    challenges: ['Balancing privacy, offline use, and optional cloud features in a personal finance workflow.'],
    results: 'No public performance metrics are claimed; the project is described through its implemented workflows and engineering choices.',
    statusDetail: 'Personal product in development; web and Android work described at a high level.',
    links: [], visual: 'tracking', accent: '#172338'
  },
  {
    slug: 'b2b-payments-platform', name: 'B2B Payments Platform', shortName: 'B2B Payments',
    summary: 'An anonymized payments product focused on business workflows, reliability, and clear operational states.',
    publicStatus: 'Private / anonymized',
    disclosure: 'confidential', status: 'private', evidence: 'sanitized', featured: true,
    role: 'Full-stack product development in the B2B payments sector',
    problem: 'Support business payment operations with product flows that make transaction state, exceptions, and next actions easier to understand.',
    requirements: ['Reliable transaction workflows', 'Clear operational visibility', 'Safe handling of confidential business context'],
    architecture: [{ label: 'Interface', name: 'Business workflow' }, { label: 'Services', name: 'Payment logic' }, { label: 'Ops', name: 'State & exceptions' }],
    stack: ['Full-stack product', 'B2B payments', 'Confidential systems'],
    decisions: ['Use only an anonymized project name.', 'Describe system responsibilities without exposing private implementation.', 'Do not publish financial figures, URLs, source code, or screenshots.'],
    challenges: ['Balancing useful case-study detail with confidentiality constraints.'],
    results: 'No public metrics or outcome claims are included; evidence is intentionally sanitized.',
    statusDetail: 'Private/confidential engagement; sanitized description only.',
    links: [], visual: 'payments', accent: '#1e2a22'
  },
  {
    slug: 'nailfolio', name: 'NailFolio', shortName: 'NailFolio',
    summary: 'A directory where visitors discover nail artists, browse galleries, and find an artist’s preferred booking or enquiry channel.',
    publicStatus: 'Client directory', disclosure: 'client', status: 'pending', evidence: 'pending-confirmation', featured: true,
    role: 'Full-stack engineering',
    problem: 'Connect directory listings with the artists who maintain them and the visitors exploring their work.',
    requirements: ['Artist discovery', 'Claimable artist profiles', 'Photo galleries and booking preferences'],
    architecture: [{ label: 'Browse', name: 'Artist directory' }, { label: 'Explore', name: 'Portfolio gallery' }, { label: 'Connect', name: 'Booking channel' }],
    stack: ['Artist profiles', 'Media storage', 'Listing ownership'],
    decisions: ['Tie listing management to an artist account.', 'Let each artist control the booking information on their profile.'],
    challenges: ['Keep account ownership and profile media consistent during platform migration.'],
    results: 'The directory connects discovery, profile galleries and artist-managed booking information.',
    statusDetail: 'Client platform. This case study covers public-facing workflows.',
    links: [], visual: 'portfolio', accent: '#302126'
  },
  {
    slug: 'exam-pilot', name: 'Exam Pilot', shortName: 'Exam Pilot',
    summary: 'An institutional examination scheduling application for planning timetables, allocating halls, and publishing exam schedules.',
    publicStatus: 'Institutional application', disclosure: 'institutional', status: 'development', evidence: 'pending-confirmation', featured: true,
    role: 'Co-developer',
    problem: 'Coordinate examination scheduling across courses, halls, and publication steps for an institution.',
    requirements: ['Timetable scheduling', 'Hall allocation', 'Schedule publication and exports'],
    architecture: [{ label: 'Exams', name: 'Course data' }, { label: 'Schedule', name: 'Timetable logic' }, { label: 'Operations', name: 'Publish & export' }],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
    decisions: ['Keep scheduling, allocation, and publication as distinct steps.', 'Make operational ownership visible.', 'Keep institutional data out of the public case study.'],
    challenges: ['Coordinating timetable changes and operational handoffs without exposing institutional data.'],
    results: 'No public performance metrics are claimed; this portfolio describes the application boundary and scheduling workflow.',
    statusDetail: 'Institutional examination scheduling application; public details are limited to the system boundary.',
    links: [], visual: 'learning', accent: '#20243c'
  },
  {
    slug: 'bouesti-ai-assistant', name: 'BOUESTI AI Assistant', shortName: 'BOUESTI AI',
    summary: 'An independent campus AI assistant prototype with a governed knowledge base and review workflow for clearer information access.',
    publicStatus: 'Independent prototype',
    disclosure: 'institutional', status: 'development', evidence: 'pending-confirmation', featured: true,
    role: 'Product and systems contribution',
    problem: 'Make institutional information easier to access while keeping source attribution, review dates, and human ownership visible.',
    requirements: ['Governed knowledge base', 'Draft, review, and publish workflow', 'Source attribution and review dates'],
    architecture: [{ label: 'Knowledge', name: 'Owned information' }, { label: 'Review', name: 'Draft & approve' }, { label: 'Answer', name: 'Grounded response' }],
    stack: ['AI-assisted workflow', 'Knowledge governance', 'Institutional system'],
    decisions: ['Treat the assistant as an interface to owned information.', 'Require draft and review before publishing.', 'Keep it independent from official university service claims.'],
    challenges: ['Keeping source ownership, review dates, and escalation visible in an institutional context.'],
    results: 'No deployment or adoption claims are made; the public description focuses on governance and workflow.',
    statusDetail: 'Independent prototype for campus information.',
    links: [], visual: 'assistant', accent: '#182b32'
  },
  {
    slug: 'bouesti-id-manager', name: 'BOUESTI ID Manager', shortName: 'ID Manager',
    summary: 'An institutional identity workflow focused on managing records and the operational steps around them.',
    publicStatus: 'Institutional workflow',
    disclosure: 'institutional', status: 'development', evidence: 'pending-confirmation', featured: true,
    role: 'Product and systems contribution',
    problem: 'Support a more coherent identity-management workflow for an institution with many people, records, and operational handoffs.',
    requirements: ['Structured identity records', 'Role-aware operational workflow', 'Safe handling of institutional data'],
    architecture: [{ label: 'Records', name: 'Identity data' }, { label: 'Workflow', name: 'Review & issue' }, { label: 'Operations', name: 'Ownership' }],
    stack: ['Institutional workflow', 'Identity records', 'Review and issue'],
    decisions: ['Prioritize correctness and traceability.', 'Keep confidential data out of the portfolio.', 'Show system responsibility rather than fabricated UI screens.'],
    challenges: ['No public screenshots, metrics, or deployment details are included.'],
    results: 'No public performance or deployment claims are made; the case study is limited to the workflow boundary.',
    statusDetail: 'Institutional work; public details are intentionally scoped to the workflow.',
    links: [], visual: 'identity', accent: '#22251c'
  },
  {
    slug: 'oju-luxe-hair', name: 'Oju Luxe Hair', shortName: 'Oju Luxe',
    summary: 'A client web experience for making a hair brand discoverable, credible, and easy to contact.',
    publicStatus: 'Client web experience', disclosure: 'client', status: 'pending', evidence: 'pending-confirmation', featured: false,
    role: 'Client-facing product contribution',
    problem: 'Translate a brand and its offer into a web experience that supports confidence and enquiry.',
    requirements: ['Brand-led presentation', 'Mobile-first discovery', 'Clear conversion path'],
    architecture: [{ label: 'Brand', name: 'Visual language' }, { label: 'Content', name: 'Offer & proof' }, { label: 'Action', name: 'Contact' }],
    stack: ['Client web experience', 'Brand presentation', 'Contact flow'],
    decisions: ['Keep the product focused on the client’s real offer.', 'Do not publish unapproved assets.', 'Avoid implying launch or performance without confirmation.'],
    challenges: ['Client approval and public distribution remain restricted.'],
    results: 'No launch or performance claims are made; the public description is limited to the experience boundary.',
    statusDetail: 'Client work; public details are limited to the product experience boundary.',
    links: [], visual: 'brand', accent: '#302319'
  },
  {
    slug: 'amaya-advisory', name: 'Amaya Advisory', shortName: 'Amaya',
    summary: 'A professional-services web experience shaped around clarity, trust, and a focused next step.',
    publicStatus: 'Client web concept',
    disclosure: 'client', status: 'pending', evidence: 'pending-confirmation', featured: false,
    role: 'Client-facing product contribution',
    problem: 'Help an advisory service explain its value without burying the path to a conversation.',
    requirements: ['Clear positioning', 'Trust-building information architecture', 'Low-friction contact path'],
    architecture: [{ label: 'Positioning', name: 'Value story' }, { label: 'Proof', name: 'Relevant context' }, { label: 'Action', name: 'Conversation' }],
    stack: ['Client web experience', 'Service positioning', 'Conversation path'],
    decisions: ['Use editorial hierarchy to support trust.', 'Keep claims tied to supplied information.', 'Treat the final launch state as unconfirmed until approved.'],
    challenges: ['Client approval and public distribution remain restricted.'],
    results: 'No launch or performance claims are made; the public description is limited to the experience boundary.',
    statusDetail: 'Client work; public details are limited to the product experience boundary.',
    links: [], visual: 'advisory', accent: '#222c31'
  },
  {
    slug: 'bbot', name: 'BBot', shortName: 'BBot',
    summary: 'A private workspace for capturing project tasks, setting deadlines, and reviewing daily priorities.',
    publicStatus: 'Private workspace', disclosure: 'personal', status: 'private', evidence: 'pending-confirmation', featured: false,
    role: 'Product and engineering',
    problem: 'Bring project tasks and deadlines together in a daily work queue.',
    requirements: ['Project creation', 'Task capture', 'Daily priorities'],
    architecture: [{ label: 'Organize', name: 'Project' }, { label: 'Capture', name: 'Task and deadline' }, { label: 'Review', name: 'Today’s priorities' }],
    stack: ['Next.js', 'Supabase', 'PostgreSQL'],
    decisions: ['Keep the workspace single-user.', 'Group tasks by project and surface deadlines in the daily view.'],
    challenges: ['Keep the daily view focused while retaining project context.'],
    results: 'Tasks can be captured against a project and reviewed by deadline.',
    statusDetail: 'Personal workspace with restricted access.',
    links: [], visual: 'bot', accent: '#182825'
  },
  {
    slug: 'markethub', name: 'MarketHub', shortName: 'MarketHub',
    summary: 'A marketplace workflow concept connecting discovery, trust, and transaction intent.',
    publicStatus: 'Marketplace concept',
    disclosure: 'pending', status: 'development', evidence: 'pending-confirmation', featured: false,
    role: 'Product and engineering project',
    problem: 'Make it easier for people to find relevant offers and understand what happens next.',
    requirements: ['Structured discovery', 'Useful listing context', 'A clear next action'],
    architecture: [{ label: 'Supply', name: 'Listings' }, { label: 'Discovery', name: 'Search & browse' }, { label: 'Intent', name: 'Contact or buy' }],
    stack: ['Marketplace', 'Web application', 'Discovery workflow'],
    decisions: ['Keep discovery legible.', 'Treat trust signals as product infrastructure.', 'Hold outcome claims until verified.'],
    challenges: ['Project scope and public distribution details are intentionally limited.'],
    results: 'No launch or performance claims are made; the project is described as a marketplace concept.',
    statusDetail: 'Development-stage marketplace concept; public details are intentionally limited.',
    links: [], visual: 'market', accent: '#292319'
  },
  {
    slug: 'itanoria', name: 'ITANORIA', shortName: 'ITANORIA',
    summary: 'A Yoruba history and folklore storytelling project for automated short-form video production.',
    publicStatus: 'Storytelling automation',
    disclosure: 'pending', status: 'development', evidence: 'pending-confirmation', featured: false,
    role: 'Product and engineering project',
    problem: 'Turn Yoruba history and folklore into a repeatable storytelling workflow and automated short-form video output.',
    requirements: ['Source-led Yoruba history and folklore stories', 'Narrative scripting for short-form video', 'Repeatable automated production workflow'],
    architecture: [{ label: 'Source', name: 'History & folklore' }, { label: 'Story', name: 'Narrative script' }, { label: 'Video', name: 'Short-form output' }],
    stack: ['Storytelling workflow', 'Short-form video', 'Automation'],
    decisions: ['Preserve story context and attribution.', 'Keep the production steps repeatable.', 'Separate project direction from audience or performance claims.'],
    challenges: ['Balancing cultural context, narrative clarity, and repeatable video production.'],
    results: 'No audience or performance metrics are claimed; the project is described through its storytelling and production workflow.',
    statusDetail: 'Development-stage Yoruba history and folklore storytelling and automated short-form video project.',
    links: [], visual: 'itano', accent: '#232436'
  }
];

export const homepageProjects = projects.filter((project) => project.featured);
