import { capabilities, experience, homepageProjects, profile, projects } from './data.js';
import { resumeConfig } from './config.js';

const app = document.querySelector('#app');
const header = document.querySelector('[data-site-header]');
const footer = document.querySelector('[data-site-footer]');
const confidentialProjectLabel = 'B2B Payments Platform';

const escapeHtml = (value = '') => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

const externalLink = (link) => `<a href="${escapeHtml(link.url)}" target="_blank" rel="noreferrer">${escapeHtml(link.label)} <span aria-hidden="true">↗</span></a>`;

const icons = {
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20.4 15.2A8.5 8.5 0 0 1 8.8 3.6 8.5 8.5 0 1 0 20.4 15.2Z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>'
};

const disclosureLabels = {
  personal: 'Personal product', client: 'Client engagement', institutional: 'Institutional system',
  employment: 'Employment contribution', confidential: 'Confidential / anonymized', pending: 'Classification pending'
};

const statusLabels = {
  active: 'Active', development: 'In development', private: 'Private', archived: 'Archived', pending: 'Status pending'
};

const evidenceLabels = {
  'verified-public': 'Public evidence', 'pending-confirmation': 'Evidence pending', sanitized: 'Sanitized evidence'
};

function currentRoute() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [path] = raw.split('?');
  return path.startsWith('/') ? path : `/${path}`;
}

function activePage(path) {
  if (path === '/') return 'home';
  if (path.startsWith('/work')) return 'work';
  return path.slice(1);
}

function renderHeader() {
  const current = activePage(currentRoute());
  const theme = document.documentElement.dataset.theme || 'dark';
  const themeLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  header.innerHTML = `
    <a class="brand" href="#/" aria-label="Burinious home">
      <span class="brand-mark" aria-hidden="true">B</span>
      <span class="brand-word">Burinious</span>
      <span class="brand-sub">/ systems</span>
    </a>
    <nav class="site-nav" data-nav aria-label="Primary navigation">
      ${navLink('/', 'Home', current, 'home')}
      ${navLink('/about', 'About', current, 'about')}
      ${navLink('/work', 'Work', current, 'work')}
      ${navLink('/contact', 'Contact', current, 'contact')}
    </nav>
    <div class="header-actions">
      <button class="icon-button" type="button" data-theme-toggle aria-label="${themeLabel}" title="${themeLabel}">${theme === 'dark' ? icons.sun : icons.moon}</button>
      <button class="menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="primary-navigation" aria-label="Open navigation">${icons.menu}</button>
    </div>`;
  header.querySelector('[data-nav]').id = 'primary-navigation';
}

function navLink(path, label, current, key) {
  const href = path === '/' ? '#/' : `#${path}`;
  return `<a href="${href}"${current === key ? ' aria-current="page"' : ''}>${label}</a>`;
}

function renderFooter() {
  footer.innerHTML = `
    <p>© ${new Date().getFullYear()} ${escapeHtml(profile.name)}</p>
    <div class="footer-links">
      ${profile.links.map(externalLink).join('')}
      <a href="#/contact">Start a conversation <span aria-hidden="true">↗</span></a>
    </div>`;
}

function renderVisual(project) {
  const visualTitles = {
    tracking: 'Make the signal visible', payments: 'State, exception, action', portfolio: 'A better way to be seen', learning: 'Practice with context',
    assistant: 'Ask. Understand. Act.', identity: 'Trust the record', brand: 'A clearer first impression', advisory: 'Clarity earns trust', bot: 'Small interface, useful work', market: 'Discovery with intent', itano: 'A guided digital path'
  };
  const title = visualTitles[project.visual] || project.shortName;
  const graphic = project.visual === 'payments' || project.visual === 'assistant' || project.visual === 'bot'
    ? '<div class="visual-flow"><span>01</span><b>→</b><span>02</span><b>→</b><span>03</span></div>'
    : '<div class="visual-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>';
  return `<div class="project-visual" style="--visual-bg:${escapeHtml(project.accent)}" aria-label="Illustrative system summary for ${escapeHtml(project.name)}">
    <div class="visual-topline"><span>${escapeHtml(project.shortName)}</span><span>${escapeHtml(project.evidence === 'pending-confirmation' ? 'evidence pending' : evidenceLabels[project.evidence])}</span></div>
    <div class="visual-title">${escapeHtml(title)}</div>${graphic}
  </div>`;
}

function renderStatus(project) {
  const statusClass = project.status === 'private' ? 'private' : (project.status === 'pending' || project.evidence === 'pending-confirmation' ? 'pending' : '');
  return `<span class="status ${statusClass}">${escapeHtml(statusLabels[project.status])}</span>`;
}

