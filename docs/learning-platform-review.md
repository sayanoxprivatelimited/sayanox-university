# Learning-platform review: useful next steps

This is a representative comparison of public product pages and documentation,
not an exhaustive review of every platform. Features and pricing may change. No
curriculum text, design assets or proprietary code were copied.

| Public source | Observed idea | Sayanox comparison and next step |
| --- | --- | --- |
| [freeCodeCamp](https://www.freecodecamp.org/) | Project-based coding, browser practice and certificates tied to tested projects. | The site has beginner challenges and selected intermediate Python examples. Intermediate projects are self-reported checklists, not automated project assessments; build more runnable projects and tests over time. |
| [The Odin Project FAQ](https://www.theodinproject.com/faq) | A structured path with projects, local tools, Git and portfolio work. | Paths have prerequisites and guided projects, but no hosted portfolio or project review. Learners can now save one optional project link locally per intermediate path. |
| [Codecademy ML path](https://www.codecademy.com/learn/paths/machine-learning-engineer) | A visible syllabus, assessment and portfolio project. Some features require Pro. | Seven intermediate paths contain 56 concise lessons, a guided checklist and a small optional quiz. Scope and depth remain much smaller; the quiz is not a verified exam. |
| [Coursera sample course](https://www.coursera.org/learn/introduction-to-project-management) | The sample course lists learning outcomes, modules and both practice and graded assignments. | Prerequisites, lesson content and optional practice exist, but instructor-created, graded assignments and structured feedback do not. Quiz feedback now distinguishes correct and incorrect answers. |
| [Moodle activity completion](https://docs.moodle.org/503/en/Using_Activity_completion) | Activity completion indicators and criteria give learners a view of progress. | Intermediate paths now show lesson and project-checklist counts and the latest practice score. These are editable local records and do not establish completion. |
| [edX product overview](https://www.edx.org/about-us/products) | Differentiates courses and verified-certificate programmes. | Real issuance verification, assessment and identity safeguards remain unavailable. Existing certificate format checks are not issuance verification. Do not claim equivalence. |

## Cisco and IBM: discovery and course structure

| Public source | Useful pattern | Sayanox adaptation and gap |
| --- | --- | --- |
| [Cisco Networking Academy catalog](https://www.netacad.com/catalogs/learn) | Distinguishes courses from career paths and shows subject, difficulty and duration. | The home page now separates beginner courses, intermediate paths and independent advanced practice. We do not have comparable coverage, duration estimates or certification alignment. |
| [IBM SkillsBuild for adult learners](https://skillsbuild.org/adult-learners) | Makes career-oriented skills, difficulty and hands-on activity visible. | The new route guide connects existing material to project briefs with prerequisites, acceptance checks and reflection. It is not instructor-reviewed or equivalent to IBM's labs or credentials. |
| [IBM guest experience](https://skillsbuild.org/adult-learners/try-it-before-you-register) | Explains the difference between guest samples and registered tracking/credentials. | Sayanox content is account-free and progress is local, but its existing certificates are self-reported, not publicly verified issuance. |

The redesign is original; it does not use Cisco or IBM branding or course assets.
A full advanced curriculum, assessed labs and production credential service remain future work.

## Latest curriculum and discovery update

- Present all seven paths in a responsive directory, with practice outcomes,
  prerequisites, setup and lesson counts visible before the syllabus.
- Append two English lessons per path: examples, walkthroughs, exercises and
  self-checks cover validation, reliability, ownership, accessibility and data
  evaluation. Existing lesson IDs and saved progress are preserved.
- These 56 short lessons do not replace full courses or verified assessments.
  No Cisco or IBM credentials, simulators or partnerships are implied.

## Previous increment

- Continue the last opened intermediate lesson, including after a refresh.
- Show project checklist counts and the latest practice quiz score per path.
- Show question-level correct/incorrect feedback and the correct option when
  needed, alongside the existing explanation; quiz answers remain public.
- Save an optional HTTP(S) project link locally for each intermediate path.
  Links and the resume location are included in local, unencrypted backups.
  Saving a link does not publish, inspect or verify the project.

The browser-local implementation does not provide accounts, synchronization,
teacher review, automatic project grading, accredited credentials or a public
portfolio. Server-backed issuance and sharing remain separate work requiring
operational access, abuse controls, consent and security review. More lessons,
accessible media, deeper assessments and usability testing remain important.

## Trust and assessment update

- Beginner course certificates now require every lesson complete, at least
  70% on an 8-question local knowledge check (216 questions across 27 courses),
  and a fully checked guided-project checklist. This raises the bar above a pure
  self-reported click, but the quiz answers are public and the checklist is
  self-attested, so it is still not a verified, proctored or accredited exam
  and does not establish identity or mastery.
- Homepage counters are derived from the real curriculum, the former video
  section now describes the written walkthroughs that exist, and the daily
  challenge rotates one public question per UTC day. These remove earlier
  overclaims; they do not add video content or a secure assessment service.
- Practice runtimes are cached on first use rather than precached, reducing the
  first-visit download. Offline practice still requires one online run first.
