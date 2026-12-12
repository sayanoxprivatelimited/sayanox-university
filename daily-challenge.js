// Rotating daily coding challenge. One question per UTC day, chosen from a
// public bank. Hints and answers are open learning aids, not a secure exam.
const dailyChallenges = [
  {topic:'JavaScript', q:'In JavaScript, what does typeof null return?', hint:'It is a famous historical quirk from 1995 — it does not return "null".', answer:'"object" — early JavaScript represented null as a null pointer (0x00), and the behavior was kept for compatibility.'},
  {topic:'Python', q:'In Python, what does print(7 // 2) output?', hint:'// is floor division, not regular division.', answer:'3 — floor division divides and rounds down to the nearest whole number.'},
  {topic:'JavaScript', q:'In JavaScript, what is the result of "5" + 3?', hint:'When one operand is a string, + has a special meaning.', answer:'"53" — with a string operand, + concatenates instead of adding numbers.'},
  {topic:'JavaScript', q:'In JavaScript, what is the result of "5" - 3?', hint:'Unlike +, the - operator has no string version.', answer:'2 — subtraction coerces the string "5" to the number 5.'},
  {topic:'Python', q:'In Python, what does bool([]) return?', hint:'Empty containers have a truth value.', answer:'False — an empty list is falsy; a non-empty list is truthy.'},
  {topic:'SQL', q:'Which SQL clause filters rows before they are returned?', hint:'It comes after FROM and before ORDER BY.', answer:'WHERE — it keeps only rows that match a condition.'},
  {topic:'Git', q:'Which Git command stages all changes in the current directory?', hint:'It is the command you run before git commit.', answer:'git add . — it stages new, modified and deleted files under the current directory.'},
  {topic:'Python', q:'In Python, what does len("hello") return?', hint:'len counts items; for a string it counts characters.', answer:'5 — the string has five characters.'},
  {topic:'JavaScript', q:'In JavaScript, what does [1, 2, 3].map(n => n * 2) produce?', hint:'map builds a new array by applying a function to each item.', answer:'[2, 4, 6] — each element is doubled in a new array.'},
  {topic:'Networking', q:'Which HTTP status code means "Not Found"?', hint:'It is the most famous client-error code.', answer:'404 — the server could not find the requested resource.'},
  {topic:'Python', q:'In Python, what does sorted([3, 1, 2]) return?', hint:'sorted returns a new list and does not change the original.', answer:'[1, 2, 3] — a new ascending list; the original stays [3, 1, 2].'},
  {topic:'JavaScript', q:'In JavaScript, what does 1 === "1" evaluate to?', hint:'=== is strict equality: no type coercion.', answer:'false — the number 1 and the string "1" have different types.'},
  {topic:'SQL', q:'Which SQL keyword removes duplicate rows from a result?', hint:'It is placed right after SELECT.', answer:'DISTINCT — SELECT DISTINCT keeps only unique rows.'},
  {topic:'Computer Science', q:'What is the binary number 101 in decimal?', hint:'Each position is a power of two: 4, 2, 1.', answer:'5 — 1×4 + 0×2 + 1×1 = 5.'}
];

// Deterministic per UTC calendar day, so every learner sees the same question
// on the same date and it rotates through the whole bank.
function dailyChallengeIndex(date = new Date()) {
  const day = Math.floor(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / 86400000);
  return ((day % dailyChallenges.length) + dailyChallenges.length) % dailyChallenges.length;
}
function dailyChallengeFor(date = new Date()) { return dailyChallenges[dailyChallengeIndex(date)]; }

document.addEventListener('DOMContentLoaded', () => {
  const questionEl = document.getElementById('dailyQuestion');
  const dateEl = document.getElementById('dailyDate');
  const hintBtn = document.getElementById('dailyHintBtn');
  const ansBtn = document.getElementById('dailyAnswerBtn');
  const feedback = document.getElementById('dailyFeedback');
  const today = new Date();
  const challenge = dailyChallengeFor(today);
  if (questionEl) questionEl.textContent = challenge.q;
  if (dateEl) {
    const label = new Intl.DateTimeFormat('en-GB', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'}).format(today);
    dateEl.textContent = `${challenge.topic} · ${label} (UTC) · a new question every day`;
  }
  if (hintBtn && feedback) hintBtn.addEventListener('click', () => { feedback.textContent = `Hint: ${challenge.hint}`; });
  if (ansBtn && feedback) ansBtn.addEventListener('click', () => { feedback.textContent = `Answer: ${challenge.answer}`; });
});
