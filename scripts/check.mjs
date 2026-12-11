import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { allowedDisclosures, allowedEvidenceStates, allowedStatuses, profile, projects } from '../src/data.js';
import { resumeConfig } from '../src/config.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const requiredFiles = [
  'index.html', 'src/app.js', 'src/data.js', 'src/styles.css', 'public/favicon.svg',
  'public/robots.txt', 'public/sitemap.xml', 'src/config.js', 'CNAME'
];
const forbiddenClaims = [/\b\d+\s*\+?\s*(years?|clients?|projects?|awards?)\b/i, /InternoPay/i, /105\s+happy/i, /70\s+completed/i];
const errors = [];

if (resumeConfig.fileName !== 'Akomolafe-Ayoyinka-Resume.pdf') errors.push('Public résumé filename does not match the approved name.');
if (process.argv.includes('--release') && !(resumeConfig.url && resumeConfig.downloadUrl)) errors.push('Dedicated portfolio Resume delivery has not been configured.');
if (fs.readdirSync(path.join(root, 'public'), { recursive: true }).some(name => /\.pdf$/i.test(name))) errors.push('Repository résumé PDF must remain hosted on Cloudinary, not in public/.');

for (const relativePath of requiredFiles) {
  if (!fs.existsSync(path.join(root, relativePath))) errors.push(`Missing required file: ${relativePath}`);
}
if (fs.existsSync(path.join(root, 'CNAME')) && fs.readFileSync(path.join(root, 'CNAME'), 'utf8').trim() !== 'burinious.com') {
  errors.push('CNAME must contain only burinious.com.');
}

if (profile.primaryRole !== 'Product Systems Engineer') errors.push('Primary role does not match the approved positioning.');
if (projects.length !== 11) errors.push(`Expected eleven named projects, found ${projects.length}.`);
if (new Set(projects.map((project) => project.slug)).size !== projects.length) errors.push('Project slugs must be unique.');

for (const project of projects) {
  if (!project.name || !project.summary || !project.role || !project.problem) errors.push(`Incomplete project record: ${project.slug}`);
  if (!allowedDisclosures.includes(project.disclosure)) errors.push(`Invalid disclosure for ${project.slug}: ${project.disclosure}`);
  if (!allowedStatuses.includes(project.status)) errors.push(`Invalid status for ${project.slug}: ${project.status}`);
  if (!allowedEvidenceStates.includes(project.evidence)) errors.push(`Invalid evidence state for ${project.slug}: ${project.evidence}`);
  if (/InternoPay/i.test(project.name)) errors.push('Confidential payments platform name leaked into project data.');
}

for (const relativePath of ['index.html', 'src/app.js', 'src/data.js', 'README.md']) {
  const filePath = path.join(root, relativePath);
  if (!fs.existsSync(filePath)) continue;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const pattern of forbiddenClaims) {
    if (pattern.test(content)) errors.push(`Unsupported legacy claim found in ${relativePath}: ${pattern}`);
  }
}

const publicSource = ['index.html', 'src/app.js', 'src/data.js', 'README.md']
  .map((relativePath) => fs.existsSync(path.join(root, relativePath)) ? fs.readFileSync(path.join(root, relativePath), 'utf8') : '')
  .join('\n');
for (const pattern of [/\bNigeria\b/i, /addressLocality/i, /addressCountry/i, /residential address/i]) {
  if (pattern.test(publicSource)) errors.push(`Personal location metadata or reference found: ${pattern}`);
}

if (errors.length) {
  console.error(`Portfolio check failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Portfolio check passed: ${projects.length} projects, ${homepageProjectsCount()} featured, required assets present.`);

function homepageProjectsCount() {
  return projects.filter((project) => project.featured).length;
}
