const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const els = {};
function el(id) { return els[id] ??= {textContent:'', addEventListener(type, fn){ this['on'+type] = fn; }}; }
let domReady;
const context = {
  document:{getElementById:el, addEventListener(type, fn){ if (type === 'DOMContentLoaded') domReady = fn; }},
  Intl, Date, console
};
vm.createContext(context);
vm.runInContext(fs.readFileSync('daily-challenge.js','utf8'), context);

const bank = vm.runInContext('dailyChallenges', context);
assert(bank.length >= 14, 'the daily bank needs enough questions to rotate');
for (const item of bank) {
  assert(typeof item.topic === 'string' && item.topic.length >= 2, 'daily topic');
  for (const key of ['q','hint','answer']) assert(typeof item[key] === 'string' && item[key].length > 5, `daily ${key}`);
}
// One question per UTC day, cycling through the whole bank.
const indexFor = (year, month, day) => vm.runInContext(`dailyChallengeIndex(new Date(Date.UTC(${year},${month},${day})))`, context);
const first = indexFor(2026, 0, 1);
assert.equal(indexFor(2026, 0, 2), (first + 1) % bank.length);
assert.equal(indexFor(2026, 0, 1 + bank.length), first); // wraps around
assert.notEqual(vm.runInContext('dailyChallengeFor(new Date(Date.UTC(2026,0,1))).q', context), vm.runInContext('dailyChallengeFor(new Date(Date.UTC(2026,0,2))).q', context));
assert(bank.every(item => item.q !== bank[0].q || item === bank[0]));

// DOM wiring: the question, date label, hint and answer all follow the day's item.
assert(typeof domReady === 'function');
domReady();
const today = vm.runInContext('dailyChallengeFor(new Date())', context);
assert.equal(els.dailyQuestion.textContent, today.q);
assert(els.dailyDate.textContent.includes(today.topic));
assert(els.dailyDate.textContent.includes('UTC'));
els.dailyHintBtn.onclick();
assert(els.dailyFeedback.textContent.startsWith('Hint:'));
assert(els.dailyFeedback.textContent.includes(today.hint));
els.dailyAnswerBtn.onclick();
assert(els.dailyFeedback.textContent.startsWith('Answer:'));
assert(els.dailyFeedback.textContent.includes(today.answer));

// The homepage keeps a no-JavaScript fallback question and the rotating hooks.
const html = fs.readFileSync('index.html','utf8');
assert(html.includes('id="dailyQuestion"'));
assert(html.includes('id="dailyDate"'));
assert(html.includes('src="daily-challenge.js"'));
assert(!fs.readFileSync('enhancements.js','utf8').includes('dailyHintBtn'));
console.log('Daily challenge rotation, wiring and homepage hooks passed.');