function renderProjectCard(project) {
  return `<article class="project-card" data-disclosure="${escapeHtml(project.disclosure)}" data-status="${escapeHtml(project.status)}">
    <a href="#/work/${escapeHtml(project.slug)}" aria-label="Read the ${escapeHtml(project.name)} case study">${renderVisual(project)}</a>
    <div class="project-meta"><span>${escapeHtml(disclosureLabels[project.disclosure])}</span><span>·</span><span>${escapeHtml(evidenceLabels[project.evidence])}</span></div>
    <h3 class="project-title"><a href="#/work/${escapeHtml(project.slug)}">${escapeHtml(project.name)}</a></h3>
    <p class="project-summary">${escapeHtml(project.summary)}</p>
    <div class="project-footer">${renderStatus(project)}<a class="link-arrow" href="#/work/${escapeHtml(project.slug)}">Case study</a></div>
  </article>`;
}

function renderHome() {
  return `
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-grid">
        <div>
          <div class="eyebrow">Product systems</div>
          <h1 id="hero-title" class="display">${escapeHtml(profile.headline).replace('practical digital systems', '<em>practical digital systems</em>')}</h1>
          <p class="lede">${escapeHtml(profile.intro)}</p>
          <div class="button-row"><a class="button button-primary" href="#/work">Explore the work <span aria-hidden="true">↗</span></a><a class="button button-muted" href="#/about">How I work</a></div>
        </div>
        <aside class="hero-aside" aria-label="Current professional context">
          <p class="aside-label">Currently</p>
          <strong>${escapeHtml(profile.primaryRole)}</strong>
          <p>${escapeHtml(profile.currentOrganization)}</p>
          <p class="aside-label" style="margin-top:2rem">Also working as</p>
          <p>${profile.supportingRoles.map(escapeHtml).join('<br>')}</p>
        </aside>
      </div>
      <div class="hero-rule"><span>Selected systems</span><span>01—06</span></div>
    </section>

    <section class="section" aria-labelledby="selected-work-title">
      <div class="section-head"><div><div class="eyebrow">Selected work</div><h2 id="selected-work-title" class="section-title">Systems with a job to do.</h2></div><p class="section-note">A considered set of products, institutional systems, and confidential work. Every project is labelled by its evidence and release state.</p></div>
      <div class="project-grid">${homepageProjects.map(renderProjectCard).join('')}</div>
      <div class="button-row"><a class="link-arrow" href="#/work">View the full project directory</a></div>
    </section>

    <section class="section section-tight" aria-labelledby="capabilities-title">
      <div class="capability-layout"><div class="capability-intro"><div class="eyebrow">Operating range</div><h2 id="capabilities-title" class="section-title">Build the thing.<br>Make it hold.</h2><p>${escapeHtml(profile.bio)}</p></div><div class="capability-list">${capabilities.map((capability) => `<div class="capability-item"><span class="capability-number">${escapeHtml(capability.number)}</span><span class="capability-name">${escapeHtml(capability.name)}</span><span class="capability-detail">${escapeHtml(capability.detail)}</span></div>`).join('')}</div></div>
    </section>

    ${renderExperienceSection()}
    ${renderManifesto()}
    ${renderContactCta()}`;
}

function renderExperienceSection() {
  return `<section class="section section-tight" aria-labelledby="experience-title"><div class="section-head"><div><div class="eyebrow">Experience</div><h2 id="experience-title" class="section-title">Close to the work.</h2></div><p class="section-note">A hybrid practice across product development, institutional technology, and entrepreneurial delivery.</p></div><div class="experience-list">${experience.map((item) => `<div class="experience-row"><div class="experience-date">${escapeHtml(item.date)}</div><div><h3 class="experience-title">${escapeHtml(item.title)}</h3><p class="experience-org">${escapeHtml(item.organization)}</p></div><div class="experience-type">${escapeHtml(item.type)}</div></div>`).join('')}</div></section>`;
}

function renderManifesto() {
  return `<section class="section section-tight" aria-label="Working principle"><div class="manifesto"><p class="manifesto-quote">Good systems make the next right action easier.</p><p class="manifesto-copy">That means respecting the person using the product, the team maintaining it, and the operational reality around it. I care about all three.</p></div></section>`;
}

function renderContactCta() {
  return `<section class="section section-tight"><div class="contact-panel"><div><div class="eyebrow">Open to useful conversations</div><h2 class="display">Have a complex problem?</h2><p class="lede">If you are building a product, modernising an operation, or making an institutional system more useful, let’s talk about the shape of the work.</p><p class="availability">Open to remote opportunities worldwide.</p></div><div class="contact-links">${profile.links.map(externalLink).join('')}<a class="contact-link" href="mailto:${escapeHtml(profile.email)}">Email Ayoyinka <span aria-hidden="true">↗</span></a></div></div></section>`;
}

