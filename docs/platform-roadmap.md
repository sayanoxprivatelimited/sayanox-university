# Platform roadmap

This is a staged plan, not a claim that the items below exist. The site is
currently a static, free, guest-only learning experience; notes, progress and
certificates stay on the device. Existing course material is introductory.
Features will be released and tested incrementally rather than represented by
placeholder buttons or promises of accreditation.

## Phase 1 — learning and practice (shipped)

- Add full-text search across published lesson titles, text, examples and
  exercises; personal notes are not searched or uploaded.
- Show beginner level, approximate lesson times and reading progress; offer
  example copying, Markdown lesson/notes downloads and confirmation before
  self-reported completion.
- Add four suggested career paths and public, progressive challenge hints and
  example solutions after an attempt. Existing Python, SQL, JavaScript and
  HTML/CSS practice remains browser-based. Checks and solutions are public;
  they are not hidden tests or a secure examination.
- Build on existing bookmarks, notes, lesson navigation, quizzes, accessibility,
  responsive layouts, local backups, offline caching, SEO and CI. Expand tests.

## Curriculum and inclusive content — current increments

- The original five Python lessons and original three lessons each in JavaScript,
  HTML/CSS and SQL have English guided steps and tips, an
  optional single-question check, and short English, Bengali and Hindi supporting
  summaries. The summary language preference is browser-local and can be backed
  up. The no-JavaScript reading page includes the same guides and translations.
- All ten introductory courses have two additional English chapters and longer
  explanations for their original lessons. New chapters have examples and
  practice, an English step-by-step walkthrough, a short Bengali supporting
  summary and a revealable self-check answer. They do not yet have Hindi
  summaries or interactive multiple-choice checks.
  Existing progress and certificate records remain stored; new lessons must also
  be completed to unlock creation of a new certificate.
- This is not a complete multilingual curriculum or a professional translation
  review. Remaining courses, the interface and full lesson text remain English.
  The separate intermediate paths now offer 56 English lessons across
  Python, backend, systems, web, DevOps and practical AI; these are starting
  guides, not full coverage. Each path has a guided project and practice quiz,
  with selected Python examples runnable in a browser worker. Intermediate
  progress, project checks and quiz scores can be backed up locally. Learners
  can resume the last opened lesson, review question-level feedback and save
  an optional project link locally; these links are not published or verified.
  Other
  inclusive media remain planned.

## Trust and performance — current increment

- Homepage counters are generated from the real curriculum (27 courses, 109
  lessons) so they cannot drift. The former "video lessons" section now describes
  the written step-by-step walkthroughs that actually exist; no videos are
  implied. The daily coding challenge rotates through a public question bank, one
  question per UTC day, instead of showing a single fixed question.
- SEO structured data is now inline JSON-LD (identical to schema.json): a
  knowledge graph with EducationalOrganization, Person (founder), WebSite, an
  ItemList of all 27 courses with descriptions and per-course URLs, and a
  FAQPage matching the visible five FAQs. `advanced/` and `learning-paths/`
  gained canonical/OpenGraph/Twitter metadata. `robots.txt` explicitly allows AI
  answer engines; `llms.txt` indexes all 27 courses, the license and the
  credential disclaimer. `tests/seo.cjs` (run in CI) enforces sitemap/canonical
  consistency, inline JSON-LD parity with schema.json, and robots/llms.txt
  truthfulness, so "students find the site" is an engineering property, not a
  hope.
- Every lesson in the ten beginner courses carries four long-form sections
  (execution model, memory semantics, design rationale, traps and patterns) plus
  five multi-part lab exercises (280 exercises). Every lesson in the 17 expansion
  courses got the same treatment (265 exercises). All deep-dive material totals
  ~47,700 words across sections and exercises. The classroom shows time
  estimates; each beginner course is designed to require at least five hours of
  focused practice including exercises, on top of the guided project; expansion
  courses (3–4 lessons) estimate ~200–280 minutes each. Completion remains
  self-reported and unverifiable.
- Every course now ships a distinct certificate identity (accent colour,
  monogram seal, Beginner/Expansion level tag and a one-line tagline), rendered
  by one data-driven template (`certificateTheme` in `course-details.js`) used by
  both the on-screen certificate view and the printable certificate. Backup
  format is unchanged and the ID format (`SU-` + 32 hex chars) is unchanged.
- Intermediate paths now issue their own local, self-reported certificates
  (all lessons + at least 70% on the path's practice knowledge check + the
  guided project checklist), each with a distinct identity (monogram seal,
  accent, tagline). The homepage shows a "Your certificates" gallery of every
  local certificate record created on the device — beginner, expansion and
  intermediate — with reprint (same stored ID, never a fresh one) and local
  removal. Records travel in backups under `sayanox-certificates-v1` and
  `sayanox-advanced-certificates-v1` with format validation. Removing a record
  does not revoke anything; certificates remain unverifiable keepsakes.
- The guided project is now a compulsory gate for the course certificate:
  the learner must check off every project step (self-attested, stored in this
  browser) in addition to all lessons and a 70% quiz pass. The certificate view
  lists three requirements and the guided-project badge shows a check when done;
  no submission or grading is implied — the gate is self-enforced, not
  verified.
- Every course now has an 8-question knowledge check (216 questions total) with
  explanations; a regression where newer courses rendered "undefined" question
  text is fixed and covered by tests.
- Service worker precache no longer includes the ~13 MB Pyodide/sql.js runtimes.
  They download on first use and are cached then for offline practice, so a first
  visit stays light on mobile data.

## Motivation and UI — local-first increment

