const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const elements = {};
function el(id) {
  return elements[id] ??= {innerHTML:'', textContent:'', hidden:false, open:false, value:'', dataset:{}, style:{}, appendChild(){}, classList:{toggle(){return false}, contains(){return false}, remove(){}}, addEventListener(type, fn){this['on'+type]=fn}, querySelector(){return null}, setAttribute(){}, showModal(){this.open=true}, close(){this.open=false}};
}
const filters = ['all','programming','web','fundamentals'].map(x => ({dataset:{filter:x}, classList:{toggle(){}}, addEventListener(type,fn){this.fn=fn}}));
let printed = false;
const store = new Map();
let fakeAnswers = ['0','0','0','0','0','0','0','0'];
class FakeFormData { get(key) { return fakeAnswers[Number(key.replace('question',''))] ?? null; } }
const context = {document:{getElementById:el,querySelectorAll:()=>filters,createTreeWalker:()=>({nextNode(){return false}}),createElement:()=>({textContent:'',className:''}),createTextNode:text=>({textContent:text})},localStorage:{getItem(key){return store.has(key) ? store.get(key) : null},setItem(key,value){store.set(key,value)},removeItem(key){store.delete(key)}},window:{print(){printed=true},confirm(){return true},alert(){},location:{search:''}},URL,URLSearchParams,FormData:FakeFormData,crypto:{getRandomValues(a){a.fill(12);return a}},Intl,Date,console,setTimeout,clearTimeout};
vm.createContext(context);
vm.runInContext(fs.readFileSync('course-details.js','utf8'), context);
vm.runInContext(fs.readFileSync('certificate-themes.js','utf8'), context);
vm.runInContext(fs.readFileSync('quizzes.js','utf8'), context);
vm.runInContext(fs.readFileSync('projects.js','utf8'), context);
vm.runInContext(fs.readFileSync('challenges.js','utf8'), context);
vm.runInContext(fs.readFileSync('lesson-extras.js','utf8'), context);
vm.runInContext(fs.readFileSync('curriculum-expansion.js','utf8'), context);
vm.runInContext(fs.readFileSync('lesson-material.js','utf8'), context);
vm.runInContext(fs.readFileSync('app.js','utf8'), context);
vm.runInContext(fs.readFileSync('advanced/catalog.js','utf8'), context);
vm.runInContext(fs.readFileSync('backup.js','utf8'), context);
assert.equal(vm.runInContext('courses.length',context),27);
assert.equal(vm.runInContext('courses.reduce((sum, course) => sum + course.lessons.length, 0)',context),109);
assert.equal(vm.runInContext('courses.filter(c => lessonDepth[c.id]).every(c => c.lessons.length === lessonDepth[c.id].length + extraLessons[c.id].length && c.lessons.every(l => l.details && l.details.length >= 2))',context),true);
assert.equal(vm.runInContext('courses.filter(c => lessonDepth[c.id]).every(c => c.lessons.slice(-2).every(l => l.guide && l.guide.steps.length >= 3))',context),true);
assert(vm.runInContext("searchLessons('ডিকশনারিতে').some(r => r.lesson.title === 'Dictionaries and safe lookups')",context));
assert(vm.runInContext("lessonMarkdown(courses[0], courses[0].lessons[5], '').includes('Common mistake:')",context));