function renderAbout() {
  return `<section class="page-intro"><div class="eyebrow">About Burinious</div><h1 class="display">Engineering is how I make the idea usable.</h1><p class="lede">${escapeHtml(profile.bio)} I bring a builder’s attention to detail and a product person’s attention to purpose.</p><p class="availability">Open to remote opportunities worldwide.</p><div class="button-row"><a class="button button-primary" href="${escapeHtml(resumeConfig.downloadUrl)}" download="${escapeHtml(resumeConfig.fileName)}">Download Resume <span aria-hidden="true">↓</span></a><a class="button button-muted" href="${escapeHtml(resumeConfig.url)}" target="_blank" rel="noreferrer">View Resume <span aria-hidden="true">↗</span></a></div></section>
    <section class="section"><div class="capability-layout"><div><div class="eyebrow">Positioning</div><h2 class="section-title">One practice,<br>four lenses.</h2></div><div class="capability-list">${profile.supportingRoles.map((role, index) => `<div class="capability-item"><span class="capability-number">0${index + 1}</span><span class="capability-name">${escapeHtml(role)}</span><span class="capability-detail">A perspective I bring to the same problem</span></div>`).join('')}</div></div></section>
    ${renderExperienceSection()}
    <section class="section section-tight"><div class="section-head"><div><div class="eyebrow">Evidence and boundaries</div><h2 class="section-title">Useful context,<br>carefully shared.</h2></div><p class="section-note">The portfolio separates public evidence, sanitized work, and information that still needs confirmation.</p></div><div class="project-grid">${profile.publicEvidence.map((item, index) => `<article class="project-card" style="grid-column:span 6;min-height:240px"><div class="project-meta"><span>0${index + 1}</span><span>·</span><span>Portfolio note</span></div><h3 class="project-title">${index === 0 ? 'Start with what is observable.' : 'Do not confuse polish with proof.'}</h3><p class="project-summary">${escapeHtml(item)}</p></article>`).join('')}</div></section>`;
}

function renderWork() {
  const filterButtons = [
    ['all', 'All work'], ['personal', 'Personal'], ['client', 'Client'], ['institutional', 'Institutional'], ['confidential', 'Confidential']
  ];
  return `<section class="page-intro"><div class="eyebrow">Project directory</div><h1 class="display">A portfolio of working ideas and real systems.</h1><p class="lede">Browse by context. Projects with pending evidence stay visible, but they do not get presented as launched products.</p></section><section class="section section-tight"><div class="directory-toolbar"><div class="filter-group" role="group" aria-label="Filter projects">${filterButtons.map(([value, label], index) => `<button class="filter-button" type="button" data-filter="${value}" aria-pressed="${index === 0 ? 'true' : 'false'}">${label}</button>`).join('')}</div><span class="result-count" data-result-count>${projects.length} projects</span></div><div class="directory-grid" data-directory>${projects.map(renderProjectCard).join('')}</div><p class="evidence-note" data-empty-state hidden><strong>No projects here yet.</strong> Try another filter or review the full directory.</p></section>`;
}

function renderCaseStudy(slug) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) return renderNotFound();
  const links = project.links.length ? `<div class="button-row">${project.links.map((link) => `<span class="button button-primary">${externalLink(link)}</span>`).join('')}</div>` : '';
  return `<section class="case-study-head"><div class="eyebrow">${escapeHtml(disclosureLabels[project.disclosure])} / ${escapeHtml(evidenceLabels[project.evidence])}</div><h1 class="display">${escapeHtml(project.name)}</h1><p class="lede">${escapeHtml(project.summary)}</p><div class="case-study-meta"><span>${escapeHtml(statusLabels[project.status])}</span><span>·</span><span>${escapeHtml(project.role)}</span></div></section><section class="section"><div class="case-study-layout"><aside class="case-study-sidebar"><div class="project-meta"><span>Case study</span><span>·</span><span>${escapeHtml(project.shortName)}</span></div><p>${escapeHtml(project.statusDetail)}</p><a class="link-arrow" href="#/work">Back to directory</a></aside><div class="case-study-content"><section><h2>Overview</h2><p>${escapeHtml(project.problem)}</p><div class="evidence-note"><strong>Disclosure:</strong><span>${escapeHtml(project.evidence === 'sanitized' ? 'This is an intentionally anonymized description. Private implementation details, financial data, internal URLs, and screenshots are not included.' : project.results)}</span></div></section><section><h2>Product requirements</h2><ul>${project.requirements.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></section><section><h2>Technical shape</h2><p>The public case study describes the system boundary and engineering intent without exposing proprietary internals.</p><div class="architecture-panel"><div class="architecture-row">${project.architecture.map((node) => `<div class="architecture-node"><small>${escapeHtml(node.label)}</small><strong>${escapeHtml(node.name)}</strong></div>`).join('')}</div><div class="architecture-arrow" aria-hidden="true">↓</div><div class="project-meta">${project.stack.map(escapeHtml).join(' · ')}</div></div></section><section><h2>Engineering decisions</h2><ul>${project.decisions.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></section><section><h2>Challenges and solutions</h2><ul>${project.challenges.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></section><section><h2>Results and release state</h2><p>${escapeHtml(project.results)}</p>${links}</section></div></div></section>`;
}

