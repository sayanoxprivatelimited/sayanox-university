// Self-guided project briefs: learners assess their own work; no remote submission.
const courseProjects = {
  python: {
    title:'Build a command-line study tracker', level:'BEGINNER PROJECT',
    brief:'Create a small program that records study sessions and summarizes the time spent on each topic.',
    outcomes:['Practice functions, lists and dictionaries','Validate input and handle errors','Test your program with normal and edge cases'],
    tasks:['Create a function to add a topic and a non-negative number of minutes.','Store several sessions and calculate total minutes for each topic.','Handle invalid numeric input without crashing.','Test an empty list, zero minutes and multiple sessions.','Write a short README explaining how to run your program.'],
    review:['Are functions small and clearly named?','Does the program reject invalid input?','Do the totals match your hand-calculated examples?'],
    stretch:'Save and reload sessions using JSON, then add a simple menu.'
  },
  rust: {
    title:'Build a safe unit converter', level:'BEGINNER PROJECT',
    brief:'Write a Rust program that converts temperatures between Celsius and Fahrenheit and handles invalid input.',
    outcomes:['Work with functions and numeric types','Practice Result and match','Use the Rust compiler to catch mistakes'],
    tasks:['Create a Cargo project and write conversion functions.','Read a temperature and conversion direction from input.','Handle invalid numbers using Result rather than panicking.','Test freezing and boiling points in both directions.','Document the commands needed to build and run the project.'],
    review:['Are errors handled clearly?','Do conversion functions return the expected values?','Does cargo test or your manual test plan cover edge cases?'],
    stretch:'Add unit tests with approximate floating-point comparisons.'
  },
  c: {
    title:'Build a number statistics tool', level:'BEGINNER PROJECT',
    brief:'Read a small collection of integers and report its minimum, maximum and average.',
    outcomes:['Use arrays, loops and functions','Validate input and array bounds','Compile with warnings enabled'],
    tasks:['Read up to a fixed maximum number of integers.','Write functions to calculate the minimum, maximum and average.','Handle an empty collection and invalid input safely.','Compile with gcc -Wall -Wextra and address warnings.','Test negative values, one value and the maximum allowed count.'],
    review:['Are array bounds checked?','Does the program avoid dividing by zero?','Do the calculations match hand-worked examples?'],
    stretch:'Extract the statistics functions into a separate source file and header.'
  },
  web: {
    title:'Build an accessible personal page', level:'BEGINNER PROJECT',
    brief:'Create a responsive personal introduction page using semantic HTML and CSS.',
    outcomes:['Use semantic structure and accessible content','Create responsive layouts','Check a design on different screen sizes'],
    tasks:['Add a meaningful page title, heading and introduction.','Use semantic sections and descriptive link text.','Style the page with a readable color palette and spacing.','Add a responsive layout for narrow screens.','Test keyboard navigation, contrast and mobile layout.'],
    review:['Is every heading meaningful and in a logical order?','Can the page be used with only a keyboard?','Does content fit without horizontal scrolling on a phone?'],
    stretch:'Add a project gallery and respect reduced-motion preferences.'
  },
  javascript: {
    title:'Build an interactive task list', level:'BEGINNER PROJECT',
    brief:'Create a small browser page where a learner can add and mark study tasks as complete.',
    outcomes:['Handle events and update the DOM','Work with arrays and functions','Consider accessibility and input validation'],
    tasks:['Create an HTML input, button and task list.','Add a task when the form is submitted.','Allow tasks to be marked complete.','Reject empty input and render user text safely with textContent.','Test keyboard interaction and repeated submissions.'],
    review:['Can the interface be used by keyboard?','Does empty input get rejected?','Is user input treated as text rather than HTML?'],
    stretch:'Save the tasks to localStorage and add a remove button.'
  },
  cs: {
    title:'Design and test a search algorithm', level:'BEGINNER PROJECT',
    brief:'Develop a clear procedure to find a target in a list, then reason about correctness and cost.',
    outcomes:['Translate a problem into an algorithm','Compare test cases and edge cases','Explain runtime in terms of input size'],
    tasks:['Define the input, expected output and behavior when the target is missing.','Write pseudocode for a linear search.','Implement it in a language of your choice.','Test an empty list, first and last positions, duplicates and a missing target.','Explain why the worst-case runtime is O(n).'],
    review:['Do the examples cover edge cases?','Does the result match the stated behavior?','Is the complexity explanation justified?'],
    stretch:'Implement binary search on sorted input and compare the trade-offs.'
  },
  go: {
    title:'Build a word counter', level:'BEGINNER PROJECT',
    brief:'Write a Go program that counts words in a line of text and reports the result.',
    outcomes:['Use Go functions, slices and maps','Process input safely','Practice basic Go testing'],
    tasks:['Create a Go module and read a line of text.','Split the text into words and count the total.','Use a map to count occurrences of each word.','Handle an empty line and normalize case consistently.','Test your program with repeated words and punctuation.'],
    review:['Is the input handling explicit?','Are repeated words counted correctly?','Does the program handle empty input?'],
    stretch:'Add table-driven tests and sort the output for predictable results.'
  },
  sql: {
    title:'Design a course library database', level:'BEGINNER PROJECT',
    brief:'Create a small relational schema for learners and courses, then write useful queries.',
    outcomes:['Define tables and keys','Insert and query records','Consider relationships and data integrity'],
    tasks:['Create courses and learners tables with primary keys.','Insert at least three courses and two learners.','Create an enrollments table connecting learners and courses.','Write a query that lists enrollments with course titles.','Test an empty result and avoid unintended updates without WHERE.'],
    review:['Do keys uniquely identify rows?','Do the joins return the expected learners and courses?','Are update and delete statements appropriately filtered?'],
    stretch:'Enable foreign keys in SQLite and add a query counting enrollments per course.'
  },
  git: {
    title:'Create a versioned learning journal', level:'BEGINNER PROJECT',
    brief:'Use Git to track a learning journal and practice a small, reviewable change.',
    outcomes:['Initialize and inspect a repository','Make meaningful commits','Use a branch to organize changes'],
    tasks:['Initialize a repository with a README and journal file.','Make an initial commit with a descriptive message.','Create a branch and add a new journal entry.','Review the change with git diff and commit it.','Merge the branch and inspect the resulting history.'],
    review:['Does each commit describe a coherent change?','Is the final working tree clean?','Does the history show the intended work?'],
    stretch:'Push to a repository you control and open a pull request for another change.'
  },
  ai: {
    title:'Plan a responsible AI experiment', level:'BEGINNER PROJECT',
    brief:'Design, but do not deploy, an experiment to classify short messages while considering data quality and risk.',
    outcomes:['Frame an ML task and select a baseline','Plan an evaluation on held-out data','Identify privacy and fairness concerns'],
    tasks:['Define the prediction task, inputs, labels and intended users.','Describe a simple baseline and how training examples would be collected.','Design separate training and evaluation sets without data leakage.','Choose an evaluation measure and include a plan to inspect errors.','Document privacy, bias and human-review safeguards.'],
    review:['Is the goal specific and measurable?','Is the evaluation separate from training?','Are potential harms and limitations acknowledged?'],
    stretch:'Compare false positives and false negatives across relevant groups using appropriately collected, consented data.'
  }
};
const EXPANSION_LEVEL = 'EXPANSION PROJECT';
courseProjects.typescript = { title:'Typed API Client', level:EXPANSION_LEVEL, brief:'Build a small type-safe data fetcher with explicit contracts.', outcomes:['Use interfaces to model API data','Type async functions end to end'], tasks:['Define types: create a User interface with id, name and fields.','Fetch data: write an async function returning Promise<User[]> with explicit error handling.','Handle errors: validate response status and surface typed errors.','Test output: run it in the TypeScript Playground and log a typed summary.'], review:['Does the compiler reject wrong-shaped data?','Are failures typed and handled, not swallowed?','Can a reader see the API contract from the types alone?'], stretch:'Add a generic wrapper.' };
courseProjects.devops = { title:'Containerized App', level:EXPANSION_LEVEL, brief:'Package a static or Node app with Docker and prove it runs anywhere.', outcomes:['Write a minimal Dockerfile','Automate a CI check'], tasks:['Base image: choose node:22-alpine or nginx:alpine deliberately.','Copy files: copy the app into /app without node_modules.','Expose port: document the listening port in the Dockerfile and README.','CI check: add a GitHub Actions step that builds the image on every push.'], review:['Is the final image small and non-root?','Does the build fail loudly when tests fail?','Could a teammate reproduce the run from the README?'], stretch:'Add a multi-stage build.' };
courseProjects.security = { title:'Security Audit', level:EXPANSION_LEVEL, brief:'Harden a web app against the most common attacks and prove each fix.', outcomes:['Configure CSP headers','Prevent XSS with textContent'], tasks:['Add CSP: set default-src self and frame-ancestors none, then test it.','HSTS: enable Strict-Transport-Security with a sane max-age.','Safe DOM: replace every innerHTML with textContent or createElement.','Review forms: check form-action, referrer and CSRF exposure.'], review:['Does every fix have a before/after proof?','Is risk prioritized over checkbox coverage?','Would the audit hold up under a curious attacker’s scan?'], stretch:'Add security.txt.' };
courseProjects.react = { title:'Interactive Counter & Filter', level:EXPANSION_LEVEL, brief:'Build a small React UI that filters a list with state and clean composition.', outcomes:['Manage state with useState','Render and filter lists efficiently'], tasks:['Create component: build a FilterableList component from scratch.','Add state: track the search query with useState.','Filter items: filter the list derived from state, not duplicated copies.','Render: display matching items with stable keys and empty state.'], review:['Is there exactly one source of truth for the list?','Does empty input behave sensibly?','Is the UI keyboard and screen-reader friendly?'], stretch:'Add dark mode toggle.' };
courseProjects.nodejs = { title:'JSON Health & Courses API', level:EXPANSION_LEVEL, brief:'Build a lightweight Node.js HTTP API and test its real behavior.', outcomes:['Serve JSON with node:http','Handle 404 and malformed requests'], tasks:['Create server: use node:http createServer and route by method and path.','Add /health: return { status: "ok" } with the right content type.','Add /courses: return a JSON array of courses.','404 handler: return 404 JSON for everything else, with no stack traces.'], review:['Do the routes behave under invalid methods and paths?','Is every response JSON with correct headers?','Could the server start cleanly on a fresh machine?'], stretch:'Add request logging.' };
courseProjects.linux = { title:'Automated Backup Script', level:EXPANSION_LEVEL, brief:'Write a Bash script that archives a directory safely and reports honestly.', outcomes:['Use variables and conditionals in Bash','Check exit codes and fail loudly'], tasks:['Shebang: start with #!/usr/bin/env bash and set -euo pipefail.','Target dir: set a backup directory variable with a default and validation.','Archive: use tar -czf with a timestamped filename.','Verify: print the archive path, size and exit code; exit non-zero on failure.'], review:['Does the script fail safely on bad input?','Are empty or missing directories handled?','Would you trust it in cron at 3 a.m.?'], stretch:'Add date timestamp.' };
courseProjects.dsa = { title:'LRU Cache Implementation', level:EXPANSION_LEVEL, brief:'Build an O(1) least-recently-used cache and reason about its invariants.', outcomes:['Implement with Map ordering','Track and prove eviction order'], tasks:['Capacity: set a max cache size with validation for invalid input.','Get: return the value and refresh its recency atomically.','Put: insert or update; evict the oldest key when full.','Test: verify hit, miss, eviction and capacity-edge behavior.'], review:['Is every operation genuinely O(1)?','Do tests cover overwrite and eviction order?','Are invariants stated and enforced?'], stretch:'Add TTL expiration.' };
courseProjects.sysdesign = { title:'URL Shortener Architecture', level:EXPANSION_LEVEL, brief:'Design a scalable URL shortener on paper, sized with real numbers.', outcomes:['Estimate traffic and storage','Design schema and caching'], tasks:['API: define POST /shorten and GET /:code contracts with status codes.','Storage: choose SQL or NoSQL plus a Redis cache, with reasons.','Hashing: use Base62 encoding and handle collisions explicitly.','Scaling: add rate limiting, CDN and the read/write ratio math.'], review:['Are capacity numbers computed, not guessed?','Is the hot path identified and cached?','Are failure modes named with mitigations?'], stretch:'Add analytics.' };
courseProjects.cloud = { title:'Kubernetes App Deployment', level:EXPANSION_LEVEL, brief:'Write a Deployment and Service for a real app and validate the YAML.', outcomes:['Define replicas and probes','Expose a service cleanly'], tasks:['Deployment: set 3 replicas with requests and limits.','Probes: add /health readinessProbe and livenessProbe with sane timings.','Service: expose port 80 to targetPort 8080 with a stable ClusterIP.','HPA: configure CPU autoscaling with min and max bounds.'], review:['Would this survive a node drain?','Are probes load-bearing, not decoration?','Is the YAML valid and linted?'], stretch:'Add NetworkPolicy.' };
courseProjects.sayanox = { title:'Sayanox CLI Greeter', level:EXPANSION_LEVEL, brief:'Write and run a small Sayanox program against the open-source interpreter.', outcomes:['Parse and run Sayanox syntax','Use functions and variables'], tasks:['Clone repo: explore github.com/sayan9168/sayanox and read the README.','Variables: define a greeting and build it with string handling.','Function: create greet(name) returning the message.','Run: execute it and capture the output; fix syntax errors iteratively.'], review:['Does it run cleanly from a fresh clone?','Is the output exactly what was specified?','Could you explain each line to a beginner?'], stretch:'Add loops.' };
courseProjects.nextjs = { title:'SEO Blog Page', level:EXPANSION_LEVEL, brief:'Build a Next.js App Router page with correct metadata and a healthy build.', outcomes:['Use Server Components','Ship correct metadata'], tasks:['Page: create app/page.tsx as a Server Component fetching nothing external.','Metadata: export a metadata object with title, description and canonical.','API: add /api/health returning JSON status.','Build: run next build and fix every error and warning.'], review:['Does the built page omit client JS it doesn’t need?','Is metadata complete and honest?','Does /api/health respond 200 with JSON?'], stretch:'Add dynamic routes.' };
courseProjects.postgres = { title:'University Schema', level:EXPANSION_LEVEL, brief:'Design a PostgreSQL schema with keys, indexes and one real query.', outcomes:['Use foreign keys and constraints','Index for the hot query'], tasks:['Users table: id and email with citext-style uniqueness and timestamps.','Courses table: id and title with a required flag and indexes.','Index: index the hot lookup column with an explanatory name.','Join: query enrollments joined to users and courses with real rows.'], review:['Do constraints match the business rules?','Does EXPLAIN show the index being used?','Are destructive operations transactional?'], stretch:'Add transactions.' };
courseProjects.llm = { title:'RAG Assistant Plan', level:EXPANSION_LEVEL, brief:'Design a retrieval-augmented assistant and evaluate it honestly.', outcomes:['Ground answers in retrieved context','Evaluate with an explicit rubric'], tasks:['Chunking: split docs into overlapping, structure-aware chunks.','Embeddings: store vectors with stable ids and metadata.','Prompt: add context and citations; require “I don’t know” when absent.','Eval: test accuracy on a small hand-labeled set and record results.'], review:['Are answers cited and checkable?','Is hallucination measured, not assumed?','Would you ship this with real users’ data?'], stretch:'Add citations.' };
courseProjects.networking = { title:'Subnet & DNS Audit', level:EXPANSION_LEVEL, brief:'Analyze a web request from DNS to TLS and fix one real finding.', outcomes:['Trace DNS and TLS handshakes','Calculate subnets by hand'], tasks:['DNS: run dig +trace on a domain and list the records involved.','TLS: inspect the certificate chain, expiry and SANs with openssl.','Subnet: calculate a /24 plan for three environments.','Firewall: allow 443, deny the rest, and document the rule rationale.'], review:['Does every claim have command output backing it?','Are findings ranked by risk?','Would a junior apply the fix without you?'], stretch:'Check HTTP/3.' };
courseProjects.graphql = { title:'Course GraphQL API', level:EXPANSION_LEVEL, brief:'Design a GraphQL schema and resolver plan for the catalog.', outcomes:['Write SDL with mutations','Plan DataLoader batching'], tasks:['Type: define Course with id, title, slug and lessons count.','Query: add courses() with limit, offset and a filter argument.','Mutation: add enroll() returning the updated enrollment.','Batch: plan a DataLoader for lessons-by-course to kill N+1.'], review:['Is every field justified by a client need?','Are errors typed and non-leaky?','Is the N+1 story resolved, not deferred?'], stretch:'Add pagination.' };
courseProjects.malware = { title:'Personal Device Hardening Plan', level:EXPANSION_LEVEL, brief:'Create a practical defense checklist for your computer and phone, applied in one sitting.', outcomes:['Enable 2FA everywhere it matters','Verify hashes before running anything'], tasks:['Updates: enable automatic OS and browser updates today.','2FA: turn on two-factor authentication on email and GitHub.','Backups: set up an offline or encrypted backup and test a restore.','Hash check: verify sha256sum on a safe file end to end.'], review:['Is every item done, not merely listed?','Is there a tested restore, not a hopeful copy?','What is the riskiest remaining gap on the device?'], stretch:'Set up a password manager.' };
courseProjects.quantum = { title:'Post-Quantum Readiness Audit', level:EXPANSION_LEVEL, brief:'Audit an application for quantum-safe cryptography and leave a migration plan.', outcomes:['Identify RSA and ECC usage','Plan an ML-KEM migration'], tasks:['Inventory: list where RSA or ECDSA is used — certs, libs, HSMs.','Hybrid TLS: research X25519 + ML-KEM-768 deployment status.','Signatures: review NIST ML-DSA for code signing and tokens.','Roadmap: write a phased migration plan with owners and dates.'], review:['Is the inventory complete and dated?','Are quick wins separated from root re-architecture?','Is crypto agility designed in, not bolted on?'], stretch:'Simulate a Bell state.' };