- The dashboard now offers a weekly completion-event goal, Monday–Sunday activity,
  derived XP and levels, and achievements. Daily goals and estimated study time
  remain local. XP and achievements reflect current editable progress and can
  decrease on reset. Weekly events can include repeated completion after reset.
- The dashboard now adds a month-activity heatmap with previous/next-month
  navigation and a legend, counting the same self-reported completion events as
  the weekly view. Accessibility preferences are stored on the device and applied
  before first paint on every page: an explicit reduce-motion toggle (the
  `prefers-reduced-motion` media query is respected automatically and the toggle
  can force it either way) and a high-contrast toggle that strengthens palette
  variables and link underlines. High contrast is not a WCAG certification, and
  dark-theme components that use explicit colours keep their design. The
  certificate flow now ends in a dismissible celebration banner whose animation
  is suppressed under reduce-motion. The site is installable as a PWA on
  supporting browsers (maskable PNG icons, `beforeinstallprompt` install
  button, `appinstalled` dismissal). PNG icons were generated to match the
  brand mark.
- This is not a leaderboard, verified achievement system, account, or cloud sync.
  The practice editor has local font size and line-wrapping preferences.

## Cloudflare backend — local experiment only

- `prototype/cloudflare/` contains an isolated local Worker/D1 experiment for
  throwaway bearer-key accounts, revision-checked backup snapshots, and public
  test issuance records for beginner and intermediate awards with explicit
  consent and deletion. Completion is not checked. It rejects non-local
  URLs. SQLite and Miniflare/D1 tests run in CI; the live site does not use it.
- This is not production authentication, cloud sync, public verification, or
  independently verified learning. The prototype README lists security, privacy,
  operational and deployment gates before any real service can be launched.

## Later phases — planned, not yet implemented

1. **Curriculum and inclusive content:** author and review intermediate and
   advanced lessons, guided tutorials, videos/transcripts, audio, diagrams,
   language translations, prerequisites, downloadable materials, lesson quizzes
   and career-specific projects. Build translation workflows and do not imply
   content exists until it is reviewed and published.
2. **Practice:** research a lightweight editor and accessible preferences;
   playgrounds, formatting, daily challenges, hints, solutions and additional
   runtimes. C/Rust/Go currently link to external compiler resources. A browser
   cannot protect hidden tests or prevent determined cheating; trusted assessment
   would need isolated server-side execution with strict resource limits.
3. **Assessment and certificates:** optional final assessments, explainable
   scoring and accessibility accommodations. Today certificate creation requires
   every lesson complete, at least 70% on the local 8-question knowledge
   check, and a fully checked guided-project checklist; this is still
   self-reported practice, not a proctored or independently
   verified exam, and certificates remain local and not independently verified. A future issuance service may
   let a public page check that an ID was issued by this platform, but that alone
   is not identity verification, proctoring or accreditation. The requested guest
   model, per-course and all-path awards, LinkedIn and X sharing are not yet
   implemented; public records require durable storage and production safeguards.
   QR codes, badges,
   renewal and LinkedIn sharing depend on the future certificate model.
4. **Guest-first accounts and Cloudflare:** design Workers APIs, D1 migrations,
   optional sign-in, guest-data merge, cross-device progress, privacy controls,
   data export/deletion and R2 media only after deployment access and cost limits
   are confirmed. No account is required today. Design for OAuth/magic links or
   password management only after a threat model, accessible recovery and 2FA
   review. Never store passwords, tokens or service secrets in client code.
5. **Motivation and UI:** local-first streaks, goals, weekly activity, XP, levels and achievements
   exist; the month-activity heatmap, reduce-motion and high-contrast preferences,
   and PWA install UX have shipped. Remaining exploration: richer calendar
   analytics, broader a11y preferences (font scaling, focus styling), reduced
   motion parity across every animation, and public
   leaderboards — which require opt-in profiles, moderation and server support.
6. **Performance and security:** budget asset sizes, monitor real performance
   only with appropriate privacy choices, review caching/offline storage, CSP,
   XSS, abuse limits, CSRF, cookies and dependency scanning. No performance or
   compliance score is guaranteed. R2, Web Push and background synchronization
   each need a separate privacy, reliability and operational review.
7. **Content administration and community:** accessible authoring, drafts,
   review, version history, roles, discussions, reporting and moderation need
   authenticated server-side authorization, storage and operational staffing.
8. **Notifications and growth:** preferences, quiet hours, consent, unsubscribe,
   analytics, referrals, blogs and feedback are future work. Email and push
   require providers; analytics and experiments must be opt-in and disclosed.
9. **AI and Sayanox ecosystem:** AI tutoring, code review and recommendations
   require a selected provider, privacy review, safety controls and cost limits.
   Sayanox language courses, interpreter, tools and developer portal require
   actual source material and integration details; no such integration is
   represented as implemented.
10. **Optional commercial services:** donations, sponsorships, mentorship,
    licenses, proctoring and institutional APIs are future decisions only;
    core courses should remain free. Do not describe assessments as proctored,
    verified or accredited without the necessary real-world process.
11. **Mobile, DevOps and trust:** installable PWA support exists; future native
    wrappers, push, device testing, staging, monitoring, rollback, accessibility
    statements, legal review, content licensing, disclosure and retention
    policies require dedicated implementation and review. Existing privacy and
    terms pages describe the current local-only site, not future services.

## Release gates

Every phase should document its dependencies, costs, data flows, security and
accessibility tradeoffs, and include migration/rollback plans and tests. Keep
existing free guest learning functional. No third-party service or new personal
data collection should be activated without an explicit decision and updated
privacy information.
