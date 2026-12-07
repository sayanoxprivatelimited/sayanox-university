// Short formative checks. A 70% pass is required to create a self-reported certificate, but these are not proctored or verified exams.
const quizzes = {
  python: [
    {q:'What does print() do?', options:['Displays a value','Creates a file','Imports a module'], answer:0, explanation:'print() writes a representation of a value to standard output.'},
    {q:'Which value is an integer?', options:['"42"','42','4.2'], answer:1, explanation:'42 is an integer; "42" is text and 4.2 is a floating-point number.'},
    {q:'What does a function return statement do?', options:['Starts a loop','Sends a result back to the caller','Creates a variable globally'], answer:1, explanation:'return ends the function call and sends a value to the caller.'}
  ],
  rust: [
    {q:'How do you allow a Rust variable to be reassigned?', options:['Use mut','Use const','Use static only'], answer:0, explanation:'let mut makes a binding mutable.'},
    {q:'What does borrowing normally let you do?', options:['Use a value through a reference','Create a second owner automatically','Disable the compiler'], answer:0, explanation:'A reference borrows access without taking ownership.'},
    {q:'Which type represents a recoverable operation that may fail?', options:['Result','bool','char'], answer:0, explanation:'Result contains either Ok(value) or Err(error).'}
  ],
  c: [
    {q:'Where does a typical C program begin execution?', options:['printf','main','include'], answer:1, explanation:'A hosted C program begins at main.'},
    {q:'Which C type usually stores a whole number?', options:['int','float','void'], answer:0, explanation:'int is an integer type.'},
    {q:'What does &value provide?', options:['The address of value','Twice the value','The type name'], answer:0, explanation:'The address-of operator obtains the address of an object.'}
  ],
  web: [
    {q:'What is HTML primarily used for?', options:['Page structure and meaning','Database queries','Compiling C'], answer:0, explanation:'HTML provides the structure and semantics of a web page.'},
    {q:'What is CSS primarily used for?', options:['Page presentation','Managing Git commits','Training a model'], answer:0, explanation:'CSS controls visual presentation such as color and layout.'},
    {q:'What can a media query help with?', options:['Adapting a layout to screen size','Deleting a database','Sending an email'], answer:0, explanation:'Media queries apply styles based on conditions such as viewport width.'}
  ],
  javascript: [
    {q:'What does const prevent?', options:['Reassigning the binding','Any object mutation','Running a function'], answer:0, explanation:'const prevents reassignment of the binding, but an object it references may still be mutable.'},
    {q:'What does addEventListener do?', options:['Registers a handler for an event','Creates a database','Styles an element'], answer:0, explanation:'It registers a function to respond to a specified event.'},
    {q:'Where does console.log normally write?', options:['Developer console','HTML title','CSS stylesheet'], answer:0, explanation:'console.log writes to the console or another environment-specific output.'}
  ],
  cs: [
    {q:'What is an algorithm?', options:['A sequence of steps to solve a problem','A specific computer brand','A file format'], answer:0, explanation:'An algorithm describes a sequence of operations for a task.'},
    {q:'Which structure stores values in an ordered sequence?', options:['A list','A boolean','A single integer'], answer:0, explanation:'Lists and arrays store ordered sequences of values.'},
    {q:'What does O(n) commonly describe?', options:['Work growing linearly with input size','Work always taking exactly one second','A syntax error'], answer:0, explanation:'O(n) describes an upper-bound growth rate proportional to input size.'}
  ],
  go: [
    {q:'What command runs a Go source file?', options:['go run','go push','go fetch html'], answer:0, explanation:'go run compiles and runs the specified Go program.'},
    {q:'What keyword does Go use for loops?', options:['for','repeat','loop'], answer:0, explanation:'Go uses for for its looping constructs.'},
    {q:'What is a slice?', options:['A flexible view over a sequence','A package manager','A network address'], answer:0, explanation:'A slice describes a contiguous section of an underlying array.'}
  ],
  sql: [
    {q:'Which statement retrieves data?', options:['SELECT','DELETE','DROP'], answer:0, explanation:'SELECT queries rows and columns.'},
    {q:'What does WHERE do?', options:['Filters rows','Creates a table','Changes column types'], answer:0, explanation:'WHERE limits rows according to a condition.'},
    {q:'What happens if UPDATE has no WHERE clause?', options:['All rows may be updated','Only one row changes','Nothing happens'], answer:0, explanation:'Without a filter, an UPDATE applies to all rows in the table.'}
  ],
  git: [
    {q:'What does git status show?', options:['The working tree and staging state','The weather','A running web server'], answer:0, explanation:'git status reports staged, modified and untracked files.'},
    {q:'What does git add do?', options:['Stages changes for a commit','Deletes the repository','Publishes a website'], answer:0, explanation:'git add adds changes to the staging area.'},
    {q:'Why use a branch?', options:['To develop work on a separate line','To encrypt every file','To remove commit history'], answer:0, explanation:'A branch lets you work separately before integrating changes.'}
  ],
  ai: [
    {q:'What does supervised learning use?', options:['Labeled examples','Only unlabeled data','No data at all'], answer:0, explanation:'Supervised learning learns from inputs paired with target labels.'},
    {q:'Why keep evaluation data separate?', options:['To estimate performance on unseen examples','To guarantee perfect predictions','To make training data larger'], answer:0, explanation:'Held-out data helps evaluate generalization beyond training examples.'},
    {q:'How should important AI-generated claims be treated?', options:['Verify them against reliable sources','Assume they are always true','Share private data to check them'], answer:0, explanation:'AI outputs can be wrong; verify important claims and protect private data.'}
  ]
};
// Additional questions keep the checks introductory and formative.
const additionalQuestions = {
  python: [
    {q:'What does range(1, 4) produce?', options:['1, 2, 3','1, 2, 3, 4','0, 1, 2, 3'], answer:0, explanation:'The stop value is excluded.'},
    {q:'Which operator compares equality?', options:['==','=','+='], answer:0, explanation:'== compares values; = assigns.'},
    {q:'What does len([3, 5]) return?', options:['2','8','1'], answer:0, explanation:'len counts the elements.'},
    {q:'What exception can int("hello") raise?', options:['ValueError','IndentationError','None'], answer:0, explanation:'Text that cannot be parsed as an integer raises ValueError.'},
    {q:'Why is indentation important in Python?', options:['It defines code blocks','It changes variable names','It compiles the program'], answer:0, explanation:'Indentation groups statements into blocks.'}
  ],
  rust: [
    {q:'What command creates a Cargo project?', options:['cargo new','cargo push','rust init network'], answer:0, explanation:'cargo new creates a new package.'},
    {q:'Which keyword declares a function?', options:['fn','def','function'], answer:0, explanation:'Rust functions use fn.'},
    {q:'Which symbol creates a shared reference?', options:['&','*','%'], answer:0, explanation:'& borrows a shared reference.'},
    {q:'What does match do?', options:['Selects a branch by pattern','Installs a package','Modifies all variables'], answer:0, explanation:'match compares a value to patterns.'},
    {q:'What is the purpose of ownership?', options:['Manage values and memory safely','Disable type checking','Always copy all data'], answer:0, explanation:'Ownership rules support memory safety without a garbage collector.'}
  ],
  c: [
    {q:'Which header declares printf?', options:['stdio.h','stdlib.py','math.css'], answer:0, explanation:'printf is declared in stdio.h.'},
    {q:'What ends a typical C statement?', options:[';','@',':'], answer:0, explanation:'Most statements end with a semicolon.'},
    {q:'What does a pointer store?', options:['An address','An entire source file','Only a character'], answer:0, explanation:'A pointer holds an address to an object or function.'},
    {q:'What does %d format in printf?', options:['An int','A string','A floating-point value'], answer:0, explanation:'%d formats an int in decimal.'},
    {q:'Why enable compiler warnings?', options:['To catch potential problems','To replace all testing','To remove all runtime errors'], answer:0, explanation:'Warnings highlight many potential defects but cannot replace testing.'}
  ],
  web: [
    {q:'Which element is a main page heading?', options:['h1','span','style'], answer:0, explanation:'h1 identifies a top-level heading.'},
    {q:'Which attribute supplies alternative text for an image?', options:['alt','href','lang'], answer:0, explanation:'alt provides a text alternative.'},
    {q:'Which CSS property changes text color?', options:['color','display','margin'], answer:0, explanation:'color controls foreground text color.'},
    {q:'What does display: flex enable?', options:['Flexbox layout','A database connection','Code compilation'], answer:0, explanation:'Flexbox arranges children in flexible rows or columns.'},
    {q:'Why use semantic elements?', options:['To communicate structure and meaning','To guarantee faster internet','To avoid all CSS'], answer:0, explanation:'Semantic HTML helps browsers and assistive technologies interpret content.'}
  ],
  javascript: [
    {q:'Which keyword declares a function?', options:['function','define','fn'], answer:0, explanation:'The function keyword declares a function.'},
    {q:'What does document.querySelector return?', options:['The first matching element or null','Every match as an array','Only text'], answer:0, explanation:'It returns the first matching element, or null.'},
    {q:'Which operator checks strict equality?', options:['===','=', '=>'], answer:0, explanation:'=== compares without type coercion.'},
    {q:'What is a safe way to insert user text into an element?', options:['textContent','innerHTML','eval'], answer:0, explanation:'textContent treats the value as text rather than HTML.'},
    {q:'What is an event handler?', options:['A function called in response to an event','A CSS selector','A database row'], answer:0, explanation:'Handlers respond to events such as clicks.'}
  ],
  cs: [
    {q:'What should a clear problem definition include?', options:['Inputs and expected outputs','Only a programming language','Only a variable name'], answer:0, explanation:'Inputs and outputs make the task testable.'},
    {q:'What is an edge case?', options:['A boundary or unusual input','A guaranteed average input','A hardware brand'], answer:0, explanation:'Edge cases help expose assumptions at boundaries.'},
    {q:'What is a dictionary typically used for?', options:['Looking up values by key','Storing one number only','Rendering a webpage'], answer:0, explanation:'A dictionary maps keys to values.'},
    {q:'What does an empty-list test check?', options:['Behavior with no items','Only performance on large inputs','Network availability'], answer:0, explanation:'Empty inputs reveal boundary-condition bugs.'},
    {q:'What is linear search worst-case complexity?', options:['O(n)','O(1)','O(log n)'], answer:0, explanation:'A linear search may inspect all n items.'}
  ],
  go: [
    {q:'Which package provides Println?', options:['fmt','html','git'], answer:0, explanation:'fmt provides formatted I/O.'},
    {q:'What does := do inside a function?', options:['Declares and initializes variables','Imports a package','Ends a loop'], answer:0, explanation:'Short variable declarations use :=.'},
    {q:'Which keyword returns a function result?', options:['return','break','defer'], answer:0, explanation:'return supplies values to the caller.'},
    {q:'What does range do in a for loop?', options:['Iterates over a collection','Downloads a package','Creates a class'], answer:0, explanation:'range iterates over elements or keys.'},
    {q:'What is a map used for?', options:['Key-value lookup','Displaying an image only','Compiling Rust'], answer:0, explanation:'A map stores values indexed by keys.'}
  ],
  sql: [
    {q:'What does ORDER BY do?', options:['Sorts query results','Deletes rows','Creates a table'], answer:0, explanation:'ORDER BY sorts selected results.'},
    {q:'What is a primary key?', options:['A unique row identifier','A CSS selector','A table color'], answer:0, explanation:'A primary key uniquely identifies a row.'},
    {q:'Which statement adds a row?', options:['INSERT','SELECT','DROP'], answer:0, explanation:'INSERT adds data to a table.'},
    {q:'What does NOT NULL enforce?', options:['A value must be present','A column must be numeric','Rows cannot be selected'], answer:0, explanation:'NOT NULL disallows null values in the column.'},
    {q:'Why check a DELETE WHERE clause?', options:['To avoid deleting unintended rows','To sort results','To create an index'], answer:0, explanation:'Without a filter, DELETE can remove all rows.'}
  ],
  git: [
    {q:'What is a commit?', options:['A recorded snapshot','A running web server','A browser tab'], answer:0, explanation:'A commit records a snapshot and metadata.'},
    {q:'What does git diff show?', options:['Differences between versions or changes','A user password','Only remote branches'], answer:0, explanation:'git diff displays changes between states.'},
    {q:'What does git log show?', options:['Commit history','Current CPU usage','CSS rules'], answer:0, explanation:'git log displays commit history.'},
    {q:'Why use a pull request?', options:['To review changes before merging','To replace all tests','To hide changes'], answer:0, explanation:'Pull requests support review and collaboration.'},
    {q:'Which command starts a new local repository?', options:['git init','git merge','git status'], answer:0, explanation:'git init initializes a repository.'}
  ],
  ai: [
    {q:'What is a model prediction?', options:['An estimate that can be wrong','A guaranteed fact','A privacy policy'], answer:0, explanation:'Predictions are uncertain and require evaluation.'},
    {q:'What is data leakage?', options:['Information from evaluation influencing training','Only a network outage','Encrypting a backup'], answer:0, explanation:'Leakage can make evaluation overly optimistic.'},
    {q:'Why review model errors?', options:['To understand failure modes','To guarantee perfect fairness','To skip evaluation'], answer:0, explanation:'Error analysis helps identify weaknesses.'},
    {q:'What is a baseline?', options:['A simple reference for comparison','An encryption key','A database table'], answer:0, explanation:'A baseline helps assess whether a model adds value.'},
    {q:'What should happen to private data?', options:['Protect it and limit access','Publish it by default','Put it in every prompt'], answer:0, explanation:'Limit exposure and handle sensitive information responsibly.'}
  ]
};
for (const [id, extra] of Object.entries(additionalQuestions)) quizzes[id].push(...extra);
// Every course now has eight questions. The question text uses the `q` key that
// the classroom renders; answers are public practice aids, not a secure exam.
quizzes.typescript = [
  {q:'What does TypeScript add to JavaScript?', options:['Static type checking','A new browser engine','Database hosting'], answer:0, explanation:'TypeScript adds static types that are checked at compile time.'},
  {q:'What happens to TypeScript types when the code runs in a browser?', options:['They are erased during compilation','They encrypt the code','They speed up the network'], answer:0, explanation:'Types are a compile-time tool; the emitted JavaScript has no types.'},
  {q:'Which command compiles TypeScript to JavaScript?', options:['tsc','npm run css','git compile'], answer:0, explanation:'The TypeScript compiler is invoked with tsc.'},
  {q:'What does the any type do?', options:['Opts a value out of type checking','Makes a value private','Imports a module'], answer:0, explanation:'any disables type checking for that value, so use it sparingly.'},
  {q:'Which keyword defines a reusable object shape?', options:['interface','stylesheet','selector'], answer:0, explanation:'An interface describes the shape an object should have.'},
  {q:'What does string | number describe?', options:['A union type accepting either','A syntax error','A database join'], answer:0, explanation:'Union types allow a value to be one of several types.'},
  {q:'Why add types to a large codebase?', options:['To catch mismatches before running','To remove all testing','To make files smaller'], answer:0, explanation:'Types surface many mistakes at compile time and document intent.'},
  {q:'What is the usual file extension for TypeScript?', options:['.ts','.css','.sql'], answer:0, explanation:'TypeScript source files typically use the .ts extension.'}
];
quizzes.devops = [
  {q:'What does a Dockerfile define?', options:['Steps to build a container image','A CSS stylesheet','A SQL database'], answer:0, explanation:'A Dockerfile contains instructions to build a Docker image.'},
  {q:'What does CI stand for?', options:['Continuous Integration','Cascading Interface','Compiled Internet'], answer:0, explanation:'CI automatically builds and tests changes as they are integrated.'},
  {q:'What is a container image?', options:['A packaged filesystem and config for an app','A screenshot of a server','A git branch'], answer:0, explanation:'Images bundle an application with its dependencies and configuration.'},
  {q:'What does docker build do?', options:['Builds an image from a Dockerfile','Deletes all containers','Starts a database'], answer:0, explanation:'docker build reads a Dockerfile and produces an image.'},
  {q:'Why run automated tests in a pipeline?', options:['To catch regressions before deployment','To slow down releases','To replace code review'], answer:0, explanation:'Pipelines give fast feedback so broken changes are caught early.'},
  {q:'What does a rollback do?', options:['Returns to a previous working release','Formats the server','Merges every branch'], answer:0, explanation:'Rolling back restores a known-good version when a release fails.'},
  {q:'What is infrastructure as code?', options:['Managing infrastructure with versioned files','Writing CSS for servers','A cloud billing model'], answer:0, explanation:'Declarative files make environments reproducible and reviewable.'},
  {q:'Why keep configuration separate from code?', options:['To change settings per environment without rebuilding','To hide the source code','To avoid using git'], answer:0, explanation:'The same build can run in dev, staging and production with different config.'}
];
quizzes.security = [
  {q:'Which header helps prevent clickjacking?', options:['X-Frame-Options: DENY','Content-Type: text/html','Accept-Language: en'], answer:0, explanation:'X-Frame-Options: DENY prevents your site from being embedded in iframes.'},
  {q:'What does HTTPS protect?', options:['Data in transit between browser and server','Files already on disk','The server from all bugs'], answer:0, explanation:'TLS encrypts traffic so intermediaries cannot read or alter it.'},
  {q:'How should user passwords be stored?', options:['As salted, slow hashes','As plain text','In a public cookie'], answer:0, explanation:'Algorithms like bcrypt or Argon2 with unique salts resist cracking.'},
  {q:'What does least privilege mean?', options:['Grant only the access that is needed','Give everyone admin rights','Disable all permissions'], answer:0, explanation:'Limiting access reduces the damage from mistakes or compromise.'},
  {q:'What is phishing?', options:['Tricking people into revealing credentials','A network cable type','A firewall rule'], answer:0, explanation:'Phishing uses deceptive messages to steal secrets or install malware.'},
  {q:'Why validate input on the server?', options:['Client-side checks can be bypassed','Browsers cannot render forms','It makes pages load slower'], answer:0, explanation:'Attackers can skip the browser entirely, so the server must enforce rules.'},
  {q:'What does a Content Security Policy help prevent?', options:['Cross-site scripting (XSS)','Slow databases','DNS resolution'], answer:0, explanation:'CSP restricts which scripts and resources a page may load.'},
  {q:'What should you do after finding a vulnerability in a site?', options:['Report it through a security contact','Publish exploit details immediately','Ignore it'], answer:0, explanation:'Responsible disclosure gives maintainers time to fix the issue.'}
];
quizzes.react = [
  {q:'Which hook manages local component state in React?', options:['useState','useFetch','useClass'], answer:0, explanation:'useState returns a state value and a setter function.'},
  {q:'What is JSX?', options:['A syntax for describing UI inside JavaScript','A database query language','A CSS framework'], answer:0, explanation:'JSX compiles to function calls that create React elements.'},
  {q:'What triggers a React re-render?', options:['A state or prop change','A page refresh only','A new CSS file'], answer:0, explanation:'React re-renders components when their state or props change.'},
  {q:'What does the key prop help with in lists?', options:['Identifying items across renders','Styling list items','Sorting the array'], answer:0, explanation:'Stable keys let React match list items correctly between updates.'},
  {q:'Where should side effects like data fetching go?', options:['useEffect','The render return value','A CSS class'], answer:0, explanation:'useEffect runs side effects after render, keeping rendering pure.'},
  {q:'What are props?', options:['Inputs passed from a parent component','Global variables','Browser cookies'], answer:0, explanation:'Props let parents configure child components.'},
  {q:'Why lift state up?', options:['To share state through a common parent','To make components slower','To delete child components'], answer:0, explanation:'Moving state to a shared parent keeps siblings in sync.'},
  {q:'What does a React component return?', options:['A description of the UI to render','A SQL row','A server process'], answer:0, explanation:'Components return elements that describe what should appear.'}
];
quizzes.nodejs = [
  {q:'Which built-in Node.js module creates HTTP servers?', options:['node:http','node:dom','node:css'], answer:0, explanation:'node:http provides HTTP server and client functionality.'},
  {q:'What is npm?', options:['A package manager and registry','A browser engine','A SQL dialect'], answer:0, explanation:'npm installs and manages JavaScript packages.'},
  {q:'What does import or require do?', options:['Loads a module','Compiles CSS','Starts a database'], answer:0, explanation:'Module loading brings exported code into the current file.'},
  {q:'What is Node.js well suited for?', options:['Many concurrent I/O operations','Rendering 3D games only','Replacing the operating system'], answer:0, explanation:'The event loop handles I/O without blocking on each request.'},
  {q:'Where are project dependencies listed?', options:['package.json','index.css','robots.txt'], answer:0, explanation:'package.json records dependencies, scripts and metadata.'},
  {q:'What does process.env provide?', options:['Environment variables','HTML elements','Database tables'], answer:0, explanation:'process.env exposes configuration from the environment.'},
  {q:'Why use async/await?', options:['To write asynchronous code that reads sequentially','To make code run slower','To remove functions'], answer:0, explanation:'async/await is syntax over promises that avoids callback nesting.'},
  {q:'What does npm install do?', options:['Installs dependencies from package.json','Deletes node_modules','Publishes a package'], answer:0, explanation:'npm install downloads the packages the project depends on.'}
];
quizzes.linux = [
  {q:'Which command makes a script executable?', options:['chmod +x script.sh','ls -la script.sh','cat script.sh'], answer:0, explanation:'chmod +x adds execute permission to the file.'},
  {q:'Which command lists directory contents?', options:['ls','rm','kill'], answer:0, explanation:'ls lists files and directories.'},
  {q:'What does cd .. do?', options:['Moves to the parent directory','Deletes a directory','Copies a file'], answer:0, explanation:'.. refers to the parent of the current directory.'},
  {q:'What does grep do?', options:['Searches text for matching lines','Formats a disk','Starts a service'], answer:0, explanation:'grep filters input lines that match a pattern.'},
  {q:'What does a pipe | do?', options:['Sends one command\u2019s output to another','Ends the shell session','Creates a user'], answer:0, explanation:'Pipes connect the stdout of one command to the stdin of the next.'},
  {q:'Which command shows the current directory?', options:['pwd','whoami','date'], answer:0, explanation:'pwd prints the working directory path.'},
  {q:'What does sudo do?', options:['Runs a command with elevated privileges','Renames a file','Lists processes'], answer:0, explanation:'sudo executes a command as another user, usually root.'},
  {q:'What is a shell script?', options:['A file of commands run by the shell','A type of monitor','A network protocol'], answer:0, explanation:'Scripts automate sequences of shell commands.'}
];
quizzes.dsa = [
  {q:'What is the average lookup time of a hash map?', options:['O(1)','O(n^2)','O(n log n)'], answer:0, explanation:'Hash maps provide O(1) average-case lookup.'},
  {q:'What is the worst-case time of binary search?', options:['O(log n)','O(n!)','O(1)'], answer:0, explanation:'Binary search halves the search space each step.'},
  {q:'Which data structure is LIFO?', options:['Stack','Queue','Array list'], answer:0, explanation:'A stack removes the most recently added item first.'},
  {q:'Which data structure is FIFO?', options:['Queue','Stack','Tree'], answer:0, explanation:'A queue removes the earliest added item first.'},
  {q:'What does Big O describe?', options:['How cost grows with input size','The exact runtime in seconds','The file size of code'], answer:0, explanation:'Big O captures growth rates, ignoring constant factors.'},
  {q:'Why is inserting at the head of a linked list cheap?', options:['No elements need shifting','It sorts the list','It uses binary search'], answer:0, explanation:'Only a couple of pointers change, regardless of list length.'},
  {q:'What does binary search require?', options:['A sorted collection','A hash table','A graphical interface'], answer:0, explanation:'Halving only works when order tells you which side to discard.'},
  {q:'What is a recursive function?', options:['One that calls itself','One that never returns','One written in SQL'], answer:0, explanation:'Recursion solves problems by reducing them to smaller instances.'}
];
quizzes.sysdesign = [
  {q:'Which component distributes incoming traffic across multiple servers?', options:['Load Balancer','DNS TXT record','CSS Grid'], answer:0, explanation:'A Load Balancer routes requests across healthy backend servers.'},
  {q:'What does caching reduce?', options:['Repeated work and latency','Database accuracy','The number of users'], answer:0, explanation:'Serving stored results avoids recomputation and round trips.'},
  {q:'What is horizontal scaling?', options:['Adding more machines','Making one machine bigger','Deleting servers'], answer:0, explanation:'Horizontal scaling adds instances; vertical scaling grows one instance.'},
  {q:'What does a CDN do?', options:['Serves content from locations near users','Compiles JavaScript','Stores passwords'], answer:0, explanation:'Edge locations cut latency for static and cacheable content.'},
  {q:'Why use a message queue?', options:['To decouple producers and consumers','To render HTML','To replace databases'], answer:0, explanation:'Queues buffer work so services can process at their own pace.'},
  {q:'What is a single point of failure?', options:['A component whose failure stops the system','A backup server','A load balancer'], answer:0, explanation:'Redundancy removes single points of failure.'},
  {q:'What does replication improve?', options:['Availability and read capacity','Code syntax','CSS specificity'], answer:0, explanation:'Copies of data keep serving reads if one node fails.'},
  {q:'What does idempotency mean?', options:['Repeating an operation has the same effect as once','Operations always fail','Requests are encrypted'], answer:0, explanation:'Idempotent operations make retries safe.'}
];
quizzes.cloud = [
  {q:'What is the smallest deployable unit in Kubernetes?', options:['Pod','Dockerfile','Subnet'], answer:0, explanation:'A Pod is the smallest deployable unit in Kubernetes.'},
  {q:'What does a Kubernetes Deployment manage?', options:['Replica sets and rolling updates','DNS records','CSS themes'], answer:0, explanation:'Deployments keep the desired number of pods running and update them safely.'},
  {q:'What is a cloud region?', options:['A geographic area with data centers','A programming language','A container image'], answer:0, explanation:'Regions group data centers in one area; zones isolate failures within them.'},
  {q:'What does object storage like S3 store?', options:['Objects identified by keys','Only SQL tables','Running processes'], answer:0, explanation:'Object storage holds files with metadata, addressed by key.'},
  {q:'What is serverless?', options:['Running code without managing servers','A computer without power','A database without tables'], answer:0, explanation:'The provider runs functions on demand and handles the infrastructure.'},
  {q:'What does autoscaling do?', options:['Adjusts capacity with load','Deletes old code','Encrypts traffic'], answer:0, explanation:'Autoscaling adds or removes capacity as demand changes.'},
  {q:'Why use a managed database service?', options:['The provider handles backups and patching','It removes the need for schemas','It makes queries free'], answer:0, explanation:'Managed services take over routine operational work.'},
  {q:'What is a VPC?', options:['An isolated virtual network in the cloud','A version control protocol','A container runtime'], answer:0, explanation:'A VPC gives you a private network segment with your own rules.'}
];
quizzes.sayanox = [
  {q:'Who created the Sayanox programming language?', options:['Sayan Mahata','Linus Torvalds','Guido van Rossum'], answer:0, explanation:'Sayanox was created by Sayan Mahata.'},
  {q:'Which keyword binds a value in the Sayanox examples?', options:['let','table','style'], answer:0, explanation:'The lessons bind values with let, as in let greeting = "Hello".'},
  {q:'Which function displays output in the Sayanox examples?', options:['print()','render()','fetch()'], answer:0, explanation:'The examples use print(greeting) to display a value.'},
  {q:'Which keyword defines a function in the Sayanox examples?', options:['fn','div','select'], answer:0, explanation:'The lessons define functions with fn, as in fn add(a, b).'},
  {q:'What does return do in a Sayanox function?', options:['Sends a result back to the caller','Prints to the screen','Ends the program'], answer:0, explanation:'return supplies the function\u2019s result, like return a + b.'},
  {q:'Where is the Sayanox source code hosted?', options:['On GitHub','In a CSS file','Inside SQLite'], answer:0, explanation:'The course links to the open-source sayanox repository on GitHub.'},
  {q:'What does git clone do?', options:['Copies a repository to your machine','Deletes a repository','Renames a branch'], answer:0, explanation:'git clone downloads a full copy of a repository.'},
  {q:'What is a good first step with a new open-source language?', options:['Explore the repo and run small examples','Rewrite everything at once','Skip the documentation'], answer:0, explanation:'Small experiments build understanding before contributing.'}
];
quizzes.nextjs = [
  {q:'Where do Next.js Server Components render?', options:['On the server','Only in CSS','In SQLite'], answer:0, explanation:'Server Components render on the server.'},
  {q:'How does the App Router define routes?', options:['With folders and files in the app directory','With SQL tables','With CSS selectors'], answer:0, explanation:'File-system folders map to URL segments.'},
  {q:'What does server-side rendering improve?', options:['Initial load and SEO','Database size','Font licensing'], answer:0, explanation:'HTML arrives ready to display and index.'},
  {q:'What does next build produce?', options:['An optimized production build','A development server','A git commit'], answer:0, explanation:'next build compiles and optimizes the app for production.'},
  {q:'Where can you define an API endpoint in the App Router?', options:['In route.js or route.ts files','In favicon.svg','In robots.txt'], answer:0, explanation:'Route handlers export functions like GET and POST.'},
  {q:'What does the Next.js Image component help with?', options:['Optimized, responsive images','Server authentication','SQL indexing'], answer:0, explanation:'It handles sizing, formats and lazy loading.'},
  {q:'What is hydration?', options:['Attaching client interactivity to server HTML','Compressing images','Cleaning a database'], answer:0, explanation:'Hydration makes server-rendered markup interactive in the browser.'},
  {q:'When is "use client" needed?', options:['When a component uses browser-only state or effects','For every file','Only in CSS files'], answer:0, explanation:'Client components opt into hooks like useState and browser APIs.'}
];
quizzes.postgres = [
  {q:'What does ACID guarantee in PostgreSQL?', options:['Reliable transactions','Faster CSS','HTML validation'], answer:0, explanation:'ACID guarantees Atomicity, Consistency, Isolation, and Durability.'},
  {q:'What is an index used for?', options:['Speeding up lookups','Storing passwords','Rendering pages'], answer:0, explanation:'Indexes let the database find rows without scanning the whole table.'},
  {q:'What does a foreign key enforce?', options:['Valid references between tables','Text formatting','Network speed'], answer:0, explanation:'Foreign keys keep related rows consistent across tables.'},
  {q:'What does BEGIN ... COMMIT define?', options:['A transaction','A CSS animation','A user session'], answer:0, explanation:'Statements between them succeed or fail as one unit.'},
  {q:'What does VACUUM do?', options:['Reclaims space from dead rows','Deletes the database','Creates users'], answer:0, explanation:'Updates leave dead row versions; VACUUM cleans them up.'},
  {q:'Which PostgreSQL type stores JSON efficiently?', options:['jsonb','varchar(10)','boolean'], answer:0, explanation:'jsonb stores parsed JSON that can be indexed and queried.'},
  {q:'What does EXPLAIN show?', options:['The query execution plan','Table passwords','Server logs'], answer:0, explanation:'EXPLAIN reveals how the planner intends to run a query.'},
  {q:'Why use parameterized queries?', options:['To prevent SQL injection','To make queries longer','To avoid indexes'], answer:0, explanation:'Parameters keep data separate from SQL structure.'}
];
quizzes.llm = [
  {q:'What does RAG stand for?', options:['Retrieval-Augmented Generation','Random Access Graph','Rapid API Gateway'], answer:0, explanation:'RAG retrieves relevant documents to ground LLM responses.'},
  {q:'What is a token in an LLM?', options:['A chunk of text the model processes','A login password','A database key'], answer:0, explanation:'Models read and generate text as sequences of tokens.'},
  {q:'What does temperature control?', options:['Randomness of the output','CPU heat','Token price'], answer:0, explanation:'Higher temperature makes outputs more varied; lower makes them more focused.'},
  {q:'What is a context window?', options:['The text a model can consider at once','A browser popup','A GPU fan'], answer:0, explanation:'The context window limits how much input and output fits in one call.'},
  {q:'Why evaluate LLM outputs?', options:['They can be wrong or biased','They are always correct','They never change'], answer:0, explanation:'Systematic evaluation catches hallucinations and failure modes.'},
  {q:'What is prompt injection?', options:['Malicious instructions hidden in input text','A faster tokenizer','A training method'], answer:0, explanation:'Untrusted content can try to override the intended instructions.'},
  {q:'What does fine-tuning do?', options:['Adapts a model with additional training','Deletes the model','Encrypts prompts'], answer:0, explanation:'Fine-tuning continues training on targeted examples.'},
  {q:'Why handle private data carefully in prompts?', options:['It may be stored or leaked','It improves accuracy','It is required by law to share'], answer:0, explanation:'Prompts can reach logs or providers, so minimize sensitive data.'}
];
quizzes.networking = [
  {q:'Which protocol encrypts HTTPS traffic?', options:['TLS','FTP','ARP'], answer:0, explanation:'TLS (Transport Layer Security) encrypts HTTPS traffic.'},
  {q:'What does DNS do?', options:['Maps names to IP addresses','Encrypts files','Compiles code'], answer:0, explanation:'DNS resolves human-readable names to addresses.'},
  {q:'Which transport protocol is reliable and ordered?', options:['TCP','UDP','ICMP'], answer:0, explanation:'TCP retransmits lost data and preserves order.'},
  {q:'What does HTTP status 404 mean?', options:['Resource not found','Server error','Success'], answer:0, explanation:'404 tells the client the requested resource does not exist.'},
  {q:'What is a port used for?', options:['Identifying a service on a host','Measuring cable length','Storing DNS records'], answer:0, explanation:'Ports distinguish services sharing one IP address.'},
  {q:'What does a router do?', options:['Forwards packets between networks','Renders web pages','Stores user sessions'], answer:0, explanation:'Routers choose paths and move packets toward their destination.'},
  {q:'What is latency?', options:['Time for data to travel','Total bandwidth','Packet size'], answer:0, explanation:'Latency is delay; bandwidth is capacity.'},
  {q:'What does DHCP provide?', options:['Automatic IP configuration','HTML templates','TLS certificates'], answer:0, explanation:'DHCP leases addresses and network settings to devices.'}
];
quizzes.graphql = [
  {q:'What language defines a GraphQL API?', options:['SDL (Schema Definition Language)','SQL','YAML'], answer:0, explanation:'GraphQL uses Schema Definition Language (SDL).'},
  {q:'What does a GraphQL query do?', options:['Requests specific fields','Deletes the schema','Compiles TypeScript'], answer:0, explanation:'Clients ask for exactly the fields they need.'},
  {q:'What does a mutation do?', options:['Changes data','Only reads data','Renders CSS'], answer:0, explanation:'Mutations create, update or delete server-side data.'},
  {q:'What is a resolver?', options:['A function that fetches a field\u2019s data','A DNS server','A CSS preprocessor'], answer:0, explanation:'Resolvers connect schema fields to data sources.'},
  {q:'Which problem does GraphQL reduce compared with REST?', options:['Over- and under-fetching','Syntax highlighting','Image compression'], answer:0, explanation:'Field selection avoids fetching too much or too little.'},
  {q:'How many endpoints does a GraphQL API usually expose?', options:['One','One per table','One per user'], answer:0, explanation:'A single endpoint serves queries, mutations and subscriptions.'},
  {q:'What is a GraphQL schema?', options:['The typed contract of the API','A database backup','A deployment script'], answer:0, explanation:'The schema declares types, fields and operations.'},
  {q:'What does a subscription provide?', options:['Real-time updates','Static CSS','A payment plan'], answer:0, explanation:'Subscriptions push events to clients as data changes.'}
];
quizzes.malware = [
  {q:'Which type of malware spreads automatically across networks without needing a host file?', options:['Worm','Trojan','Adware'], answer:0, explanation:'A worm self-replicates across networks without attaching to a host file.'},
  {q:'What is ransomware?', options:['Malware that encrypts data and demands payment','A backup tool','A firewall'], answer:0, explanation:'Ransomware locks victims out of their data until a ransom is paid.'},
  {q:'What is a Trojan?', options:['Malware disguised as legitimate software','An ancient city only','A network switch'], answer:0, explanation:'Trojans trick users into running them by looking trustworthy.'},
  {q:'What does a sandbox help with?', options:['Observing suspicious files safely','Speeding up games','Storing passwords'], answer:0, explanation:'Isolated environments let analysts study behavior without risk.'},
  {q:'Why keep software updated?', options:['Patches close known vulnerabilities','Updates remove all features','It changes the license'], answer:0, explanation:'Attackers exploit known holes; updates remove them.'},
  {q:'What is signature-based detection?', options:['Matching known malware patterns','Guessing randomly','Blocking all traffic'], answer:0, explanation:'Signatures identify known threats but can miss new variants.'},
  {q:'What should you do with a suspicious email attachment?', options:['Do not open it and verify the sender','Open it quickly','Forward it to everyone'], answer:0, explanation:'Unexpected attachments are a common malware delivery method.'},
  {q:'What is defense in depth?', options:['Multiple layers of security controls','One strong password','A single firewall'], answer:0, explanation:'Layered controls keep protecting when one layer fails.'}
];
quizzes.quantum = [
  {q:'Which NIST standard provides quantum-resistant key encapsulation?', options:['ML-KEM (Kyber)','MD5','DES'], answer:0, explanation:'ML-KEM (formerly Kyber) is NIST\u2019s standardized post-quantum key encapsulation mechanism.'},
  {q:'What is a qubit?', options:['The basic unit of quantum information','A classical bit','A network cable'], answer:0, explanation:'Qubits are the quantum analogue of classical bits.'},
  {q:'What does superposition allow?', options:['A qubit to combine states','A qubit to be copied perfectly','Faster CSS'], answer:0, explanation:'Before measurement a qubit can be in a combination of basis states.'},
  {q:'What does entanglement create?', options:['Strong correlations between qubits','Independent random bits','A classical database'], answer:0, explanation:'Entangled qubits show correlations stronger than classical ones.'},
  {q:'Why is post-quantum cryptography needed?', options:['Large quantum computers could break RSA and ECC','Classical computers are too fast','It removes the need for keys'], answer:0, explanation:'Shor\u2019s algorithm would threaten today\u2019s public-key cryptography.'},
  {q:'What does Shor\u2019s algorithm threaten?', options:['Factoring-based cryptography','Hash tables','CSS grids'], answer:0, explanation:'Efficient factoring breaks RSA-style assumptions.'},
  {q:'What is hybrid cryptography here?', options:['Combining classical and post-quantum algorithms','Using two passwords','Mixing SQL and HTML'], answer:0, explanation:'Hybrids keep classical security while adding quantum resistance.'},
  {q:'Can today\u2019s quantum computers break RSA-2048?', options:['No, not yet','Yes, easily','They already have'], answer:0, explanation:'Current devices are far from the scale needed; migration is preparation.'}
];