assert.equal(el('courseCount').textContent, String(vm.runInContext('courses.length',context)).padStart(2, '0'));
assert.equal((el('courseGrid').innerHTML.match(/class="course-card"/g)||[]).length,27);
assert.equal(vm.runInContext('courses.filter(c => courseProjects[c.id]).every(c => courseProjects[c.id].tasks.length >= 4)',context),true);
assert.equal(vm.runInContext('courses.every(c => { const p = courseProjects[c.id]; return p && p.title && p.level && p.brief && p.outcomes.length >= 2 && p.tasks.length >= 4 && p.tasks.every(t => typeof t === "string" && t.length > 10) && Array.isArray(p.review) && p.review.length >= 3 && p.stretch; })',context),true);
assert.equal(vm.runInContext('courses.filter(c => quizzes[c.id]).every(c => quizzes[c.id].length >= 1 && quizFor(c).every(q => q.answer >= 0 && q.answer < q.options.length))',context),true);
// Every course has a full knowledge check, and question text uses the `q` key
// the classroom renders (regression: newer courses once showed "undefined").
assert.equal(vm.runInContext('courses.every(c => quizzes[c.id] && quizzes[c.id].length >= 8 && quizzes[c.id].every(q => typeof q.q === "string" && q.q.length > 5 && q.explanation && q.options.length >= 3))',context),true);
assert.equal(vm.runInContext('courses.every(c => c.lessons.length >= 3 && c.lessons.every(l => l.title && l.text && l.code && l.practice))',context),true);
// Search result content and syntax tokens are rendered as text, not markup.
const payload = '</strong><img src=x onerror=alert(1)>';
const oldTitle = vm.runInContext('courses[0].lessons[0].title', context);
context.payload = payload;
vm.runInContext("courses[0].lessons[0].title = payload; renderLessonSearch('onerror')", context);
assert(!el('lessonSearchResults').innerHTML.includes('<img'));
assert(vm.runInContext('textSlots.includes(payload)', context));
context.oldTitle = oldTitle; vm.runInContext('courses[0].lessons[0].title = oldTitle', context);
const chunks = [];
const originalCreateText = context.document.createTextNode, originalCreate = context.document.createElement;
context.document.createTextNode = value => ({kind:'text', textContent:value});
context.document.createElement = () => ({kind:'span', className:'', textContent:''});
context.highlightTarget = {textContent:'', appendChild: item => chunks.push(item)};
vm.runInContext("highlightExample(highlightTarget, 'def x():\\n  return 42 # <img>', 'python')", context);
assert.equal(chunks.map(item=>item.textContent).join(''), 'def x():\n  return 42 # <img>');
assert(chunks.some(item=>item.className === 'syntax-keyword' && item.textContent === 'def'));
assert(chunks.every(item=>item.kind === 'text' || item.kind === 'span'));
context.document.createTextNode = originalCreateText; context.document.createElement = originalCreate;
filters[2].fn();
assert.equal((el('courseGrid').innerHTML.match(/class="course-card"/g)||[]).length,5);
for (const id of vm.runInContext('courses.map(c => c.id)', context)) {
  vm.runInContext(`openCourse(${JSON.stringify(id)})`,context);
  assert(el('courseDialog').open);
  assert(el('dialogContent').innerHTML.includes('Course overview'));
  assert(el('dialogContent').innerHTML.includes('Practice studio'));
  assert(el('dialogContent').innerHTML.includes('The story behind'));
}
vm.runInContext("openCourse('python'); currentLesson = 5; currentView = 'lesson'; renderDialog()",context);
assert(el('dialogContent').innerHTML.includes('chapter-walkthrough'));
assert(el('dialogContent').innerHTML.includes('Show the answer'));
assert(el('dialogContent').innerHTML.includes('lang=\"bn\"'));
vm.runInContext("openCourse('python'); currentView = 'lesson'; renderDialog()",context);
assert(!el('dialogContent').innerHTML.includes('id="certificateForm"'));
assert(el('dialogContent').innerHTML.includes('data-action="download-notes"'));
assert(el('dialogContent').innerHTML.includes('data-action="copy-example"'));
assert(el('dialogContent').innerHTML.includes('<pre tabindex="0" aria-label="Example code">'));
assert(el('dialogContent').innerHTML.includes('id="readingProgress"'));
assert(el('dialogContent').innerHTML.includes('id="summaryLanguage"'));
assert(el('dialogContent').innerHTML.includes('id="lessonCheckForm"'));
assert(el('dialogContent').innerHTML.includes('id="editorFontSize"'));
assert(el('dialogContent').innerHTML.includes('id="editorWrap"'));
el('dialogContent').onchange({target:{id:'editorFontSize',value:'18'}});
assert.equal(el('practiceEditor').style.fontSize,'18px');
assert.equal(store.get('sayanox-editor-font-size'),'18');
el('dialogContent').onchange({target:{id:'editorWrap',value:'off'}});
assert.equal(el('practiceEditor').wrap,'off');
assert.equal(store.get('sayanox-editor-wrap'),'off');
el('dialogContent').onchange({target:{id:'editorFontSize',value:'100'}});
assert.equal(store.get('sayanox-editor-font-size'),'18');
assert.throws(() => vm.runInContext("validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-editor-wrap':'html'}})",context), /Invalid editor wrapping/);
assert.throws(() => vm.runInContext("validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-editor-font-size':'999'}})",context), /Invalid editor size/);
assert.equal(vm.runInContext("collectBackup().data['sayanox-editor-font-size']",context),'18');
assert.equal(vm.runInContext('Object.entries(lessonExtras).every(([id, extras]) => { const course = courses.find(c => c.id === id); return course && extras.length === lessonDepth[id].length && extras.every(e => [e.summaries.en, e.summaries.bn, e.summaries.hi, e.tip, e.check.explanation].every(Boolean) && e.steps.length >= 3 && e.check.answer >= 0 && e.check.answer < e.check.options.length); })',context),true);
assert(vm.runInContext("searchLessons('সিলেক্টর').some(r => r.course.id === 'web')",context));
assert(vm.runInContext("searchLessons('प्राइमरी').some(r => r.course.id === 'sql')",context));
assert(vm.runInContext("searchLessons('বাইন্ডিং').some(r => r.course.id === 'javascript')",context));
assert(vm.runInContext("courses.find(c => c.id === 'javascript').lessons[2].code.includes('textContent')",context));

assert.equal(vm.runInContext('lessonExtras.python.length === lessonDepth.python.length && lessonExtras.python.every(e => [e.summaries.en, e.summaries.bn, e.summaries.hi, e.tip, e.check.explanation].every(Boolean) && e.steps.length >= 3 && e.check.answer >= 0 && e.check.answer < e.check.options.length)',context),true);
el('dialogContent').onchange({target:{id:'summaryLanguage',value:'bn'}});
assert.equal(store.get('sayanox-lesson-language'),'bn');
assert.equal(el('lessonSummary').lang,'bn');
assert.equal(el('lessonSummary').textContent,vm.runInContext('lessonExtras.python[0].summaries.bn',context));
assert(vm.runInContext("searchLessons('ভেরিয়েবল').some(r => r.course.id === 'python')",context));
assert(vm.runInContext("lessonMarkdown(currentCourse, currentCourse.lessons[0], '').includes(lessonExtras.python[0].summaries.bn)",context));
context.checkAnswer = '0';
const oldFormData = context.FormData;
context.FormData = class {get(){return context.checkAnswer}};
el('dialogContent').onsubmit({target:{id:'lessonCheckForm'},preventDefault(){}});
assert(el('lessonCheckResult').textContent.startsWith('Correct.'));
context.checkAnswer = '1';
el('dialogContent').onsubmit({target:{id:'lessonCheckForm'},preventDefault(){}});
assert(el('lessonCheckResult').textContent.startsWith('Not quite.'));
context.FormData = oldFormData;
assert.throws(() => vm.runInContext("validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-lesson-language':'xx'}})",context));
assert.equal(vm.runInContext("validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-lesson-language':'hi'}})['sayanox-lesson-language']",context),'hi');
assert.equal(vm.runInContext("validateBackup({format:backupFormat,version:backupVersion,data:{}}) && true",context),true);
vm.runInContext("restoreBackup(validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-lesson-language':'hi'}}))",context);
assert.equal(vm.runInContext('lessonLanguage',context),'hi');
vm.runInContext("restoreBackup(validateBackup({format:backupFormat,version:backupVersion,data:{}}))",context);
assert.equal(vm.runInContext('lessonLanguage',context),'en');
assert.equal(vm.runInContext('editorFontSize',context),'12');
assert.equal(vm.runInContext('editorWrap',context),'soft');
vm.runInContext("restoreBackup(validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-editor-font-size':'20','sayanox-editor-wrap':'off'}}))",context);
assert.equal(vm.runInContext('editorFontSize',context),'20');
assert.equal(vm.runInContext('editorWrap',context),'off');
vm.runInContext("restoreBackup(validateBackup({format:backupFormat,version:backupVersion,data:{}}))",context);

