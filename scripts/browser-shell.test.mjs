import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const app = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');

assert.ok(html.includes('<link rel="stylesheet" href="./src/styles.css"'), 'the browser shell must load CSS as a stylesheet');
assert.ok(!app.includes("import './styles.css'"), 'native browser modules must not import CSS as JavaScript');
assert.ok(app.includes('./public/cv.pdf'), 'portfolio CV links must point to the approved PDF');
assert.ok(!app.includes('cv-placeholder.md'), 'portfolio must not point to the old CV placeholder');
console.log('browser-shell.test.mjs: native browser module shell contract is satisfied');
