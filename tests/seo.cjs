// SEO/answer-engine integrity tests: structured data, crawl files, and page metadata.
const fs = require('node:fs');
const assert = require('node:assert/strict');

const base = fs.readFileSync('site-url.txt', 'utf8').trim(); // e.g. https://host/
const parseXmlEntities = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

// 1. schema.json: valid JSON-LD graph with the nodes we promise.
const schema = JSON.parse(fs.readFileSync('schema.json', 'utf8'));
assert.equal(schema['@context'], 'https://schema.org');
const byType = new Map();
for (const node of schema['@graph']) byType.set(node['@type'], node);
for (const type of ['EducationalOrganization', 'Person', 'WebSite', 'ItemList', 'FAQPage']) {
  assert(byType.has(type), `schema.json is missing ${type}`);
}
assert.equal(byType.get('EducationalOrganization').name, 'Sayanox University');
assert(byType.get('Person').sameAs.some(u => u.includes('linkedin.com')), 'founder sameAs must include LinkedIn');
assert(byType.get('Person').sameAs.some(u => u.includes('orcid.org')), 'founder sameAs must include ORCID');
const courses = byType.get('ItemList').itemListElement;
assert.equal(courses.length, 27, 'ItemList must cover all 27 courses');
assert.deepEqual(courses.map(c => c.position), Array.from({length: 27}, (_, i) => i + 1));
for (const course of courses) {
  assert(course.name && course.description && course.isAccessibleForFree === true, `Course entry incomplete: ${JSON.stringify(course)}`);
  assert(course.provider && course.provider['@id'].endsWith('#organization'));
  assert(course.url.startsWith(base), `Course URL must live on the canonical origin: ${course.url}`);
}
const faqs = byType.get('FAQPage').mainEntity;
assert.equal(faqs.length, 5);
for (const q of faqs) assert(q.name.length > 10 && q.acceptedAnswer?.text?.length > 20, `FAQ incomplete: ${q.name}`);

// 2. index.html embeds the identical JSON-LD graph inline (required by Google).
const html = fs.readFileSync('index.html', 'utf8');
const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert(match, 'index.html must embed the JSON-LD graph inline');
assert.deepEqual(JSON.parse(match[1]), schema, 'inline JSON-LD must match schema.json exactly');
// The FAQ questions in the graph must be the visible questions.
for (const q of faqs) assert(html.includes(q.name), `Visible FAQ missing: ${q.name}`);

// 3. sitemap.xml: every entry maps to a real file whose canonical/og:url match the entry.
const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
assert(locs.length >= 10, 'sitemap must cover the public pages');
for (const loc of locs) {
  assert(loc.startsWith(base), `sitemap entry off canonical origin: ${loc}`);
  const pathname = new URL(loc).pathname;
  const file = pathname.endsWith('/') ? pathname.slice(1) + 'index.html' : pathname.slice(1);
  assert(fs.existsSync(file), `sitemap entry has no file: ${loc} -> ${file}`);
  const page = fs.readFileSync(file, 'utf8');
  assert(page.includes(`rel="canonical" href="${loc}"`), `${file} canonical must equal ${loc}`);
  assert(page.includes(`property="og:url" content="${loc}"`) || page.includes(`property="og:url" content="${loc}/"`), `${file} og:url must equal ${loc}`);
  assert(/<meta name="description" content="[^"]{40,}"/.test(page), `${file} needs a substantial meta description`);
  assert(page.includes('name="twitter:card"'), `${file} needs a twitter:card`);
  assert(page.includes('rel="icon"'), `${file} needs an icon`);
  assert(!/<html[^>]*itemscope[^>]*itemtype="https:\/\/schema\.org\/WebSite"/.test(page) || file === 'index.html', 'unexpected extra WebSite markup');
}

// 4. robots.txt points to the sitemap; AI answer engines are welcomed explicitly.
const robots = fs.readFileSync('robots.txt', 'utf8');
assert(robots.includes(`Sitemap: ${base}sitemap.xml`), 'robots.txt must reference the sitemap');
for (const bot of ['GPTBot', 'ClaudeBot', 'PerplexityBot']) assert(robots.includes(bot), `robots.txt should address ${bot}`);

// 5. llms.txt stays truthful about scale and scope.
const llms = fs.readFileSync('llms.txt', 'utf8');
assert(llms.includes(base), 'llms.txt must reference the live origin');
for (const token of ['27 courses', 'MIT', 'Sayan Mahata', '/courses.html', '/about/']) assert(llms.includes(token), `llms.txt missing: ${token}`);

// 6. opensearch.xml is valid-ish and parameterized; humans.txt lists contact.
const opensearch = fs.readFileSync('opensearch.xml', 'utf8');
assert(opensearch.includes('{searchTerms}') && opensearch.includes('<ShortName>'), 'opensearch template must include {searchTerms}');
assert(fs.readFileSync('humans.txt', 'utf8').includes('sayanox.official@gmail.com'));

// 7. About page carries founder structured data and rel=me identity links.
const about = fs.readFileSync('about/index.html', 'utf8');
const aboutLd = about.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert(aboutLd, 'about page must embed founder ProfilePage JSON-LD');
const aboutGraph = JSON.parse(aboutLd[1]);
assert.equal(aboutGraph['@graph'].find(n => n['@type'] === 'ProfilePage').mainEntity['@id'], base + '#founder');
for (const url of ['https://github.com/sayan9168', 'https://x.com/notfound_sayan', 'https://www.linkedin.com/in/sayan-mahata-a8b321391', 'https://orcid.org/0009-0002-3491-6570']) {
  assert(about.includes(`rel="me" href="${url}"`), `about page rel=me missing ${url}`);
}
console.log('SEO integrity tests passed (structured data, sitemap, robots, llms.txt, about page).');
