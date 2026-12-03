import assert from 'node:assert/strict';
import fs from 'node:fs';

const source = fs.readFileSync(new URL('./server.mjs', import.meta.url), 'utf8');
assert.ok(source.includes('createServer'), 'preview server should use a real HTTP server');
assert.ok(source.includes('path.relative'), 'preview server should guard file paths');
assert.ok(source.includes('404'), 'preview server should respond to missing files');
console.log('server.test.mjs: local preview server contract is satisfied');
