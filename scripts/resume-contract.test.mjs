import assert from 'node:assert/strict';
import fs from 'node:fs';

const config = await import('../src/config.js');
const app = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');

assert.equal(config.resumeConfig.fileName, 'Akomolafe-Ayoyinka-Resume.pdf');
assert.match(config.resumeConfig.url, /^https:\/\/res\.cloudinary\.com\/[a-z0-9_-]+\/(?:image|raw)\/upload\//i);
assert.match(config.resumeConfig.downloadUrl, /^https:\/\/res\.cloudinary\.com\/[a-z0-9_-]+\/(?:image|raw)\/upload\/fl_attachment:/i);
assert.ok(!config.resumeConfig.url.includes('REPLACE_'), 'résumé URL must point to a configured Cloudinary asset');
assert.ok(app.includes('Download Resume'), 'primary résumé action must use Resume terminology');
assert.ok(app.includes('View Resume'), 'secondary résumé action must use Resume terminology');
assert.ok(!app.includes('cv-placeholder'), 'old résumé placeholder must not remain');
assert.ok(!app.includes('Download CV'), 'old CV button label must not remain');
assert.ok(!app.includes('./public/cv.pdf'), 'local résumé PDF must not remain in the app');
assert.ok(!html.includes('"address"'), 'SEO JSON-LD must not expose address metadata');
assert.ok(!html.includes('addressLocality'), 'SEO JSON-LD must not expose city metadata');
assert.ok(!html.includes('addressCountry'), 'SEO JSON-LD must not expose country metadata');
console.log('resume-contract.test.mjs: public résumé contract is satisfied');
