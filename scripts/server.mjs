import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const requestedDirectory = process.argv[2] || '.';
const directory = path.resolve(root, requestedDirectory);
const port = Number(process.env.PORT || 4173);
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.pdf': 'application/pdf'
};

const server = http.createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, `http://${request.headers.host}`).pathname);
  const requestedFile = path.resolve(directory, `.${pathname.endsWith('/') ? `${pathname}index.html` : pathname}`);
  const relative = path.relative(directory, requestedFile);
  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    response.writeHead(403, { 'content-type': 'text/plain; charset=utf-8' });
    response.end('403 Forbidden');
    return;
  }
  if (!fs.existsSync(requestedFile) || !fs.statSync(requestedFile).isFile()) {
    response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    response.end('404 Not Found');
    return;
  }
  response.writeHead(200, { 'content-type': types[path.extname(requestedFile)] || 'application/octet-stream' });
  fs.createReadStream(requestedFile).pipe(response);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Preview server: http://127.0.0.1:${port}/ (${directory})`);
});
