import assert from 'node:assert/strict';
import fs from 'node:fs';
import { resumeConfig } from '../src/config.js';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const app = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const verificationTag = '<meta name="business-profile-verification" content="kskNQoNT67XXR7c5fWgbybqL0__fmvXuB9nASv4JCFU">';

assert.ok(html.includes('<meta charset="UTF-8" />\n    ' + verificationTag), 'head must keep the ChatGPT Business Profile verification tag directly below charset');
assert.ok(html.includes('https://burinious.com/'), 'browser shell must use the custom domain');
assert.ok(html.includes('<link rel="stylesheet" href="./src/styles.css?v=ecosystem-1"'), 'the browser shell must load CSS as a stylesheet');
assert.ok(!app.includes("import './styles.css'"), 'native browser modules must not import CSS as JavaScript');
assert.ok(app.includes('Download Resume'), 'portfolio download action must use Resume terminology');
assert.ok(app.includes('View Resume'), 'portfolio view action must use Resume terminology');
assert.ok(app.includes('resumeConfig.url') && app.includes('resumeConfig.downloadUrl'), 'portfolio must use the centralized Cloudinary résumé configuration');
assert.ok(!app.includes('./public/cv.pdf'), 'portfolio must not point to a repository PDF');
assert.ok(!app.match(/api[_-]?secret|api[_-]?key|upload[_-]?preset/i), 'Cloudinary secrets must not enter frontend code');
assert.ok(!app.includes('cv-placeholder.md'), 'portfolio must not point to the old CV placeholder');
console.log('browser-shell.test.mjs: native browser module shell contract is satisfied');