require('node:child_process').execFileSync(process.execPath, ['scripts/update-expanded-lessons.cjs','--check']);
require('node:child_process').execFileSync(process.execPath, ['scripts/update-lesson-reading.cjs','--check']);
assert(fs.readFileSync('sw.js','utf8').includes("'curriculum-expansion.js'"));
assert(vm.runInContext("searchLessons('nullish coalescing').some(r => r.course.id === 'javascript')",context));
assert(vm.runInContext("lessonMarkdown(courses[0], courses[0].lessons[0], '').includes(lessonDepth.python[0][0])",context));
assert(el('dialogContent').innerHTML.includes('class="lesson-depth"'));
assert(fs.readFileSync('sw.js','utf8').includes("'lesson-extras.js'"));
assert(vm.runInContext("searchLessons('indentation python').some(r => r.course.id === 'python')",context));
assert.equal(vm.runInContext("searchLessons('not-a-real-lesson').length",context), 0);
assert(vm.runInContext("searchLessons('PRINT(\"HELLO, WORLD!\")').some(r => r.course.id === 'python')",context));
assert.equal(vm.runInContext("searchLessons('uniqueprivatenote').length",context),0);
assert.equal(vm.runInContext("lessonMinutes(courses[0].id, 0) >= 4",context), true);
assert(vm.runInContext("lessonMarkdown(courses[0], {title:'t', text:'x', code:'~~~', practice:'p'}, '').includes('~~~~\\n~~~\\n~~~~')",context));
assert(vm.runInContext("lessonMarkdown(courses[0], courses[0].lessons[0], 'Private note').includes('Private note')",context));
context.window.confirm = () => false;
el('dialogContent').onclick({target:{closest(sel){return sel==='[data-action]'?{dataset:{action:'complete'}}:null}}});
assert.equal(vm.runInContext('doneFor(currentCourse).length',context),0);
context.window.confirm = () => true;
el('dialogContent').oninput({target:{id:'lessonNotes',value:'My notes'}});
assert.equal(store.get('sayanox-notes-python-0'),'My notes');
el('dialogContent').oninput({target:{id:'practiceEditor',value:'print(42)'}});
assert.equal(store.get('sayanox-draft-python-0'),'print(42)');
el('dialogContent').onclick({target:{closest(sel){return sel==='[data-action]'?{dataset:{action:'bookmark'}}:null}}});
assert(JSON.parse(store.get('sayanox-bookmarks'))['sayanox-bookmark-python-0']);
vm.runInContext("currentView='challenge'; challengeIndex=0; renderDialog()",context);
assert(el('dialogContent').innerHTML.includes('Hint 1'));
assert(el('dialogContent').innerHTML.includes('id="challengeSolution" hidden'));
vm.runInContext("challengeAttempts.add('python-0'); renderDialog()",context);
assert(!el('dialogContent').innerHTML.includes('id="challengeSolution" hidden'));
vm.runInContext("currentView='project'; renderDialog()",context);
assert(el('dialogContent').innerHTML.includes('Build it step by step'));
el('dialogContent').onchange({target:{matches(){return true},dataset:{projectTask:'0'},checked:true}});
assert.equal(store.get('sayanox-project-python'),'[0]');
vm.runInContext("currentView='quiz'; renderDialog()",context);
assert(el('dialogContent').innerHTML.includes('id="quizForm"'));
el('dialogContent').onsubmit({target:{id:'quizForm'},preventDefault(){}});
assert.equal(JSON.parse(store.get('sayanox-quiz-scores')).python,4);
assert(el('dialogContent').innerHTML.includes('quiz-explanation'));
el('dialogContent').onclick({target:{closest(sel){return sel==='[data-action]'?{dataset:{action:'retry-wrong'}}:null}}});
assert.equal(vm.runInContext('quizRetryAnswers.filter(v => v !== null).length',context),4);
fakeAnswers = vm.runInContext('quizFor(currentCourse).map(q => String(q.answer))',context);
el('dialogContent').onsubmit({target:{id:'quizForm'},preventDefault(){}});
assert.equal(JSON.parse(store.get('sayanox-quiz-scores')).python,8);
vm.runInContext("currentView='lesson'; renderDialog()",context);
for (let i=0;i<5;i++) {
  vm.runInContext(`currentLesson=${i}`,context);
  el('dialogContent').onclick({target:{closest(sel){return sel==='[data-action]'?{dataset:{action:'complete'}}:null}}});
}
vm.runInContext("currentView='certificate'; renderDialog()",context);
assert(!el('dialogContent').innerHTML.includes('id="certificateForm"')); // Old completion remains, but new chapters must also be marked complete.
vm.runInContext("currentView='lesson'",context);
for (let i=5;i<vm.runInContext('currentCourse.lessons.length',context);i++) {
  vm.runInContext(`currentLesson=${i}`,context);
  el('dialogContent').onclick({target:{closest(sel){return sel==='[data-action]'?{dataset:{action:'complete'}}:null}}});
}
// The guided project checklist is a compulsory certificate gate.
const pythonProjectTasks = vm.runInContext('courseProjects.python.tasks.length', context);
for (let i = 1; i < pythonProjectTasks; i++) {
  el('dialogContent').onchange({target:{matches(){return true},dataset:{projectTask:String(i)},checked:true}});
}
vm.runInContext("currentView='certificate'; renderDialog()",context);
assert(el('dialogContent').innerHTML.includes('id="certificateForm"'));
vm.runInContext("printCertificate('<Student>', currentCourse)",context);
assert(printed);
assert(!el('printArea').innerHTML.includes('<Student>'));
assert(el('printArea').innerHTML.includes('&lt;Student&gt;')); // user text is escaped, not interpolated raw
assert(el('printArea').innerHTML.includes('Sayan Mahata'));
assert(el('printArea').innerHTML.includes('cert-seal'));
assert(el('printArea').innerHTML.includes('BEGINNER COURSE'));
assert(el('printArea').innerHTML.includes('--cert-accent:#2b5b84'));
assert(el('printArea').innerHTML.includes('This checks the ID format only. Certificates are self-reported and not independently verified.'));
assert.equal(JSON.parse(store.get('sayanox-certificates-v1'))[0].id, 'SU-' + '0C'.repeat(16));
// Certificate creation also requires the knowledge-check pass mark (70%) and the guided-project checklist.
vm.runInContext("openCourse('typescript'); progress.typescript = currentCourse.lessons.map((_, i) => i); saveProgress(); currentView = 'certificate'; quizScores.typescript = 5; renderDialog();", context);
assert(!el('dialogContent').innerHTML.includes('id="certificateForm"'));
assert(el('dialogContent').innerHTML.includes('70%'));
assert(el('dialogContent').innerHTML.includes('Three steps unlock'));
assert(el('dialogContent').innerHTML.includes('guided project steps'));
printed = false;
vm.runInContext("printCertificate('Student', currentCourse)", context);
assert(!printed); // blocked until the quiz is passed and the project checklist is complete
vm.runInContext("quizScores.typescript = 6; renderDialog();", context);
assert(!el('dialogContent').innerHTML.includes('id="certificateForm"')); // project checklist is still required
const tsProjectTasks = vm.runInContext('courseProjects.typescript.tasks.length', context);
for (let i = 0; i < tsProjectTasks; i++) {
  el('dialogContent').onchange({target:{matches(){return true},dataset:{projectTask:String(i)},checked:true}});
}
vm.runInContext("currentView = 'certificate'; renderDialog();", context);
assert(el('dialogContent').innerHTML.includes('id="certificateForm"'));
// Per-course certificate identity (27 unique themes, honest template)
assert.equal(vm.runInContext('courses.every(c => certificateThemes[c.id])', context), true);
assert.equal(vm.runInContext('Object.keys(certificateThemes).length', context), 27);
assert.equal(vm.runInContext('Object.values(certificateThemes).every(t => /^#[0-9a-f]{6}$/i.test(t.accent) && /^[A-Z0-9]{1,4}$/.test(t.monogram) && typeof t.tagline === "string" && t.tagline.length > 5 && t.tagline.length <= 80)', context), true);
assert.equal(vm.runInContext('new Set(Object.values(certificateThemes).map(t => t.monogram)).size', context), 27);
assert.equal(vm.runInContext('certificateTheme({id:"python"}).level', context), 'BEGINNER COURSE');
assert.equal(vm.runInContext('certificateTheme({id:"quantum"}).level', context), 'EXPANSION COURSE');
assert.equal(vm.runInContext('certificateTheme({id:"unknown-course"}).monogram', context), 'SX');
assert(el('dialogContent').innerHTML.includes('cert-course-chip'));

