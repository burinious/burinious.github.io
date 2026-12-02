/**
 * @typedef {'personal'|'client'|'institutional'|'employment'|'confidential'|'pending'} Disclosure
 * @typedef {'active'|'development'|'private'|'archived'|'pending'} ProjectStatus
 * @typedef {'verified-public'|'pending-confirmation'|'sanitized'} EvidenceState
 * @typedef {{slug:string,name:string,shortName:string,summary:string,disclosure:Disclosure,status:ProjectStatus,evidence:EvidenceState,featured:boolean,role:string,problem:string,requirements:string[],architecture:{label:string,name:string}[],stack:string[],decisions:string[],challenges:string[],results:string,statusDetail:string,links:{label:string,url:string}[],visual:string,accent:string}}
 */

export const allowedDisclosures = ['personal', 'client', 'institutional', 'employment', 'confidential', 'pending'];
export const allowedStatuses = ['active', 'development', 'private', 'archived', 'pending'];
export const allowedEvidenceStates = ['verified-public', 'pending-confirmation', 'sanitized'];

export const profile = {
  name: 'Akomolafe Ayoyinka',
  brand: 'Burinious',
  primaryRole: 'Product Systems Engineer',
  supportingRoles: ['Technical Product Manager', 'Full-Stack Product Builder', 'ICT Operations Manager'],
  location: 'Nigeria',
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
    'Public GitHub profile and a small set of learning repositories are available for review.',
    'The public portfolio currently contains older service copy and unsupported figures that are intentionally not carried forward.'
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
    title: 'ICT Operations & Product Systems',
    organization: 'Bamidele Olumilua University of Education, Science and Technology',
    type: 'Institutional work'
  },
  {
    date: 'Current',
    title: 'Founder / Product Builder',
    organization: 'B Web Solutions',
    type: 'Entrepreneurial work'
  },
  {
    date: 'Previous work',
    title: 'Full-stack product development',
    organization: 'B2B payments sector',
    type: 'Confidential engagement'
  }
];

const pending = 'Public evidence and release status require confirmation before publication.';

