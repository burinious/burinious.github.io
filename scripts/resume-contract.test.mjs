import assert from 'node:assert/strict';
import fs from 'node:fs';

const config = await import('../src/config.js');
const app = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');

assert.equal(config.resumeConfig.fileName, 'Akomolafe-Ayoyinka-Resume.pdf');
assert.equal(config.resumeConfig.folder, 'resume');
if (config.resumeConfig.url === null) {
  assert.equal(config.resumeConfig.downloadUrl, null);
  assert.match(app, /Request Resume/);
} else {
  const view = new URL(config.resumeConfig.url);
  assert.equal(view.origin, 'https://res.cloudinary.com');
  assert.match(view.pathname, /^\/[a-z0-9_-]+\/image\/upload\/resume\/Akomolafe-Ayoyinka-Resume\.pdf$/i);
  assert.notEqual(view.pathname.split('/')[1], 'burinious');
  assert.equal(config.resumeConfig.downloadUrl, view.href.replace('/upload/', '/upload/fl_attachment:Akomolafe-Ayoyinka-Resume/'));
}
assert.ok(app.includes('Download Resume'), 'primary résumé action must use Resume terminology');
assert.ok(app.includes('View Resume'), 'secondary résumé action must use Resume terminology');
assert.ok(!app.includes('cv-placeholder'), 'old résumé placeholder must not remain');
assert.ok(!app.includes('Download CV'), 'old CV button label must not remain');
assert.ok(!app.includes('./public/cv.pdf'), 'local résumé PDF must not remain in the app');
assert.ok(!html.includes('"address"'), 'SEO JSON-LD must not expose address metadata');
assert.ok(!html.includes('addressLocality'), 'SEO JSON-LD must not expose city metadata');
assert.ok(!html.includes('addressCountry'), 'SEO JSON-LD must not expose country metadata');
console.log('resume-contract.test.mjs: public résumé contract is satisfied');