// Backup validates known keys and restores only application-owned data.
store.set('unrelated-app-key','keep');
const backup = vm.runInContext('collectBackup()', context);
assert.equal(backup.data['sayanox-notes-python-0'], 'My notes');
assert.equal(backup.data['sayanox-project-python'], JSON.stringify([...Array(pythonProjectTasks).keys()]));
assert(JSON.parse(backup.data['sayanox-certificates-v1'])[0].id.startsWith('SU-'));
assert.equal(backup.data['unrelated-app-key'], undefined);
store.set('sayanox-advanced-progress-v1','{"python-intermediate":[0,8]}');
store.set('sayanox-advanced-projects-v1','{"python-intermediate":[0,1]}');
store.set('sayanox-advanced-scores-v1','{"python-intermediate":2}');
store.set('sayanox-advanced-last-v1','{"course":"python-intermediate","index":8}');
store.set('sayanox-advanced-portfolio-v1','{"python-intermediate":"https://example.com/my-project"}');
const advancedBackup = vm.runInContext('collectBackup()', context);
assert.equal(advancedBackup.data['sayanox-advanced-progress-v1'], '{"python-intermediate":[0,8]}');
assert.equal(advancedBackup.data['sayanox-advanced-projects-v1'], '{"python-intermediate":[0,1]}');
assert.equal(advancedBackup.data['sayanox-advanced-scores-v1'], '{"python-intermediate":2}');
assert.equal(advancedBackup.data['sayanox-advanced-last-v1'], '{"course":"python-intermediate","index":8}');
assert.equal(advancedBackup.data['sayanox-advanced-portfolio-v1'], '{"python-intermediate":"https://example.com/my-project"}');
assert.throws(() => vm.runInContext(`validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-advanced-last-v1':'{"course":"python-intermediate","index":999}'}})`,context), /Invalid intermediate resume/);
assert.throws(() => vm.runInContext(`validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-advanced-portfolio-v1':'{"python-intermediate":"javascript:alert(1)"}'}})`,context), /Invalid intermediate project links/);
assert.throws(() => vm.runInContext(`validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-advanced-portfolio-v1':'{"python-intermediate":"https://name:secret@example.com/"}'}})`,context), /Invalid intermediate project links/);

