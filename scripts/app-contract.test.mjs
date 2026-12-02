import assert from 'node:assert/strict';
import fs from 'node:fs';

const appSource = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const styleSource = fs.readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');

for (const route of ['#/about', '#/work', '#/contact']) {
  assert.ok(appSource.includes(route), `router should support ${route}`);
}
for (const interaction of ['data-theme', 'aria-pressed', 'addEventListener']) assert.ok(appSource.includes(interaction), `app should include ${interaction}`);
assert.ok(styleSource.includes('prefers-reduced-motion'), 'styles should include reduced-motion support');
assert.ok(appSource.includes('B2B Payments Platform'), 'case-study rendering should use the anonymized project name');
console.log('app-contract.test.mjs: routed application contract is satisfied');
