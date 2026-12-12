import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

execFileSync(process.execPath, [path.join(root, 'scripts', 'check.mjs')], { cwd: root, stdio: 'inherit' });
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.cpSync(path.join(root, 'index.html'), path.join(dist, 'index.html'));
fs.cpSync(path.join(root, 'robots.txt'), path.join(dist, 'robots.txt'));
fs.cpSync(path.join(root, 'sitemap.xml'), path.join(dist, 'sitemap.xml'));
fs.cpSync(path.join(root, 'CNAME'), path.join(dist, 'CNAME'));
fs.cpSync(path.join(root, 'src'), path.join(dist, 'src'), { recursive: true });
fs.cpSync(path.join(root, 'public'), path.join(dist, 'public'), { recursive: true });
fs.cpSync(path.join(root, "technologies"), path.join(dist, "technologies"), { recursive: true });

console.log(`Static build created at ${path.relative(root, dist)}/`);
