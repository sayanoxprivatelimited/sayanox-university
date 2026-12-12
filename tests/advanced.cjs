const fs=require('node:fs'), assert=require('node:assert/strict'), cp=require('node:child_process'), os=require('node:os'), path=require('node:path'), vm=require('node:vm');
const courses=JSON.parse(fs.readFileSync('advanced/content.json','utf8'));
const catalogContext=vm.createContext({}); vm.runInContext(fs.readFileSync('advanced/catalog.js','utf8'),catalogContext);
const catalog=vm.runInContext('advancedCatalog',catalogContext);
assert.deepEqual(courses.map(c=>c.id),['python-intermediate','python-backend','advanced-c','rust-intermediate','advanced-web','devops-practical','practical-ai']);
assert.equal(courses.reduce((n,c)=>n+c.lessons.length,0),56);
for(const course of courses) for(const lesson of course.lessons) for(const key of ['title','concept','code','walkthrough','practice','question','answer']) assert(lesson[key] && lesson[key].length >= (key === "title" ? 3 : 10),`${course.id}: ${key}`);
cp.execFileSync(process.execPath,['scripts/update-advanced.cjs','--check']);
const python=courses[0].lessons, results=['Python: 25 minutes\n','Read (20 min)\n','Calling add\n5\n','Block 1\nBlock 2\n','start\nready\ncleanup\n',"['Done: A', 'Done: B']\n",'',"{'done': False}\n[{'title': 'Read', 'minutes': '20'}]\n"];
for(const [i,lesson] of python.slice(0,8).entries()) assert.equal(cp.execFileSync('python3',['-c',lesson.code],{encoding:'utf8',timeout:10000}),results[i],lesson.title);
assert.equal(cp.execFileSync('python3',['-c',python[8].code],{encoding:'utf8'}),"Goal(title='Read', minutes=30)\n");
cp.execFileSync('python3',['-c',python[9].code],{encoding:'utf8'});
// Run the new standalone examples and check their key boundaries.
assert.equal(cp.execFileSync('python3',['-c',python[10].code],{encoding:'utf8'}), '30\nInvalid: minutes must be between 0 and 1440\nInvalid: minutes must be a whole number\n');
assert.equal(cp.execFileSync('python3',['-c',python[11].code],{encoding:'utf8'}), "['Python']\n['Rust']\nFalse\n");
assert.equal(cp.execFileSync('python3',['-c',courses[1].lessons[8].code],{encoding:'utf8'}), "Transaction rolled back\n[('Read',)]\n");
assert.equal(cp.execFileSync('python3',['-c',courses[6].lessons[5].code],{encoding:'utf8'}), 'accuracy=0.86\nprecision=0.80\nrecall=0.40\n');
assert.equal(cp.execFileSync('python3',['-c',courses[6].lessons[6].code],{encoding:'utf8'}), 'No overlapping IDs\n');
for (const lesson of courses[4].lessons.slice(-2)) new vm.Script(lesson.code);
if(cp.spawnSync('rustc',['--version'],{stdio:'ignore'}).status===0) {
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'su-rust-'));
 try {
  for (const [i,lesson] of courses[3].lessons.slice(-2).entries()) {
   const source=path.join(dir,`example${i}.rs`), bin=path.join(dir,`example${i}`); fs.writeFileSync(source,lesson.code);
   cp.execFileSync('rustc',[...(i===1?['--test']:[]),source,'-o',bin]);
   const output=cp.execFileSync(bin,[],{encoding:'utf8'});
   if(i===0) assert.equal(output,'First: PYTHON\nNo topics\n'); else assert.match(output,/2 passed/);
  }
 } finally {fs.rmSync(dir,{recursive:true,force:true});}
}
for(const course of courses) assert.equal(course.outcomes.length,3);
const extras=JSON.parse(fs.readFileSync('advanced/enrichment.json','utf8'));
assert.deepEqual(Object.keys(extras).sort(),courses.map(c=>c.id).sort());
for(const course of courses) {
 const {project,quiz}=extras[course.id]; assert(project.steps.length>=4); assert(quiz.length>=3);
 assert.equal(catalog[course.id].lessons,course.lessons.length); assert.equal(catalog[course.id].tasks,project.steps.length); assert.equal(catalog[course.id].questions,quiz.length);
 for(const q of quiz) assert(q.question && q.explanation && q.options.length>=2 && Number.isInteger(q.answer) && q.answer>=0 && q.answer<q.options.length);
}
// Compile Python snippets that need external packages without importing those packages.
for(const lesson of [...courses[1].lessons.slice(0,4),courses[1].lessons[5],courses[6].lessons[0],courses[6].lessons[3]]) cp.execFileSync('python3',['-c','import ast,sys; ast.parse(sys.stdin.read())'],{input:lesson.code,encoding:'utf8'});
new vm.Script(courses[4].lessons[1].code); // browser fetch example syntax only
if(cp.spawnSync('gcc',['--version'],{stdio:'ignore'}).status===0){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'su-advanced-'));
 try{for(const [i,lesson] of courses[2].lessons.entries()) { const src=path.join(dir,`${i}.c`),bin=path.join(dir,`${i}`);fs.writeFileSync(src,lesson.code);cp.execFileSync('gcc',['-std=c11','-Wall','-Wextra','-Werror',src,'-o',bin]);assert.equal(cp.execFileSync(bin,[],{encoding:'utf8'}),['2\n','C: 25\n','study\n','7\n','42\n','4 16\n','study\n'][i]); }}finally{fs.rmSync(dir,{recursive:true,force:true});}
}
const html=fs.readFileSync('advanced/index.html','utf8');assert(html.includes('Publicly verifiable certificates for these paths are not available yet'));assert(!html.includes('verified certificate available'));
assert.equal((html.match(/data-portfolio=\"/g)||[]).length,7);
assert.equal((html.match(/class=\"quiz-feedback\"/g)||[]).length,21);
assert.equal((html.match(/data-course-summary/g)||[]).length,7);
assert.equal((html.match(/class=\"directory-card\"/g)||[]).length,7);
assert.equal((html.match(/class=\"course-outcomes\"/g)||[]).length,7);
assert(html.includes('id=\"advanced-resume\"'));

// Intermediate certificates (static wiring + pure gate/builder logic)
const advHtml = fs.readFileSync('advanced/index.html','utf8');
assert(advHtml.includes('id="intermediateCertificates"'));
assert(advHtml.includes('id="certificate-themes.js"') || advHtml.includes('certificate-themes.js'));
assert.equal((advHtml.match(/intermediate-certificate-row" data-cert-path=/g)||[]).length,7);
assert.equal((advHtml.match(/data-create-cert=/g)||[]).length,7);
assert(advHtml.includes('id="advancedCertificateStatus"'));
assert(advHtml.includes('id="printArea"'));
assert(advHtml.includes('Publicly verifiable certificates for these paths are not available yet'));
const themesContext = vm.createContext({Intl});
vm.runInContext(fs.readFileSync('certificate-themes.js','utf8'),themesContext);
const runThemes = s => vm.runInContext(s, themesContext);
assert.equal(runThemes('Object.keys(intermediateCertificateThemes).length'),7);
assert.equal(runThemes('Object.values(intermediateCertificateThemes).every(t => /^#[0-9a-f]{6}$/i.test(t.accent) && /^[A-Z0-9]{1,4}$/.test(t.monogram) && t.tagline.length > 5 && t.tagline.length <= 80)'),true);
assert.equal(runThemes('new Set(Object.values(intermediateCertificateThemes).map(t=>t.monogram)).size'),7);
assert.equal(runThemes('intermediateCertificateTheme("practical-ai").level'),'INTERMEDIATE PATH');
assert.equal(runThemes('intermediateCertificateTheme("advanced-c").kind'),'path');
assert.equal(runThemes('intermediateCertificateTheme("unknown").monogram'),'SX');
assert.equal(runThemes('intermediateCertificateReady({lessonsDone:7,lessonsTotal:7,quizScore:2,quizCount:3,projectDone:4,projectTotal:4})'),false);
assert.equal(runThemes('intermediateCertificateReady({lessonsDone:7,lessonsTotal:7,quizScore:3,quizCount:3,projectDone:4,projectTotal:4})'),true);
assert.equal(runThemes('intermediateCertificateReady({lessonsDone:6,lessonsTotal:7,quizScore:3,quizCount:3,projectDone:4,projectTotal:4})'),false);
assert.equal(runThemes('intermediateCertificateReady({lessonsDone:7,lessonsTotal:7,quizScore:3,quizCount:3,projectDone:3,projectTotal:4})'),false);
assert.equal(runThemes('intermediateCertificateReady({lessonsDone:7,lessonsTotal:7,quizScore:0,quizCount:0,projectDone:4,projectTotal:4})'),false);
assert.equal(runThemes('certificatePrintHtml({name:"<b>x</b>", title:"T", dateIso:"2026-12-12T00:00:00.000Z", id:"SU-" + "A".repeat(32), theme: intermediateCertificateTheme("practical-ai")}).includes("&lt;b&gt;x&lt;/b&gt;")'),true);
assert.equal(runThemes('certificatePrintHtml({name:"A", title:"T", dateIso:"2026-12-12T00:00:00.000Z", id:"SU-" + "A".repeat(32), theme: intermediateCertificateTheme("practical-ai")}).includes("<b>")'),false);
assert(runThemes('certificatePrintHtml({name:"A", title:"T", dateIso:"2026-12-12T00:00:00.000Z", id:"SU-" + "A".repeat(32), theme: intermediateCertificateTheme("advanced-web")})').includes('JSX'));
assert(runThemes('certificatePrintHtml({name:"A", title:"T", dateIso:"2026-12-12T00:00:00.000Z", id:"SU-" + "A".repeat(32), theme: intermediateCertificateTheme("advanced-web")})').includes('self-paced learning path'));
assert(runThemes('certificatePrintHtml({name:"A", title:"T", dateIso:"2026-12-12T00:00:00.000Z", id:"SU-" + "A".repeat(32), theme: certificateTheme({id:"python"})})').includes('self-paced course'));

console.log('Advanced curriculum, static generation and runnable Python/C examples passed.');