/** @type {Array<import('./data.js').Project>} */
export const projects = [
  {
    slug: 'sapatracker', name: 'SapaTracker', shortName: 'SapaTracker',
    summary: 'A practical system for making everyday financial pressure more visible and actionable.',
    disclosure: 'pending', status: 'development', evidence: 'pending-confirmation', featured: true,
    role: 'Product and engineering contribution — scope to confirm',
    problem: 'Translate a real-world tracking problem into a workflow that can be used consistently, without turning a personal tool into a noisy reporting exercise.',
    requirements: ['Fast capture of relevant inputs', 'Clear history and useful summaries', 'A calm workflow that supports repeat use'],
    architecture: [{ label: 'Input', name: 'Capture flow' }, { label: 'Logic', name: 'Rules & summaries' }, { label: 'Output', name: 'Actionable view' }],
    stack: ['Product system', 'Web application', 'Evidence pending'],
    decisions: ['Keep the first interaction short.', 'Prefer useful signals over decorative dashboards.', 'Treat the release state as development until verified.'],
    challenges: ['Scope and public release status are not confirmed in the available evidence.'],
    results: pending,
    statusDetail: 'Development-stage project; status and public link pending confirmation.',
    links: [], visual: 'tracking', accent: '#172338'
  },
  {
    slug: 'b2b-payments-platform', name: 'B2B Payments Platform', shortName: 'B2B Payments',
    summary: 'An anonymized payments product focused on business workflows, reliability, and clear operational states.',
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
    summary: 'A client-facing product concept for presenting nail work, services, and customer intent with clarity.',
    disclosure: 'client', status: 'pending', evidence: 'pending-confirmation', featured: true,
    role: 'Product and engineering contribution — client scope to confirm',
    problem: 'Give a beauty business a focused digital presence that helps people understand the work and take the next step.',
    requirements: ['Strong visual presentation', 'Service-oriented information architecture', 'Clear enquiry or booking path'],
    architecture: [{ label: 'Content', name: 'Portfolio story' }, { label: 'Experience', name: 'Service discovery' }, { label: 'Action', name: 'Enquiry path' }],
    stack: ['Client product', 'Web experience', 'Evidence pending'],
    decisions: ['Keep the work client-centred.', 'Do not assume screenshots or internal details are cleared for public use.', 'Separate concept quality from launch status.'],
    challenges: ['Public distribution approval and final release state are not confirmed.'],
    results: pending,
    statusDetail: 'Client work; public screenshots and outcome claims require approval.',
    links: [], visual: 'portfolio', accent: '#302126'
  },
  {
    slug: 'exam-pilot', name: 'Exam Pilot', shortName: 'Exam Pilot',
    summary: 'An education workflow exploring grounded practice and feedback around course materials.',
    disclosure: 'pending', status: 'development', evidence: 'pending-confirmation', featured: true,
    role: 'Product and engineering contribution — scope to confirm',
    problem: 'Help learners move from passive notes to focused practice and feedback while keeping the source material visible.',
    requirements: ['Material-aware practice flow', 'Useful feedback with clear boundaries', 'A learner experience that stays focused'],
    architecture: [{ label: 'Material', name: 'Course context' }, { label: 'Practice', name: 'Question loop' }, { label: 'Feedback', name: 'Review signal' }],
    stack: ['Education product', 'AI-assisted workflow', 'Evidence pending'],
    decisions: ['Keep source grounding visible.', 'Make development-stage boundaries explicit.', 'Avoid presenting an AI output as authority.'],
    challenges: ['Public repository ownership, release status, and implementation evidence require confirmation.'],
    results: pending,
    statusDetail: 'Development-stage education product; public evidence pending confirmation.',
    links: [], visual: 'learning', accent: '#20243c'
  },
  {
    slug: 'bouesti-ai-assistant', name: 'BOUESTI AI Assistant', shortName: 'BOUESTI AI',
    summary: 'An institutional AI assistant concept for making information access more direct and useful.',
    disclosure: 'institutional', status: 'development', evidence: 'pending-confirmation', featured: true,
    role: 'Institutional product and systems contribution — scope to confirm',
    problem: 'Reduce friction between institutional information and the people who need it, while keeping trust and operational ownership visible.',
    requirements: ['Clear question-to-answer flow', 'Bounded information sources', 'A path for correction and escalation'],
    architecture: [{ label: 'User', name: 'Question' }, { label: 'System', name: 'Grounded response' }, { label: 'Ops', name: 'Review loop' }],
    stack: ['Institutional system', 'AI-assisted workflow', 'Evidence pending'],
    decisions: ['Treat the assistant as an interface to owned information.', 'Make uncertainty and escalation part of the product.', 'Avoid claiming deployment or adoption without evidence.'],
    challenges: ['Institutional scope, internal URLs, and release evidence are not public.'],
    results: pending,
    statusDetail: 'Institutional development work; internal details intentionally omitted.',
    links: [], visual: 'assistant', accent: '#182b32'
  },
  {
    slug: 'bouesti-id-manager', name: 'BOUESTI ID Manager', shortName: 'ID Manager',
    summary: 'An institutional identity workflow focused on managing records and the operational steps around them.',
    disclosure: 'institutional', status: 'development', evidence: 'pending-confirmation', featured: true,
    role: 'Institutional product and systems contribution — scope to confirm',
    problem: 'Support a more coherent identity-management workflow for an institution with many people, records, and operational handoffs.',
    requirements: ['Structured identity records', 'Role-aware operational workflow', 'Safe handling of institutional data'],
    architecture: [{ label: 'Records', name: 'Identity data' }, { label: 'Workflow', name: 'Review & issue' }, { label: 'Operations', name: 'Ownership' }],
    stack: ['Institutional system', 'Operations workflow', 'Evidence pending'],
    decisions: ['Prioritize correctness and traceability.', 'Keep confidential data out of the portfolio.', 'Show system responsibility rather than fabricated UI screens.'],
    challenges: ['No public screenshots, metrics, or deployment details are included without approval.'],
    results: pending,
    statusDetail: 'Institutional development work; sanitized case study only.',
    links: [], visual: 'identity', accent: '#22251c'
  },
  {
    slug: 'oju-luxe-hair', name: 'Oju Luxe Hair', shortName: 'Oju Luxe',
    summary: 'A client digital experience for making a beauty brand feel discoverable, credible, and easy to contact.',
    disclosure: 'client', status: 'pending', evidence: 'pending-confirmation', featured: false,
    role: 'Product and engineering contribution — client scope to confirm',
    problem: 'Translate a brand and its offer into a web experience that supports confidence and enquiry.',
    requirements: ['Brand-led presentation', 'Mobile-first discovery', 'Clear conversion path'],
    architecture: [{ label: 'Brand', name: 'Visual language' }, { label: 'Content', name: 'Offer & proof' }, { label: 'Action', name: 'Contact' }],
    stack: ['Client product', 'Web experience', 'Evidence pending'],
    decisions: ['Keep the product focused on the client’s real offer.', 'Do not publish unapproved assets.', 'Avoid implying launch or performance without confirmation.'],
    challenges: ['Public evidence and client approval are pending.'],
    results: pending,
    statusDetail: 'Client work; public release evidence pending confirmation.',
    links: [], visual: 'brand', accent: '#302319'
  },
  {
    slug: 'amaya-advisory', name: 'Amaya Advisory', shortName: 'Amaya',
    summary: 'A professional-services experience shaped around clarity, trust, and a focused next step.',
    disclosure: 'client', status: 'pending', evidence: 'pending-confirmation', featured: false,
    role: 'Product and engineering contribution — client scope to confirm',
    problem: 'Help an advisory service explain its value without burying the path to a conversation.',
    requirements: ['Clear positioning', 'Trust-building information architecture', 'Low-friction contact path'],
    architecture: [{ label: 'Positioning', name: 'Value story' }, { label: 'Proof', name: 'Relevant context' }, { label: 'Action', name: 'Conversation' }],
    stack: ['Client product', 'Web experience', 'Evidence pending'],
    decisions: ['Use editorial hierarchy to support trust.', 'Keep claims tied to supplied information.', 'Treat final launch state as pending until confirmed.'],
    challenges: ['Public case-study evidence and client approval are pending.'],
    results: pending,
    statusDetail: 'Client work; public evidence pending confirmation.',
    links: [], visual: 'advisory', accent: '#222c31'
  },
  {
    slug: 'bbot', name: 'BBot', shortName: 'BBot',
    summary: 'An automation and assistant concept exploring how a small interface can make repeated work easier.',
    disclosure: 'pending', status: 'development', evidence: 'pending-confirmation', featured: false,
    role: 'Product and engineering contribution — scope to confirm',
    problem: 'Turn a repeated interaction into a dependable, understandable workflow.',
    requirements: ['Clear intent capture', 'Bounded automation', 'Recoverable failure states'],
    architecture: [{ label: 'Intent', name: 'User prompt' }, { label: 'Logic', name: 'Task handling' }, { label: 'Outcome', name: 'Useful response' }],
    stack: ['Automation', 'AI-assisted workflow', 'Evidence pending'],
    decisions: ['Start with a narrow job to be done.', 'Make automation boundaries visible.', 'Avoid overstating capability.'],
    challenges: ['Project scope and public release status require confirmation.'],
    results: pending,
    statusDetail: 'Development-stage project; evidence pending confirmation.',
    links: [], visual: 'bot', accent: '#182825'
  },
  {
    slug: 'markethub', name: 'MarketHub', shortName: 'MarketHub',
    summary: 'A marketplace workflow concept connecting discovery, trust, and transaction intent.',
    disclosure: 'pending', status: 'development', evidence: 'pending-confirmation', featured: false,
    role: 'Product and engineering contribution — scope to confirm',
    problem: 'Make it easier for people to find relevant offers and understand what happens next.',
    requirements: ['Structured discovery', 'Useful listing context', 'A clear next action'],
    architecture: [{ label: 'Supply', name: 'Listings' }, { label: 'Discovery', name: 'Search & browse' }, { label: 'Intent', name: 'Contact or buy' }],
    stack: ['Marketplace', 'Web application', 'Evidence pending'],
    decisions: ['Keep discovery legible.', 'Treat trust signals as product infrastructure.', 'Hold outcome claims until verified.'],
    challenges: ['Project classification and public evidence require confirmation.'],
    results: pending,
    statusDetail: 'Development-stage project; evidence pending confirmation.',
    links: [], visual: 'market', accent: '#292319'
  },
  {
    slug: 'itanoria', name: 'ITANORIA', shortName: 'ITANORIA',
    summary: 'A digital product concept built around making a complex story or service easier to navigate.',
    disclosure: 'pending', status: 'development', evidence: 'pending-confirmation', featured: false,
    role: 'Product and engineering contribution — scope to confirm',
    problem: 'Create a more coherent digital path through information, intent, and action.',
    requirements: ['Clear information structure', 'Distinctive product identity', 'A practical route to action'],
    architecture: [{ label: 'Context', name: 'Information' }, { label: 'Experience', name: 'Guided flow' }, { label: 'Action', name: 'Next step' }],
    stack: ['Digital product', 'Web experience', 'Evidence pending'],
    decisions: ['Let hierarchy carry the experience.', 'Keep the interface purposeful.', 'Separate concept work from launch claims.'],
    challenges: ['Project scope, ownership, and public evidence require confirmation.'],
    results: pending,
    statusDetail: 'Development-stage project; evidence pending confirmation.',
    links: [], visual: 'itano', accent: '#232436'
  }
];

export const homepageProjects = projects.filter((project) => project.featured);
