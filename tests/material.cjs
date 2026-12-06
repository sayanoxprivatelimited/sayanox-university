const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const elements = {};
function el(id) { return elements[id] ??= {innerHTML:'',textContent:'',hidden:false,open:false,value:'',dataset:{},style:{},appendChild(){},classList:{toggle(){return false},contains(){return false},remove(){}},addEventListener(){},querySelector(){return null},setAttribute(){},showModal(){},close(){}}; }
const filters = ['all'].map(x => ({dataset:{filter:x},classList:{toggle(){}},addEventListener(){}}));
const store = new Map();
const context = {
  document:{getElementById:el,querySelectorAll:()=>filters,createTreeWalker:()=>({nextNode(){return false}}),createElement:()=>({}),createTextNode:t=>({textContent:t})},
  localStorage:{getItem(k){return store.get(k)??null},setItem(k,v){store.set(k,v)},removeItem(){}},
  window:{print(){},confirm(){return true},alert(){},location:{search:''}}, URL, URLSearchParams,
  FormData:class{get(){return null}}, crypto:{getRandomValues(a){a.fill(1);return a}}, Intl, Date, console, setTimeout, clearTimeout
};
vm.createContext(context);
for (const f of ['course-details.js','quizzes.js','projects.js','challenges.js','lesson-extras.js','curriculum-expansion.js','lesson-material.js','app.js']) vm.runInContext(fs.readFileSync(f,'utf8'), context);

const material = vm.runInContext('lessonMaterial', context);
const INTRO = ['python','rust','c','web','javascript','cs','go','sql','git','ai'];
const EXPANSION = ['typescript','devops','security','react','nodejs','linux','dsa','sysdesign','cloud','sayanox','nextjs','postgres','llm','networking','graphql','malware','quantum'];
const ALL = [...INTRO, ...EXPANSION];
assert.deepEqual(Object.keys(material).sort(), ALL.slice().sort());

let totalWords = 0, totalExercises = 0;
for (const id of ALL) {
  const lessons = vm.runInContext('courses', context).find(c => c.id === id).lessons;
  assert.equal(material[id].length, lessons.length, `${id} material must match lesson count`);
  let courseWords = 0;
  for (const [i, item] of material[id].entries()) {
    assert(Array.isArray(item.sections) && item.sections.length >= 3, `${id}[${i}] needs >=3 sections`);
    assert(Array.isArray(item.exercises) && item.exercises.length === 5, `${id}[${i}] needs 5 substantive exercises`);
    for (const s of item.sections) {
      assert(s.h && s.h.length > 5, `${id}[${i}] section heading`);
      assert(typeof s.body === 'string' && s.body.split(/\s+/).length >= 45, `${id}[${i}] section body needs substance (${s.h})`);
    }
    courseWords += item.sections.reduce((sum, s) => sum + s.body.split(/\s+/).length, 0) + item.exercises.join(' ').split(/\s+/).length;
  }
  totalWords += courseWords;
  totalExercises += material[id].reduce((sum, item) => sum + item.exercises.length, 0);
  console.log(`${id.padEnd(12)} ${material[id].length} lessons, ~${courseWords} words, est. ${vm.runInContext(`courses.find(c=>c.id==='${id}').lessons.reduce((sum,_,i)=>sum+lessonMinutes('${id}',i),0)`, context)} min with practice`);
}
assert(totalWords >= 20000, `expected >=20k material words, got ${totalWords}`);
assert.equal(totalExercises, ALL.reduce((sum, id) => sum + material[id].length * 5, 0));
// Every beginner course must demand at least ~5 hours of focused practice.
for (const id of INTRO) {
  const total = vm.runInContext(`courses.find(c=>c.id==='${id}').lessons.reduce((sum,_,i)=>sum+lessonMinutes('${id}',i),0)`, context);
  assert(total >= 300, `${id} estimates only ${total} minutes; expected >=300 (~5 hours)`);
}
// Expansion courses are 3-4 lessons, so use a per-lesson sanity gate instead.
for (const id of EXPANSION) {
  for (let i = 0; i < material[id].length; i++) {
    const mins = vm.runInContext(`lessonMinutes('${id}',${i})`, context);
    assert(mins >= 45, `${id} lesson ${i} estimates only ${mins} minutes; expected >=45`);
  }
}

// The lesson view actually renders the new section.
vm.runInContext("openCourse('python'); currentLesson = 0; currentView = 'lesson'; renderDialog();", context);
const html = el('dialogContent').innerHTML;
assert(html.includes('Go deeper'));
assert(html.includes('Practice exercises'));
const slots = vm.runInContext('textSlots', context).join(' ');
assert(slots.includes('How Python executes your code'));
console.log('Material words:', totalWords, 'exercises:', totalExercises);
console.log('Beginner-course deep-dive material passed.');
