const assert = require('node:assert/strict');
const fs = require('node:fs');
const html = fs.readFileSync('learning-paths/index.html', 'utf8');
const homepage = fs.readFileSync('index.html', 'utf8');
const serviceWorker = fs.readFileSync('sw.js', 'utf8');
assert.match(homepage, /id="learning-paths"/);
assert.match(homepage, /href="learning-paths\/"/);
assert.match(html, /independent practice/);
assert.match(html, /not submitted or graded/);
for (const id of ['service-project', 'web-project', 'data-project']) assert.match(html, new RegExp(`id="${id}"`));
for (const href of html.matchAll(/href="\.\.\/(courses\.html|advanced\/)#([^\"]+)"/g)) {
  const target = fs.readFileSync(href[1] === 'advanced/' ? 'advanced/index.html' : href[1], 'utf8');
  assert.ok(target.includes(`id="${href[2]}"`), `Missing target ${href[0]}`);
}
assert.ok(fs.existsSync('assets/learning-hero.jpg'));
assert.match(serviceWorker, /'learning-paths\/'/);
assert.match(serviceWorker, /'assets\/learning-hero\.jpg'/);
console.log('Learning routes, project briefs, destination anchors and offline assets passed.');