// New lessons are appended; previously exported indices still validate.
vm.runInContext(`validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-advanced-progress-v1':'{"python-intermediate":[0,11]}','sayanox-advanced-last-v1':'{"course":"python-intermediate","index":11}'}})`,context);
assert.throws(() => vm.runInContext(`validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-advanced-progress-v1':'{"python-intermediate":[999]}'}})`,context), /Invalid intermediate/);
assert.throws(() => vm.runInContext(`validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-advanced-projects-v1':'{"python-intermediate":[0,0]}'}})`,context), /Invalid intermediate/);
assert.throws(() => vm.runInContext(`validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-advanced-scores-v1':'{"python-intermediate":4}'}})`,context), /Invalid intermediate/);
assert.throws(() => vm.runInContext(`validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-advanced-progress-v1':'{"not-a-path":[0]}'}})`,context), /Invalid intermediate/);
// Old backups predate intermediate keys and must not erase newer data.
context.advancedBackup = advancedBackup;
vm.runInContext('restoreBackup({})',context);
assert.equal(store.get('sayanox-advanced-progress-v1'),'{"python-intermediate":[0,8]}');
assert.equal(store.get('sayanox-advanced-last-v1'),'{"course":"python-intermediate","index":8}');
assert.equal(store.get('sayanox-advanced-portfolio-v1'),'{"python-intermediate":"https://example.com/my-project"}');
store.set('sayanox-advanced-progress-v1','{"python-intermediate":[1]}');
vm.runInContext('restoreBackup(advancedBackup.data)',context);
assert.equal(store.get('sayanox-advanced-progress-v1'),'{"python-intermediate":[0,8]}');

