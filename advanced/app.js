(() => {
  const keys = {lessons:'sayanox-advanced-progress-v1', projects:'sayanox-advanced-projects-v1', scores:'sayanox-advanced-scores-v1', last:'sayanox-advanced-last-v1', portfolios:'sayanox-advanced-portfolio-v1'};
  const boxes = [...document.querySelectorAll('[data-complete]')];
  const projects = [...document.querySelectorAll('[data-project]')];
  const quizzes = [...document.querySelectorAll('[data-quiz]')];
  const portfolios = [...document.querySelectorAll('[data-portfolio]')];
  const cards = [...document.querySelectorAll('[data-course]')];
  const status = document.getElementById('advanced-save-status');
  const progress = document.getElementById('advanced-progress');
  document.querySelectorAll('[data-open-runner]').forEach(button => { button.hidden = false; });
  function read(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '{}');
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    } catch { status.textContent = 'Browser storage is unavailable or invalid; progress may not be saved.'; return {}; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); status.textContent = 'Learning data saved in this browser. Clearing site data can remove it.'; return true; }
    catch { status.textContent = 'Could not save learning data. Your changes may be lost when you leave.'; return false; }
  }
  function selections(items, attribute) {
    const result = Object.create(null);
    for (const item of items) if (item.checked) (result[item.dataset[attribute]] ||= []).push(Number(item.dataset.index));
    return result;
  }
  const saved = read(keys.lessons), savedProjects = read(keys.projects), savedScores = read(keys.scores);
  let last = read(keys.last);
  const resume = document.getElementById('advanced-resume');
  const lessons = [...document.querySelectorAll('.advanced-lesson')];
  function updateResume() {
    const lesson = lessons.find(item => item.closest('[data-course]').dataset.course === last.course && Number(item.dataset.lesson) === last.index);
    if (!lesson) { resume.hidden = true; return; }
    resume.href = `#${lesson.id}`;
    resume.textContent = `Continue: ${lesson.querySelector('summary').textContent.trim()} →`;
    resume.hidden = false;
  }
  for (const lesson of lessons) lesson.querySelector(':scope > details').addEventListener('toggle', event => {
    if (!event.target.open) return;
    last = {course:lesson.closest('[data-course]').dataset.course, index:Number(lesson.dataset.lesson)};
    save(keys.last, last); updateResume();
  });
  resume.addEventListener('click', () => {
    const lesson = lessons.find(item => item.closest('[data-course]').dataset.course === last.course && Number(item.dataset.lesson) === last.index);
    if (!lesson) return;
    const search = document.getElementById('advanced-search');
    if (search.value) { search.value = ''; search.dispatchEvent(new Event('input')); }
    lesson.querySelector(':scope > details').open = true;
  });
  updateResume();
  for (const box of boxes) { box.closest('label').hidden = false; box.checked = Array.isArray(saved[box.dataset.complete]) && saved[box.dataset.complete].includes(Number(box.dataset.index)); }
  for (const box of projects) { box.hidden = false; box.checked = Array.isArray(savedProjects[box.dataset.project]) && savedProjects[box.dataset.project].includes(Number(box.dataset.index)); }
  for (const form of quizzes) {
    form.hidden = false;
    const count = form.querySelectorAll('fieldset').length, score = savedScores[form.dataset.quiz];
    if (Number.isInteger(score) && score >= 0 && score <= count) form.querySelector('[data-quiz-result]').textContent = `Last score: ${score} / ${count}. This is practice, not a verified assessment.`;
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form), fields = [...form.querySelectorAll('fieldset')];
      if (fields.some((_, i) => data.get(`q${i}`) === null)) { form.querySelector('[data-quiz-result]').textContent = 'Choose an answer for every question.'; return; }
      let score = 0;
      fields.forEach((field, i) => {
        const correct = Number(field.dataset.answer), isCorrect = Number(data.get(`q${i}`)) === correct;
        if (isCorrect) score++;
        const feedback = field.querySelector('.quiz-feedback');
        const correctLabel = field.querySelector(`input[value="${correct}"]`).closest('label').textContent.trim();
        feedback.textContent = isCorrect ? 'Correct.' : `Not quite. Correct answer: ${correctLabel}`;
        feedback.hidden = false;
        field.querySelector('.quiz-explanation').hidden = false;
      });
      savedScores[form.dataset.quiz] = score; save(keys.scores, savedScores); update();
      form.querySelector('[data-quiz-result]').textContent = `Score: ${score} / ${fields.length}. Review the explanations and try again. This is practice, not a verified assessment.`;
    });
  }
  function safeURL(value) {
    if (typeof value !== 'string' || value.length > 2048) return null;
    try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : null; }
    catch { return null; }
  }
  const storedLinks = read(keys.portfolios);
  const links = Object.create(null);
  for (const form of portfolios) { const value = safeURL(storedLinks[form.dataset.portfolio]); if (value) links[form.dataset.portfolio] = value; }
  function displayLink(form) {
    const value = links[form.dataset.portfolio], link = form.querySelector('[data-portfolio-link]');
    form.querySelector('input').value = value || '';
    if (value) { link.href = value; link.hidden = false; } else { link.removeAttribute('href'); link.hidden = true; }
  }
  for (const form of portfolios) {
    form.hidden = false; displayLink(form);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const input = form.querySelector('input').value.trim(), result = form.querySelector('[data-portfolio-status]');
      const url = input ? safeURL(input) : null;
      if (input && !url) { result.textContent = 'Enter an HTTP or HTTPS URL without embedded credentials.'; return; }
      const next = Object.assign(Object.create(null), links);
      if (url) next[form.dataset.portfolio] = url; else delete next[form.dataset.portfolio];
      if (!save(keys.portfolios, next)) { result.textContent = 'Could not save your project link in this browser.'; return; }
      if (url) links[form.dataset.portfolio] = url; else delete links[form.dataset.portfolio];
      displayLink(form); result.textContent = url ? 'Project link saved locally.' : 'Project link removed.';
    });
  }
  const certificatesKey = 'sayanox-advanced-certificates-v1';
  const certificateRows = [...document.querySelectorAll('[data-cert-path]')];
  const certificateForm = document.getElementById('advancedCertificateForm');
  const certificateStatus = document.getElementById('advancedCertificateStatus');
  const nameInput = certificateForm ? certificateForm.querySelector('input[name="studentName"]') : null;
  function intermediateRecords() {
    try { const data = JSON.parse(localStorage.getItem(certificatesKey) || '[]'); return Array.isArray(data) ? data : []; }
    catch { return []; }
  }
  function pathGate(card) {
    const boxes = [...card.querySelectorAll('[data-complete]')];
    const tasks = [...card.querySelectorAll('[data-project]')];
    const quiz = card.querySelector('[data-quiz]');
    const quizCount = quiz.querySelectorAll('fieldset').length;
    const gate = {
      lessonsDone: boxes.filter(box => box.checked).length,
      lessonsTotal: boxes.length,
      projectDone: tasks.filter(task => task.checked).length,
      projectTotal: tasks.length,
      quizScore: savedScores[card.dataset.course],
      quizCount
    };
    gate.ready = intermediateCertificateReady(gate);
    return gate;
  }
  function renderCertificateRows() {
    if (!certificateRows.length) return;
    const records = intermediateRecords();
    for (const row of certificateRows) {
      const card = cards.find(item => item.dataset.course === row.dataset.certPath);
      if (!card) continue;
      const theme = intermediateCertificateTheme(row.dataset.certPath);
      const seal = row.querySelector('.cert-chip-seal');
      seal.textContent = theme.monogram;
      seal.style.setProperty('--cert-accent', theme.accent);
      const gate = pathGate(card);
      row.querySelector('[data-cert-status]').textContent = gate.ready
        ? 'Ready to create'
        : `Lessons ${gate.lessonsDone}/${gate.lessonsTotal} · Quiz ${Number.isInteger(gate.quizScore) ? `${gate.quizScore}/${gate.quizCount}` : 'not attempted'} · Project ${gate.projectDone}/${gate.projectTotal}`;
      const created = records.filter(record => record.path === row.dataset.certPath).length;
      const button = row.querySelector('[data-create-cert]');
      button.disabled = !gate.ready;
      button.textContent = created ? 'Create another certificate' : 'Create certificate';
    }
  }
  if (certificateForm && certificateRows.length) {
    certificateForm.addEventListener('submit', event => event.preventDefault());
    for (const row of certificateRows) {
      row.querySelector('[data-create-cert]').addEventListener('click', () => {
        const pathId = row.dataset.certPath;
        const card = cards.find(item => item.dataset.course === pathId);
        const pathTitle = row.querySelector('strong') ? row.querySelector('strong').textContent.trim() : pathId;
        const name = (nameInput && nameInput.value || '').trim();
        if (!name) { certificateStatus.textContent = 'Enter your name before creating a certificate.'; if (nameInput) nameInput.focus(); return; }
        const gate = pathGate(card);
        if (!gate.ready) { certificateStatus.textContent = 'Finish every lesson, score at least 70% on the practice knowledge check and complete the guided project checklist first.'; return; }
        if (!globalThis.crypto || !globalThis.crypto.getRandomValues) { certificateStatus.textContent = 'Secure random ID generation is unavailable.'; return; }
        const bytes = new Uint8Array(16);
        crypto.getRandomValues(bytes);
        const id = 'SU-' + [...bytes].map(n => n.toString(16).padStart(2, '0')).join('').toUpperCase();
        const record = {id, name, path: pathId, pathTitle, date: new Date().toISOString()};
        const records = intermediateRecords(); records.push(record);
        try { localStorage.setItem(certificatesKey, JSON.stringify(records)); }
        catch { certificateStatus.textContent = 'Could not save the certificate in this browser.'; return; }
        const printArea = document.getElementById('printArea');
        if (printArea) printArea.innerHTML = certificatePrintHtml({name, title: pathTitle, dateIso: record.date, id, theme: intermediateCertificateTheme(pathId)});
        window.print();
        certificateStatus.textContent = `Certificate created for ${pathTitle}. Choose “Save as PDF” in the print dialog to keep a copy. It is a self-reported keepsake, not a verified credential.`;
        renderCertificateRows();
      });
    }
  }
  function updateCertificates() { renderCertificateRows(); }
  function update() {
    for (const card of cards) {
      const group = [...card.querySelectorAll('[data-complete]')];
      card.querySelector('[data-course-progress]').textContent = `${group.filter(box => box.checked).length} / ${group.length} lessons completed`;
      const tasks = [...card.querySelectorAll('[data-project]')], form = card.querySelector('[data-quiz]'), count = form.querySelectorAll('fieldset').length;
      const score = savedScores[card.dataset.course], summary = card.querySelector('[data-course-summary]');
      const quiz = Number.isInteger(score) && score >= 0 && score <= count ? `Last practice quiz: ${score}/${count}` : 'Practice quiz not attempted';
      summary.textContent = `Project checklist: ${tasks.filter(item => item.checked).length}/${tasks.length} · ${quiz}`;
      summary.hidden = false;
    }
    progress.textContent = `${boxes.filter(box => box.checked).length} / ${boxes.length} lessons completed · self-reported`;
    renderCertificateRows();
  }
  for (const box of boxes) box.addEventListener('change', () => { save(keys.lessons, selections(boxes, 'complete')); update(); });
  for (const box of projects) box.addEventListener('change', () => { save(keys.projects, selections(projects, 'project')); update(); });
  document.getElementById('advanced-search').addEventListener('input', event => {
    const terms = event.target.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    let found = 0;
    for (const card of cards) { card.hidden = !terms.every(term => card.textContent.toLocaleLowerCase().includes(term)); if (!card.hidden) found++; }
    document.getElementById('advanced-empty').hidden = found !== 0;
  });
  // A directory link must remain usable even if a prior search hid its destination.
  document.querySelectorAll('.path-directory a').forEach(link => link.addEventListener('click', () => {
    const search = document.getElementById('advanced-search');
    if (search.value) { search.value = ''; search.dispatchEvent(new Event('input')); }
  }));
  let worker = null, timer = null;
  function stop() { if (worker) worker.terminate(); worker = null; clearTimeout(timer); timer = null; }
  document.addEventListener('click', event => {
    const open = event.target.closest('[data-open-runner]');
    if (open) {
      const lesson = open.closest('.advanced-lesson'), panel = lesson.querySelector('.advanced-runner'), editor = panel.querySelector('textarea');
      if (panel.hidden) { if (!editor.dataset.initialized) { editor.value = lesson.querySelector('code').textContent; editor.dataset.initialized = 'yes'; } panel.hidden = false; editor.focus(); }
      return;
    }
    const run = event.target.closest('[data-run-python]'), cancel = event.target.closest('[data-stop-python]');
    if (!run && !cancel) return;
    const panel = (run || cancel).closest('.advanced-runner'), output = panel.querySelector('pre');
    if (cancel) { stop(); output.textContent = 'Execution stopped.'; return; }
    stop(); output.textContent = 'Starting Python runtime…';
    try {
      const current = new Worker('../runner-worker.js'); worker = current;
      timer = setTimeout(() => { if (worker === current) { stop(); output.textContent = 'Execution timed out. Check for a long-running loop or slow runtime download.'; } }, 45000);
      current.onmessage = ({data}) => { if (worker !== current) return; if (data.status) output.textContent = data.status; if (typeof data.output === 'string') { output.textContent = data.output; stop(); } };
      current.onerror = () => { if (worker === current) { stop(); output.textContent = 'Could not start the Python runtime. Try again when the runtime is available.'; } };
      current.postMessage({mode:'python', code:panel.querySelector('textarea').value});
    } catch { stop(); output.textContent = 'Your browser could not start the practice runtime.'; }
  });
  window.addEventListener('pagehide', stop);
  update();
  renderCertificateRows();
})();
