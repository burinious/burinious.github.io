import assert from 'node:assert/strict';
import fs from 'node:fs';

assert.ok(fs.existsSync('dist/index.html'), 'build should create dist/index.html');
assert.ok(fs.existsSync('dist/src/app.js'), 'build should copy the application module');
assert.ok(fs.existsSync('dist/public/favicon.svg'), 'build should copy public assets');
console.log('build.test.mjs: static build output contract is satisfied');
