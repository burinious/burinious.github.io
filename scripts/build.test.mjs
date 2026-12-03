import assert from 'node:assert/strict';
import fs from 'node:fs';

assert.ok(fs.existsSync('dist/index.html'), 'build should create dist/index.html');
assert.ok(fs.existsSync('dist/src/app.js'), 'build should copy the application module');
assert.ok(fs.existsSync('dist/public/favicon.svg'), 'build should copy public assets');
const robots = fs.readFileSync('dist/robots.txt', 'utf8');
const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
assert.match(robots, /^Sitemap:\s*https:\/\/burinious\.github\.io\/sitemap\.xml\s*$/m);
assert.match(sitemap, /<urlset\s+xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
assert.match(sitemap, /<loc>https:\/\/burinious\.github\.io\/<\/loc>/);
assert.equal(sitemap, fs.readFileSync('public/sitemap.xml', 'utf8'), 'duplicate sitemap must match the root sitemap');
assert.equal(robots, fs.readFileSync('public/robots.txt', 'utf8'), 'duplicate robots file must match the root robots file');
console.log('build.test.mjs: static build output contract is satisfied');