assert(!el('courseGrid').innerHTML.includes('aria-label="Open '));
store.set('sayanox-weekly-goal','12');
assert.equal(vm.runInContext("collectBackup().data['sayanox-weekly-goal']",context),'12');
context.savedBackup = backup;
vm.runInContext('validateBackup(savedBackup)',context);
assert.throws(() => vm.runInContext("validateBackup({format:'sayanox-learning-backup',version:1,data:{'unrelated-app-key':'bad'}})",context), /unsupported entry/);
for (const invalid of ['0','36','1.5','<img>']) { context.invalidGoal = invalid; assert.throws(() => vm.runInContext("validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-weekly-goal':invalidGoal}})",context), /Invalid weekly goal/); }
assert.equal(vm.runInContext("validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-weekly-goal':'35'}})['sayanox-weekly-goal']",context),'35');
assert.throws(() => vm.runInContext("validateBackup({format:'sayanox-learning-backup',version:1,data:{'sayanox-progress-v1':'{\"python\":[999]}'}})",context), /Invalid lesson progress/);
store.set('sayanox-notes-python-0','Changed');
vm.runInContext('restoreBackup(savedBackup.data)',context);
assert.equal(store.get('sayanox-notes-python-0'),'My notes');
assert.equal(store.get('unrelated-app-key'),'keep');
// A failed import write must restore the pre-import state when storage recovers.
store.set('sayanox-notes-python-0','before failed import');
let failOnce = true;
const normalSet = context.localStorage.setItem;
context.localStorage.setItem = (key,value) => { if (failOnce && key === 'sayanox-notes-python-0') { failOnce = false; throw Error('quota'); } normalSet(key,value); };
assert.throws(() => vm.runInContext('restoreBackup(savedBackup.data)', context), /previous data was restored/);
assert.equal(store.get('sayanox-notes-python-0'), 'before failed import');
context.localStorage.setItem = normalSet;
// The disposable worker is terminated when the run timeout expires.
let timeoutHandler, fakeWorker;
context.setTimeout = (fn, ms) => { assert.equal(ms,45000); timeoutHandler = fn; return 9; };
context.clearTimeout = () => {};
context.Worker = class { constructor(){ fakeWorker=this; this.terminated=false; } postMessage(data){this.data=data;} terminate(){this.terminated=true;} };
vm.runInContext("currentCourse = courses[0]; currentView = 'lesson'; currentLesson = 0", context);
el('practiceEditor').value = 'print(42)';
vm.runInContext('runCode()',context);
assert.equal(fakeWorker.data.mode,'python'); timeoutHandler();
assert(fakeWorker.terminated); assert.match(el('studioOutput').textContent,/timed out/);
// Static fallback and offline precache cover every course and every local asset.
const html = fs.readFileSync('index.html','utf8'), staticCourses = fs.readFileSync('courses.html','utf8');
assert.match(html, /<noscript>[\s\S]*?Browse introductory courses[\s\S]*?<\/noscript>/);
assert(html.includes('Self-reported completion certificate, not an independently verified or accredited credential.'));
const footer = html.match(/<footer>[\s\S]*?<\/footer>/)[0];
for (const [href, label] of [['about/','About'], ['contact/','Contact'], ['privacy/','Privacy'], ['terms/','Terms'], ['https://github.com/sayanoxprivatelimited/sayanox-university','GitHub']]) assert(footer.includes(`href="${href}">${label}</a>`));
const disclaimer = 'This checks the ID format only. Certificates are self-reported and not independently verified.';
assert(fs.readFileSync('verify/index.html','utf8').includes(disclaimer));
const verifyEls = {verifyForm:{addEventListener(type, fn){this.submit = fn}}, certificateId:{value:''}, verifyResult:{textContent:''}};
vm.runInNewContext(fs.readFileSync('verify.js','utf8'), {document:{getElementById:id=>verifyEls[id]}});
for (const [input, expected] of [['SU-'+'a'.repeat(32), /format looks correct/], ['SU-'+'Z'.repeat(32), /format does not match/], ['', /format does not match/]]) {
  verifyEls.certificateId.value = input; verifyEls.verifyForm.submit({preventDefault(){}}); assert.match(verifyEls.verifyResult.textContent, expected);
}
// Both hosts must serve the same policy; narrower Cloudflare rules detach before replacing.
const vercel = JSON.parse(fs.readFileSync('vercel.json','utf8')).headers;
const headerBlocks = fs.readFileSync('_headers','utf8').trim().split(/\n\s*\n/);
const applyCloudflare = path => {
  const result = {};
  for (const block of headerBlocks) {
    const [pattern, ...lines] = block.split('\n');
    if (pattern !== '/*' && pattern !== path) continue;
    for (const line of lines) { const text = line.trim(); if (text.startsWith('! ')) delete result[text.slice(2).toLowerCase()]; else { const i = text.indexOf(':'); const key = text.slice(0,i).toLowerCase(); result[key] = result[key] ? `${result[key]}, ${text.slice(i+1).trim()}` : text.slice(i+1).trim(); } }
  }
  return result;
};
for (const [path, special] of [['/', null], ['/runner-worker.js', '/runner-worker.js'], ['/preview.html', '/preview.html'], ['/preview', '/preview'], ['/preview/', '/preview/']]) {
  const expected = Object.fromEntries(vercel[0].headers.map(h=>[h.key.toLowerCase(),h.value]));
  if (special) for (const h of vercel.find(rule=>rule.source===special).headers) expected[h.key.toLowerCase()] = h.value;
  assert.deepEqual(applyCloudflare(path), expected, `header mismatch for ${path}`);
  const scriptSrc = expected['content-security-policy'].match(/(?:^|;)\s*script-src\s+([^;]+)/)[1];
  assert(!scriptSrc.includes("'unsafe-inline'"), `unsafe inline scripts on ${path}`);
}
// The only inline bootstrap is hash-pinned for an offline opaque-origin preview.
const cryptoNode = require('node:crypto');
const preview = fs.readFileSync('preview.html','utf8');
const bootstrap = preview.match(/<script>([\s\S]*?)<\/script>/)[1];
const bootstrapHash = "'sha256-" + cryptoNode.createHash('sha256').update(bootstrap).digest('base64') + "'";
assert(preview.includes(bootstrapHash));
assert(applyCloudflare('/preview.html')['content-security-policy'].includes(bootstrapHash));
for (const file of ['index.html','verify/index.html','courses.html','about/index.html','contact/index.html','privacy/index.html','terms/index.html','roadmap/index.html','advanced/index.html','learning-paths/index.html']) {
  for (const script of fs.readFileSync(file,'utf8').matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    // application/ld+json is inert structured data, not executable JavaScript.
    if (/type\s*=\s*["']application\/ld\+json["']/.test(script[1])) {
      assert.doesNotThrow(() => JSON.parse(script[2]), `Invalid JSON-LD in ${file}`);
      continue;
    }
    assert(/\bsrc=/.test(script[1]) && !script[2].trim(), `Unexpected inline script in ${file}`);
  }
}
const siteUrl = fs.readFileSync('site-url.txt','utf8').trim();
assert(html.includes(`rel="canonical" href="${siteUrl}"`));
assert(html.includes(`property="og:url" content="${siteUrl}"`));
// SEO remains server-rendered, accurate, and aligned with the single site URL.
assert(html.includes('<meta name="google-site-verification" content="WfYTLVQ9RGRXAi5adJQg6bqLVG5Am6ITTobTYieMxaE">'));
assert.match(html, /<a href="courses\.html">Read free course lessons without JavaScript/);
assert.match(html, /itemscope itemtype="https:\/\/schema\.org\/WebSite"/);
assert((staticCourses.match(/itemtype="https:\/\/schema\.org\/Course"/g) || []).length >= 10);
assert((staticCourses.match(/itemprop="isAccessibleForFree" content="true"/g) || []).length >= 10);
for (const id of vm.runInContext("courses.slice(0, 10).map(c => c.id)", context)) assert(staticCourses.includes(`itemprop="url" href="${siteUrl}courses.html#${id}"`));
const seoPages = [['index.html',''], ['courses.html','courses.html'], ['roadmap/index.html','roadmap/'], ['about/index.html','about/'], ['contact/index.html','contact/'], ['privacy/index.html','privacy/'], ['terms/index.html','terms/'], ['verify/index.html','verify/']];
const titles = new Set();
for (const [file,path] of seoPages) {
  const contents = fs.readFileSync(file,'utf8'), url = new URL(path,siteUrl).href;
  assert(contents.includes(`rel="canonical" href="${url}"`), `canonical for ${file}`);
  assert(contents.includes(`property="og:url" content="${url}"`));
  assert(contents.includes(`property="og:image" content="${siteUrl}social-card.png"`));
  assert(contents.includes(`name="twitter:image" content="${siteUrl}social-card.png"`));
  assert.match(contents, /<meta name="description" content="[^"]+"/);
  const title = contents.match(/<title>([^<]+)<\/title>/)[1]; assert(!titles.has(title)); titles.add(title);
}
const card = fs.readFileSync('social-card.png');
assert.equal(card.subarray(0,8).toString('hex'), '89504e470d0a1a0a');
assert.equal(card.readUInt32BE(16),1200); assert.equal(card.readUInt32BE(20),630);
// Exercise a domain change in a temporary copy; no site build is needed at runtime.
const os = require('node:os'), path = require('node:path'), cp = require('node:child_process');
const tempSeo = fs.mkdtempSync(path.join(os.tmpdir(), 'sayanox-seo-'));
try {
  fs.mkdirSync(path.join(tempSeo, 'scripts'));
  fs.copyFileSync('scripts/update-site-url.cjs', path.join(tempSeo, 'scripts/update-site-url.cjs'));
  for (const [file] of seoPages) { fs.mkdirSync(path.dirname(path.join(tempSeo, file)), {recursive:true}); fs.copyFileSync(file,path.join(tempSeo,file)); }
  fs.writeFileSync(path.join(tempSeo,'site-url.txt'),'https://example.org/\n');
  cp.execFileSync(process.execPath, ['scripts/update-site-url.cjs'], {cwd:tempSeo});
  for (const [file,subpath] of seoPages) {
    const contents=fs.readFileSync(path.join(tempSeo,file),'utf8');
    assert(contents.includes(`rel="canonical" href="https://example.org/${subpath}"`));
    assert(contents.includes('content="https://example.org/social-card.png"'));
    assert(contents.includes(`property="og:url" content="https://example.org/${subpath}"`));
  }
  assert(fs.readFileSync(path.join(tempSeo,'courses.html'),'utf8').includes('itemprop="url" href="https://example.org/courses.html#python"'));
  assert(fs.readFileSync(path.join(tempSeo,'sitemap.xml'),'utf8').includes('https://example.org/courses.html'));
  assert(fs.readFileSync(path.join(tempSeo,'robots.txt'),'utf8').includes('https://example.org/sitemap.xml'));
} finally { fs.rmSync(tempSeo,{recursive:true,force:true}); }
const sitemap = fs.readFileSync('sitemap.xml','utf8');
for (const path of ['', 'courses.html', 'roadmap/', 'about/', 'contact/', 'privacy/', 'terms/', 'verify/']) assert(sitemap.includes(`<loc>${new URL(path,siteUrl).href}</loc>`));
assert(fs.readFileSync('robots.txt','utf8').includes(`Sitemap: ${new URL('sitemap.xml',siteUrl).href}`));
const manifest = JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
assert(!/^[a-z]+:/i.test(manifest.start_url) && !/^[a-z]+:/i.test(manifest.scope));
for (const id of vm.runInContext("courses.slice(0, 10).map(c => c.id)",context)) { assert(html.includes(`courses.html#${id}`)); assert(staticCourses.includes(`id="${id}"`)); }
const swHandlers = {};
const runtimeCache = new Map();
let networkCalls = 0;
const swContext = {
  self:{addEventListener:(type, fn) => { swHandlers[type] = fn; }, location:{origin:'https://site.example'}},
  URL,
  caches:{open:async () => ({put:async (req, res) => { runtimeCache.set(req.url, res); }, addAll:async () => {}}), match:async req => runtimeCache.get(req.url), keys:async () => []},
  fetch:async req => { networkCalls += 1; return {ok:true, url:req.url, clone(){ return {cloned:true, url:req.url}; }}; }
};
vm.createContext(swContext); vm.runInContext(fs.readFileSync('sw.js','utf8'),swContext);
const precache = vm.runInContext('FILES',swContext);
for (const item of precache) assert(fs.existsSync(item), `Missing precache asset: ${item}`);
// Heavy practice runtimes download on first use instead of on first visit.
assert(!precache.some(item => item.startsWith('vendor/')), 'vendor runtimes must not be precached');
assert(precache.includes('daily-challenge.js'));
assert(precache.includes('enhancements.js'));
assert(precache.includes('lesson-material.js'));
assert(fs.readFileSync('index.html','utf8').includes('src="lesson-material.js"'));
assert(!fs.readFileSync('runner-worker.js','utf8').includes('cdnjs.cloudflare.com'));
// Exercise actual JavaScript worker execution and error reporting without network dependencies.
(async () => {
  const messages = [];
  const workerContext = {self:{postMessage: m => messages.push(m)}};
  vm.createContext(workerContext);
  vm.runInContext(fs.readFileSync('runner-worker.js','utf8'), workerContext);
  await workerContext.self.onmessage({data:{mode:'javascript',code:'console.log("Hello", 42)'}});
  assert.equal(messages.pop().output, 'Hello 42');
  await workerContext.self.onmessage({data:{mode:'javascript',code:'function double(n){return n*2}',challengeTests:'\nif(double(2)!==4) throw Error("wrong"); console.log("passed");'}});
  assert.match(messages.pop().output, /passed/);
  await workerContext.self.onmessage({data:{mode:'javascript',code:'throw new Error("bad code")'}});
  assert.match(messages.pop().output, /bad code/);
  // Service worker caches vendor runtimes on first use, then serves them offline.
  const vendorReq = {method:'GET', url:'https://site.example/vendor/pyodide/pyodide.js'};
  const ev1 = {request:vendorReq, respondWith(p){this.p=p;}};
  swHandlers.fetch(ev1); const res1 = await ev1.p;
  assert(res1 && res1.ok); assert(runtimeCache.has(vendorReq.url)); assert.equal(networkCalls,1);
  const ev2 = {request:vendorReq, respondWith(p){this.p=p;}};
  swHandlers.fetch(ev2); await ev2.p; assert.equal(networkCalls,1); // served from cache
  const cssReq = {method:'GET', url:'https://site.example/styles.css'};
  const ev3 = {request:cssReq, respondWith(p){this.p=p;}};
  swHandlers.fetch(ev3); await ev3.p; assert.equal(networkCalls,2); assert(!runtimeCache.has(cssReq.url));
  // Homepage certificate gallery: render, reprint (reuses stored ID), remove
store.set('sayanox-certificates-v1', JSON.stringify([{id:'SU-'+'1'.repeat(32), name:'Ada Lovelace', course:'Python Basics', date:'2026-12-01T10:00:00.000Z'}]));
store.set('sayanox-advanced-certificates-v1', JSON.stringify([{id:'SU-'+'2'.repeat(32), name:'Ada Lovelace', path:'practical-ai', pathTitle:'Practical Machine Learning & Local LLMs', date:'2026-12-02T10:00:00.000Z'}]));
vm.runInContext('renderMyCertificates()', context);
const galleryHtml = el('myCertificates').innerHTML;
assert(galleryHtml.includes('Python Basics'));
assert(galleryHtml.includes('Practical Machine Learning &amp; Local LLMs')); // escaped
assert(galleryHtml.includes('SU-'+'1'.repeat(32)));
assert(galleryHtml.includes('SU-'+'2'.repeat(32)));
assert(galleryHtml.includes('data-reprint-cert="b-0"'));
assert(galleryHtml.includes('data-reprint-cert="i-0"'));
printed = false;
el('myCertificates').onclick({target:{closest(sel){ return sel === '[data-reprint-cert]' ? {dataset:{reprintCert:'b-0'}} : (sel === '[data-remove-cert]' ? null : null); }}});
assert(printed);
assert(el('printArea').innerHTML.includes('SU-'+'1'.repeat(32))); // reprint reuses the stored ID
assert(!el('printArea').innerHTML.includes('SU-'+'2'.repeat(32)));
printed = false;
el('myCertificates').onclick({target:{closest(sel){ return sel === '[data-reprint-cert]' ? {dataset:{reprintCert:'i-0'}} : null; }}});
assert(printed);
assert(el('printArea').innerHTML.includes('Practical Machine Learning &amp; Local LLMs'));
assert(el('printArea').innerHTML.includes('INTERMEDIATE PATH'));
// removal splices the record out of storage (the mock window.confirm returns true)
el('myCertificates').onclick({target:{closest(sel){ return sel === '[data-remove-cert]' ? {dataset:{removeCert:'i-0'}} : null; }}});
assert.equal(JSON.parse(store.get('sayanox-advanced-certificates-v1')).length, 0);
assert(el('myCertificates').innerHTML.includes('SU-'+'1'.repeat(32)));
// backup round-trips both certificate keys
store.set('sayanox-advanced-certificates-v1', JSON.stringify([{id:'SU-'+'3'.repeat(32), name:'Ada Lovelace', path:'rust-intermediate', pathTitle:'Rust Intermediate', date:'2026-12-03T10:00:00.000Z'}]));
const certBackup = vm.runInContext('collectBackup()', context);
assert(JSON.parse(certBackup.data['sayanox-advanced-certificates-v1'])[0].path === 'rust-intermediate');
assert.throws(() => vm.runInContext(`validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-advanced-certificates-v1':'[{"id":"not-an-id","name":"N","path":"rust-intermediate","pathTitle":"T","date":"2026-12-03T10:00:00.000Z"}]'}})`,context), /Invalid intermediate certificates/);
assert.throws(() => vm.runInContext(`validateBackup({format:backupFormat,version:backupVersion,data:{'sayanox-advanced-certificates-v1':'[{"id":"SU-${'A'.repeat(32)}","name":"N","path":"not-a-path","pathTitle":"T","date":"2026-12-03T10:00:00.000Z"}]'}})`,context), /Invalid intermediate certificates/);
// empty gallery hides itself
store.set('sayanox-certificates-v1','[]'); store.set('sayanox-advanced-certificates-v1','[]');
vm.runInContext('renderMyCertificates()', context);
assert(el('myCertificates').hidden);

console.log('Smoke tests passed: classroom, projects, notes, quiz, backup validation, certificate and JS runner.');
})().catch(e => {console.error(e); process.exitCode=1;});
// PWA install UX, accessibility preferences and reduced-motion celebration.
const manifestA11y = JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
const enhancementsSrc = fs.readFileSync('enhancements.js','utf8');
const a11ySrc = fs.readFileSync('a11y.js','utf8');
const appSrc = fs.readFileSync('app.js','utf8');
const stylesSrc = fs.readFileSync('styles.css','utf8');
const indexSrc = fs.readFileSync('index.html','utf8');
const swSrc = fs.readFileSync('sw.js','utf8');
assert(indexSrc.includes('id="installApp"'), 'index.html has the install button');
assert(indexSrc.includes('id="certificateCelebration"'), 'index.html has the celebration banner');
assert(indexSrc.includes('id="dismissCelebration"'), 'celebration can be dismissed');
assert(enhancementsSrc.includes('beforeinstallprompt') && enhancementsSrc.includes('appinstalled'), 'install prompt is wired');
assert(enhancementsSrc.includes('dismissCelebration'), 'celebration dismissal is wired');
assert(a11ySrc.includes('sayanox-motion') && a11ySrc.includes('sayanox-contrast'), 'a11y.js persists preferences');
assert(appSrc.includes('certificateCelebration'), 'certificate creation reveals the celebration');
assert(stylesSrc.includes('prefers-reduced-motion'), 'reduced-motion media query present');
assert(stylesSrc.includes('data-contrast="high"'), 'high contrast styles present');
assert(stylesSrc.includes('heat-4') && stylesSrc.includes('.study-month-grid'), 'month heatmap styles present');
assert(manifestA11y.icons.some(icon => icon.sizes === '192x192' && icon.src === 'icon-192.png'), 'manifest has 192px PNG icon');
assert(manifestA11y.icons.some(icon => icon.sizes === '512x512' && icon.src === 'icon-512.png'), 'manifest has 512px PNG icon');
for (const page of ['index.html','courses.html','about/index.html','advanced/index.html','learning-paths/index.html','verify/index.html','contact/index.html','privacy/index.html','terms/index.html','roadmap/index.html']) {
  const prefix = page.includes('/') ? '../' : '';
  assert(fs.readFileSync(page,'utf8').includes(`<script src="${prefix}a11y.js"></script>`), `${page} applies accessibility preferences`);
}
assert(swSrc.includes('sayanox-static-v23') && swSrc.includes("'a11y.js'") && swSrc.includes('assets/icon-192.png') && swSrc.includes('assets/icon-512.png'), 'service worker precaches the new assets at v23');
