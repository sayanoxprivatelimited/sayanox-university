// Certificate identity and printable markup shared by the classroom (app.js),
// the intermediate paths (advanced/) and the homepage certificate gallery.
// All values are trusted constants; user-supplied text is escaped in the builder.
const beginnerCertificateCourses = new Set(['python','rust','c','web','javascript','cs','go','sql','git','ai']);
const certificateThemes = {
  python: {accent:'#2b5b84', monogram:'PY', tagline:'Readable code, real programs.'},
  rust: {accent:'#a75d40', monogram:'RS', tagline:'Ownership without garbage collection.'},
  c: {accent:'#5271a0', monogram:'C', tagline:'Close to the machine.'},
  web: {accent:'#b0562f', monogram:'WEB', tagline:'Structure, style and the open web.'},
  javascript: {accent:'#a68924', monogram:'JS', tagline:'The language of the browser.'},
  cs: {accent:'#6a6f9a', monogram:'CS', tagline:'How computation really works.'},
  go: {accent:'#0f6f8f', monogram:'GO', tagline:'Simple, concurrent systems.'},
  sql: {accent:'#2e6e5b', monogram:'SQL', tagline:'The relational world in a query.'},
  git: {accent:'#a94442', monogram:'GIT', tagline:'History you can trust.'},
  ai: {accent:'#5b3a8e', monogram:'AI', tagline:'Framing intelligence, honestly.'},
  typescript: {accent:'#1f4e9c', monogram:'TS', tagline:'Types at JavaScript scale.'},
  devops: {accent:'#1557c0', monogram:'DO', tagline:'Ship once, run anywhere.'},
  security: {accent:'#7a1f1f', monogram:'SEC', tagline:'Defense in depth.'},
  react: {accent:'#0b7285', monogram:'RX', tagline:'UI as a function of state.'},
  nodejs: {accent:'#2f6b3a', monogram:'ND', tagline:'JavaScript on the server.'},
  linux: {accent:'#453c33', monogram:'LX', tagline:'The system underneath.'},
  dsa: {accent:'#b06f00', monogram:'DSA', tagline:'Structures, algorithms, trade-offs.'},
  sysdesign: {accent:'#33415c', monogram:'SD', tagline:'Designing for scale and failure.'},
  cloud: {accent:'#2a53b8', monogram:'K8', tagline:'Infrastructure as a product.'},
  sayanox: {accent:'#356d48', monogram:'SX', tagline:'A language built from curiosity.'},
  nextjs: {accent:'#171717', monogram:'N', tagline:'Full-stack React in production.'},
  postgres: {accent:'#336791', monogram:'PG', tagline:'The advanced relational engine.'},
  llm: {accent:'#6d2a9e', monogram:'LLM', tagline:'Prompts, retrieval, evaluation.'},
  networking: {accent:'#17394d', monogram:'NET', tagline:'How packets find their way.'},
  graphql: {accent:'#a02185', monogram:'GQL', tagline:'A precise API contract.'},
  malware: {accent:'#59275c', monogram:'MD', tagline:'Know the threat to defend it.'},
  quantum: {accent:'#0b3b4f', monogram:'QC', tagline:'Computing at the quantum frontier.'}
};
const intermediateCertificateThemes = {
  'python-intermediate': {accent:'#2b5b84', monogram:'PI', tagline:'From scripts to solid software.'},
  'python-backend': {accent:'#1557c0', monogram:'API', tagline:'Backends that hold up.'},
  'advanced-c': {accent:'#5271a0', monogram:'AC', tagline:'Memory, structures and files.'},
  'rust-intermediate': {accent:'#a75d40', monogram:'RUST', tagline:'Ownership at depth.'},
  'advanced-web': {accent:'#b0562f', monogram:'JSX', tagline:'JavaScript and React at work.'},
  'devops-practical': {accent:'#453c33', monogram:'OPS', tagline:'Docker, Git and Linux in practice.'},
  'practical-ai': {accent:'#6d2a9e', monogram:'ML', tagline:'Models you can evaluate.'}
};
function certificateTheme(course) {
  const theme = certificateThemes[course.id] || {accent:'#356d48', monogram:'SX', tagline:'A course completed with curiosity.'};
  return {accent: theme.accent, monogram: theme.monogram, tagline: theme.tagline, level: beginnerCertificateCourses.has(course.id) ? 'BEGINNER COURSE' : 'EXPANSION COURSE', kind: 'course'};
}
function intermediateCertificateTheme(pathId) {
  const theme = intermediateCertificateThemes[pathId] || {accent:'#356d48', monogram:'SX', tagline:'An intermediate path completed with curiosity.'};
  return {accent: theme.accent, monogram: theme.monogram, tagline: theme.tagline, level: 'INTERMEDIATE PATH', kind: 'path'};
}
// Pure gate shared by the intermediate paths UI and tests.
function intermediateCertificateReady({lessonsDone, lessonsTotal, quizScore, quizCount, projectDone, projectTotal}) {
  const passMark = Math.ceil(0.7 * quizCount);
  return lessonsTotal > 0 && lessonsDone === lessonsTotal && projectTotal > 0 && projectDone === projectTotal && quizCount > 0 && Number.isInteger(quizScore) && quizScore >= passMark;
}
function escapeCertificateText(value) {
  return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
// Shared printable certificate body (innerHTML for #printArea). User text is escaped.
function certificatePrintHtml({name, title, dateIso, id, theme}) {
  const formatted = new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric'}).format(new Date(dateIso));
  const noun = theme.kind === 'path' ? 'learning path' : 'course';
  return `<div class="print-certificate" style="--cert-accent:${escapeCertificateText(theme.accent)}"><div class="cert-seal" aria-hidden="true"><span class="cert-seal-inner">${escapeCertificateText(theme.monogram)}</span></div><div class="print-brand">✳ &nbsp; SAYANOX UNIVERSITY<span class="print-level">${escapeCertificateText(theme.level)}</span></div><h1>Certificate of Completion</h1><h2>Celebrating your learning journey</h2><p>This certificate is proudly presented to</p><div class="print-name">${escapeCertificateText(name)}</div><p>for completing the self-paced ${noun}</p><h2>${escapeCertificateText(title)}</h2><p class="print-tagline">${escapeCertificateText(theme.tagline)}</p><p>Completed on ${formatted}</p><p>Certificate ID: ${escapeCertificateText(id)}</p><p><small>This checks the ID format only. Certificates are self-reported and not independently verified.</small></p><div class="print-signatures"><div>${escapeCertificateText(name)}<small>STUDENT</small></div><div>Sayan Mahata<small>OWNER, SAYANOX</small></div></div></div>`;
}
