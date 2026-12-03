import assert from 'node:assert/strict';
import { projects, homepageProjects, directoryProjects } from '../src/data.js';
import fs from 'node:fs';

const app = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const project = (slug) => projects.find((item) => item.slug === slug);
const featured = ['sapatracker', 'exam-pilot', 'b2b-payments-platform', 'nailfolio', 'bouesti-ai-assistant', 'oju-luxe-hair'];
assert.deepEqual(homepageProjects.map((item) => item.slug), featured);
assert.deepEqual(directoryProjects.slice(0, featured.length).map((item) => item.slug), featured);
assert.equal(new Set(directoryProjects.map((item) => item.slug)).size, projects.length);

const examPilot = project('exam-pilot');
assert.match(examPilot.summary, /institutional examination scheduling application/i);
assert.match(examPilot.problem, /examination scheduling/i);
assert.deepEqual(examPilot.stack, ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma']);

const itanoria = project('itanoria');
assert.match(itanoria.summary, /Yoruba history and folklore/i);
assert.match(itanoria.summary, /automated short-form video production/i);

const sapaTracker = project('sapatracker');
assert.match(sapaTracker.summary, /personal finance app/i);
assert.ok(sapaTracker.stack.includes('Firebase'));
assert.ok(sapaTracker.stack.includes('Capacitor (Android)'));

const bouestiAssistant = project('bouesti-ai-assistant');
assert.match(bouestiAssistant.summary, /governed knowledge base/i);
assert.match(bouestiAssistant.problem, /source attribution/i);

assert.match(project('nailfolio').summary, /directory.*nail artists/i);
assert.match(project('oju-luxe-hair').summary, /client web experience/i);
assert.ok(projects.every((item) => item.publicStatus && !/pending|classification|evidence/i.test(item.publicStatus)));
assert.ok(app.includes('project.publicStatus'), 'public cards must render meaningful project statuses');
assert.ok(!app.includes('Evidence pending'), 'generic evidence status must not be public-facing');
assert.ok(!app.includes('Classification pending'), 'generic classification status must not be public-facing');

console.log('content-contract.test.mjs: verified project content and public status contract is satisfied');