function renderContact() {
  return `<section class="page-intro"><div class="eyebrow">Contact</div><h1 class="display">Let’s make the next step clearer.</h1><p class="lede">For product engineering, full-stack delivery, technical product management, or ICT systems work, email is the most direct route.</p></section><section class="section"><div class="contact-panel"><div><div class="eyebrow">Direct line</div><h2 class="display">${escapeHtml(profile.email)}</h2><p class="lede">Open to remote opportunities worldwide.</p></div><div class="contact-links">${profile.links.map(externalLink).join('')}<a class="contact-link" href="mailto:${escapeHtml(profile.email)}">Send an email <span aria-hidden="true">↗</span></a><a class="contact-link" href="${escapeHtml(resumeConfig.downloadUrl)}" download="${escapeHtml(resumeConfig.fileName)}">Download Resume <span aria-hidden="true">↓</span></a><a class="contact-link" href="${escapeHtml(resumeConfig.url)}" target="_blank" rel="noreferrer">View Resume <span aria-hidden="true">↗</span></a></div></div></section>`;
}

function renderNotFound() {
  return `<section class="not-found"><div class="eyebrow" style="justify-content:center">404 / Route not found</div><h1 class="display">That system does not exist here.</h1><p>The page may have moved, or the project link may be incomplete.</p><div class="button-row" style="justify-content:center"><a class="button button-primary" href="#/">Return home</a><a class="button button-muted" href="#/work">Browse work</a></div></section>`;
}

function bindInteractions() {
  header.querySelector('[data-theme-toggle]')?.addEventListener('click', toggleTheme);
  header.querySelector('[data-menu-toggle]')?.addEventListener('click', toggleMenu);
  header.querySelectorAll('.site-nav a').forEach((link) => link.addEventListener('click', closeMenu));
  document.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => filterProjects(button.dataset.filter)));
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('burinious-theme', next);
  renderHeader();
  bindInteractions();
}

function toggleMenu() {
  const nav = header.querySelector('[data-nav]');
  const button = header.querySelector('[data-menu-toggle]');
  const isOpen = nav.classList.toggle('is-open');
  button.setAttribute('aria-expanded', String(isOpen));
  button.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  button.innerHTML = isOpen ? icons.close : icons.menu;
}

function closeMenu() {
  const nav = header.querySelector('[data-nav]');
  const button = header.querySelector('[data-menu-toggle]');
  nav?.classList.remove('is-open');
  button?.setAttribute('aria-expanded', 'false');
}

function filterProjects(filter) {
  const cards = [...document.querySelectorAll('[data-directory] .project-card')];
  let visible = 0;
  cards.forEach((card) => {
    const matches = filter === 'all' || card.dataset.disclosure === filter;
    card.classList.toggle('hidden', !matches);
    if (matches) visible += 1;
  });
  document.querySelectorAll('[data-filter]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
  const resultCount = document.querySelector('[data-result-count]');
  if (resultCount) resultCount.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'}`;
  document.querySelector('[data-empty-state]')?.toggleAttribute('hidden', visible !== 0);
}

function render() {
  const path = currentRoute();
  const view = path === '/' ? renderHome() : path === '/about' ? renderAbout() : path === '/work' ? renderWork() : path === '/contact' ? renderContact() : path.startsWith('/work/') ? renderCaseStudy(path.slice('/work/'.length)) : renderNotFound();
  app.innerHTML = view;
  renderHeader();
  renderFooter();
  bindInteractions();
  document.title = path.startsWith('/work/') ? `${projects.find((project) => project.slug === path.slice('/work/'.length))?.name || confidentialProjectLabel} — Burinious` : path === '/' ? 'Burinious — Product Systems Engineer' : `${path.slice(1).replace(/-/g, ' ')} — Burinious`;
  window.scrollTo({ top: 0, behavior: 'auto' });
}

const savedTheme = localStorage.getItem('burinious-theme');
if (savedTheme === 'light' || savedTheme === 'dark') document.documentElement.dataset.theme = savedTheme;
window.addEventListener('hashchange', render);
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
render();
