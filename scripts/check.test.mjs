import assert from 'node:assert/strict';
import { projects, profile, allowedDisclosures, allowedStatuses } from '../src/data.js';

assert.equal(profile.primaryRole, 'Product Systems Engineer');
assert.equal(projects.length, 11, 'the brief names eleven portfolio projects');
assert.equal(new Set(projects.map((project) => project.slug)).size, projects.length, 'project slugs must be unique');
assert.ok(projects.some((project) => project.name === 'B2B Payments Platform'));
assert.ok(!projects.some((project) => /InternoPay/i.test(project.name)), 'the confidential platform must stay anonymous');
assert.ok(projects.every((project) => allowedDisclosures.includes(project.disclosure)));
assert.ok(projects.every((project) => allowedStatuses.includes(project.status)));
console.log('check.test.mjs: expected portfolio data contract is satisfied');
