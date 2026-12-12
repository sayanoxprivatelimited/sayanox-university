# Sayanox University

**Free, offline-capable programming & computer science learning platform** founded by **Sayan Mahata (Sayan The Researcher)** under **Sayanox Private Limited**.

Live Site: https://sayanox-university.sayanox-official-858.workers.dev/

---

## Key Features
- **27 Courses & 109+ Practical Lessons**: Python, JavaScript, Rust, C, Go, SQL, HTML & CSS, Git, AI Foundations, TypeScript, React, Node.js, Next.js, PostgreSQL, GraphQL, Docker & DevOps, Linux & Bash, Networking (Cisco-style), Data Structures & Algorithms, System Design, Cloud & Kubernetes, Cybersecurity Fundamentals, Malware & Threat Defense, Quantum Computing & Post-Quantum Cryptography, and Sayanox Language Basics.
- **Long-form beginner tracks (≈ 5–8 hours per course)**: every lesson in the ten beginner courses (Python, Rust, C, Web, JavaScript, Computer Science, Go, SQL, Git, AI Foundations) carries four deep sections (execution model, memory/semantics, design rationale, common traps) plus five substantial multi-part lab exercises — 280 exercises, with worked reasoning, not trivia. With reading, code-along, exercises and the guided project, each beginner course is designed to take at least five hours of focused practice (enforced in tests).
- **Deep-dive expansion content (≈ 3–4.5 hours of practice)**: every lesson in the 17 expansion courses (TypeScript … Quantum) carries the same treatment — four long-form sections matched to its lesson and five multi-part lab exercises — another 265 exercises, ~24,000 words of material, ~47,700 words in total across all deep-dive tracks. Completion stays self-reported. The classroom shows per-lesson and total time estimates everywhere.
- **Industry-Style Specializations**: 3 structured 4-module career tracks (Full-Stack Software Engineering, Cloud/DevOps/Cybersecurity, AI/Data/Systems Architecture).
- **Interactive Practice Studio**: Browser-based code playground (Python via Pyodide, SQL via sql.js, HTML/CSS/JS sandboxed preview).
- **216 Quiz Questions**: Every course has an 8-question knowledge check with explanations and retry support.
- **3D Certificates & LinkedIn Integration**: 3D-embossed completion certificates with metallic gold seal, **Sayan Mahata** signature, printable PDF export, and **Add to LinkedIn Profile** button. A certificate unlocks only after every lesson is complete, the course knowledge check is passed with at least 70%, and the guided project checklist is finished. Each of the 27 courses has its own certificate identity — a unique accent colour, monogram seal, Beginner/Expansion level tag and tagline — generated from a single data-driven template (`certificateTheme`), so no two course certificates look the same. Certificates remain self-reported keepsakes, not independently verified credentials. **Intermediate paths** now carry their own self-reported certificates (lessons + 70% practice knowledge check + guided project checklist), and the homepage **Your certificates** gallery lists everything you created on this device — beginner, expansion and intermediate — with print/save-as-PDF and local removal.
- **UX & Accessibility**: Dark/Light mode, Bengali/English (`EN / BN`) toggle, `/` quick search shortcut, Pomodoro study timer, rotating Daily Coding Challenge (a new question every UTC day), Onboarding tour, Mobile bottom navigation, and PWA offline support (installable with maskable PNG icons and an install prompt on supporting browsers). Practice runtimes (Pyodide, sql.js) download on first use and are cached for offline use afterwards, keeping the first visit light. The study dashboard adds a month-activity heatmap with week navigation, and device-local accessibility preferences — reduce motion and high contrast — that apply site-wide on every page. Reduced motion is also respected automatically via `prefers-reduced-motion`. High contrast strengthens the palette and links; it is not a WCAG certification.
- **Global & AI SEO**: inline JSON-LD knowledge graph (Organization, Person, WebSite, 27-course ItemList, FAQPage) identical to `schema.json`; `llms.txt` with a full course index and license; `robots.txt` explicitly welcoming AI answer engines (GPTBot, ClaudeBot, PerplexityBot, Google-Extended and more); `sitemap.xml`, `opensearch.xml`, `hreflang`, `rel="me"` identity links, Dublin Core meta tags, Google site verification and an FAQ section eligible for rich results. `advanced/` and `learning-paths/` now carry canonical/OG/Twitter metadata too. `tests/seo.cjs` keeps the structured data, sitemap, canonicals and `llms.txt` honest in CI.
- **Security**: Strict CSP, HSTS Preload, `X-Frame-Options: DENY`, `COOP`, `CORP`, `Permissions-Policy`, and `.well-known/security.txt`.

---

## Founder & Official Links
- **Founder**: Sayan Mahata (*Sayan The Researcher*)
- **Organization**: [Sayanox Private Limited](https://sayanox-enterprises-private-limited.vercel.app/)
- **Portfolio**: https://sayan9168.github.io/
- **GitHub**: https://github.com/sayan9168
- **Sayanox Language**: https://github.com/sayan9168/sayanox
- **LinkedIn**: https://www.linkedin.com/in/sayan-mahata-a8b321391
- **X (Twitter)**: https://x.com/notfound_sayan
- **ORCID**: https://orcid.org/0009-0002-3491-6570
- **Contact**: sayanox.official@gmail.com

---

## Running Tests
```bash
node tests/smoke.cjs
node tests/daily.cjs
node tests/curriculum.cjs
node tests/study.cjs
node tests/advanced.cjs
node tests/learning-paths.cjs
```

## Deployment (Cloudflare Pages / Vercel)
- **Framework preset**: `None`
- **Build command**: *(empty)*
- **Build output directory**: `.`
