// Deep-dive material for the ten beginner courses. Each entry matches the course's
// lesson order in app.js. Completing a beginner course (read + type the code +
// exercises + project) is designed to take roughly 60 minutes. Completion stays
// self-reported. Long-form content remains in English on purpose.
const lessonMaterial = {
  python: [
    {
      sections: [
        {h: 'Why Python feels different', body: 'Python trades machine-level control for readability. There are no semicolons and no mandatory braces; a newline ends a statement and indentation defines a block. That sounds small until your teammate edits your code six months later and can still follow it. The same program is usually far shorter in Python than in C or Java, which is why beginners see results fast and why companies use Python for everything from scripts to web services to machine learning.'},
        {h: 'Reading your first program', body: 'Take print("Hello, world!") apart piece by piece. print is a built-in function: a reusable name that performs work. The parentheses pass it one piece of information, the argument. The quotes make the text a string, meaning a sequence of characters, not a command. When the program runs, Python evaluates the expression and print writes the characters to standard output. Change "world" to your name, run it, and you have edited and executed a real program. That edit-run-observe loop is the whole craft of programming; everything else builds on it.'},
        {h: 'Setting up a real environment', body: 'Press F12 → Console in your browser to try tiny experiments. For anything longer, create a file ending in .py and run it with python3 hello.py. Install Python from python.org or use the practice studio here. Avoid installing many packages globally; learn to create a virtual environment with python -m venv .venv so each project keeps its own dependencies. You do not need any of that today, but knowing it exists prevents confusion later.'}
      ],
      exercises: [
        'Write a program that prints your name, your favourite language and one reason you are learning it, each on its own line.',
        'Predict the output of print("2 + 2") before running it, then explain why the result is not 4.',
        'Create hello.py and run it twice: once after changing the message and once after introducing a deliberate missing quote. Observe the error message.'
      ]
    },
    {
      sections: [
        {h: 'Values have types, names have bindings', body: 'A value is data that exists in memory: 42, 3.5, "hello", True. A variable is a name bound to a value. In x = 10, Python creates the integer 10 and binds x to it; no type declaration is written because the type travels with the value. Rebinding is normal: x = "ten" is legal and simply rebinds the name. This is different from languages like C where a variable is a typed box. Rebinding gives flexibility and also demands discipline: do not reuse one name for unrelated meanings.'},
        {h: 'The types you will meet daily', body: 'int holds whole numbers of any size. float holds decimal numbers; watch out that 0.1 + 0.2 is not exactly 0.3 because binary fractions cannot represent them. str holds text; it is immutable, so "a" + "b" builds a new string rather than changing one in place. bool holds True or False and doubles as the answer type for comparisons like 3 > 2. Use type(value) when unsure. Mixing them, such as "age: " + 5, raises TypeError; either convert with str(5) or use an f-string, f"age: {5}".'},
        {h: 'f-strings are the modern default', body: 'f"Hello {name}, you are {age} years old" lets Python evaluate anything inside the braces and splice the result into the text. You can put expressions inside: {age * 2} works. You can even format: {3.14159:.2f} prints 3.14. Older styles % and .format() still exist, but f-strings are clearer and faster; prefer them. A common beginner mistake is forgetting the f, which prints the braces literally instead of the value.'}
      ],
      exercises: [
        'Store your name, age and favourite quote in variables and print one sentence that includes all three using an f-string.',
        'Run x = 5; y = "5"; print(x + int(y)) and then print(str(x) + y). Explain both results before running.',
        'Take the BMI example from the course (weight divided by height squared) and print the result rounded to one decimal place using an f-string format like :.1f.'
      ]
    },
    {
      sections: [
        {h: 'Conditions: asking yes/no questions', body: 'if, elif and else let a program choose between paths. The condition after if is an expression that evaluates to True or False: x > 10, name == "Ada", is_ready and not is_tired. Python tests them in order and runs only the first matching block. Comparisons chain naturally: 0 <= age < 120 is legal and means both comparisons. Truthy and falsy values make conditions shorter: empty strings, 0 and empty lists are falsy; almost everything else is truthy, so if items: reads as "if there is at least one item".'},
        {h: 'Loops: letting the machine repeat', body: 'A for loop walks over a sequence: a list, a string, range(5). Each iteration binds the loop variable to the next item. while repeats as long as its condition stays True; it is the right tool when you do not know how many iterations you need, such as reading input until the user types quit. break exits a loop early; continue skips to the next iteration. Infinite while loops happen when the condition never changes, so make sure the body moves the program toward the exit condition.'},
        {h: 'Indentation is the syntax', body: 'Python uses leading spaces to define blocks, not braces. Every line in a block must use the same indentation, conventionally four spaces. Mixing tabs and spaces or under-indenting one line produces IndentationError or, worse, Logic errors where a line belongs to the wrong block. If a nested condition misbehaves, count the spaces before you suspect anything else. Most editors show invisible characters; enable that view while you are learning.'}
      ],
      exercises: [
        'Write a program that prints FizzBuzz for the numbers 1 to 30: "fizz" for multiples of 3, "buzz" for multiples of 5, "fizzbuzz" for both, otherwise the number.',
        'Write a while loop that asks nothing but simulates a countdown from 10 to 1, then prints "Liftoff!".',
        'Rewrite any if/elif chain you wrote earlier to avoid repetition by computing the answer once (for example, using min() or max()).'
      ]
    },
    {
      sections: [
        {h: 'Why functions exist', body: 'A function names a reusable piece of logic. Instead of copying the same ten lines into five places, you define the logic once and call it five times. When the logic needs to change, you edit one place. Good functions do one thing, have a verb-like name that says what that thing is (calculate_total, send_reminder), and avoid hidden dependencies: they take their inputs as parameters and hand results back with return.'},
        {h: 'Parameters, arguments and return', body: 'In def add(a, b):, a and b are parameters, placeholders in the definition. add(2, 3) passes arguments. Inside, return produces a value for the caller; return with no value hands back None. A function with no return also hands back None. print inside a function is not the same as returning: printing performs a side effect, returning hands data to the next step. If you need the result later, capture it: total = add(2, 3).'},
        {h: 'Scope and defaults', body: 'Variables created inside a function live in local scope; they vanish when the function returns. Names defined at module level are global and visible everywhere in that file. Prefer passing values as arguments over reaching for a global: hidden inputs make bugs stubborn. Parameters can have defaults, def greet(name, punct="!"):, which makes them optional at call sites. Default values are evaluated once at definition time, so avoid mutable defaults like lists; use None and create the list inside.'}
      ],
      exercises: [
        'Write a function is_even(n) that returns True or False, then use it in a loop over range(1, 21) printing only the even numbers.',
        'Write celsius_to_fahrenheit(c) that returns c * 9/5 + 32, and print the Fahrenheit values for 0, 20 and 100 degrees.',
        'Take a working piece of earlier code (for example your FizzBuzz) and wrap its core in a function fizzbuzz(n) that returns the string for one number.'
      ]
    },
    {
      sections: [
        {h: 'Errors are information, not failure', body: 'When Python cannot continue, it raises an exception and prints a traceback: the file, the line number, the exception type and a message. Read it bottom-up. FileNotFoundError means the path was wrong; ValueError means a conversion failed such as int("abc"); ZeroDivisionError means a divisor was zero; TypeError means the operation did not match the types involved. Learning these messages by sight turns panic into debugging.'},
        {h: 'Handling errors you can predict', body: 'Wrap risky operations in try/except. Put the narrow, expected failure in except, not everything: except ValueError: is honest, except: hides bugs. The else block runs when no exception happened; finally runs either way and is good for cleanup like closing a file. You can raise an exception yourself with raise ValueError("age cannot be negative") when your own rules are broken. Custom, clear messages beat silent wrong answers.'},
        {h: 'Defensive habits that pay off', body: 'Validate inputs at the boundary: parse with int() inside try, check ranges explicitly, and keep the happy path shallow. Do not use exceptions for normal control flow in hot loops; a simple if is cheaper and clearer. When a program fails, reproduce the smallest snippet that still fails, print the suspect values, and only then change code. Randomly editing until it works trains nothing.'}
      ],
      exercises: [
        'Write a function safe_divide(a, b) that returns the division, or the string "cannot divide by zero" when b is 0.',
        'Ask the user for a number with input(), convert it with int() inside try/except, and keep asking until a valid number is entered.',
        'Open a file that does not exist with open() inside try/except and catch FileNotFoundError specifically; print a friendly message and exit cleanly.'
      ]
    },
    {
      sections: [
        {h: 'Lists: ordered, mutable sequences', body: 'A list stores items in order: fruits = ["apple", "banana", "cherry"]. Indices start at zero, so fruits[0] is "apple" and fruits[-1] is "cherry". Lists grow with append and shrink with pop; insert/remove modify in place. Slices copy ranges: fruits[0:2] gives the first two. Iterating with for fruit in fruits is the everyday pattern; enumerate(fruits) gives both index and value when you need the position.'},
        {h: 'Iteration patterns you will reuse', body: 'Summing: total = 0; for n in numbers: total += n. Transforming: squares = [n * n for n in numbers] builds a new list in one line; this is a list comprehension. Filtering: evens = [n for n in numbers if n % 2 == 0]. Copying vs aliasing: b = a does not copy; both names point at the same list, so appending to b changes a. Use a.copy() or list(a) when you truly want a copy. Mutating a list while iterating over it skips items; iterate over a copy or build a new list instead.'},
        {h: 'Lists inside programs', body: 'Real programs carry lists through every stage: rows from a file, records from an API, tokens from user input. Keep the shape predictable: if every item is a dict with the same keys, later stages stay simple. Sort with sorted(numbers) for a new list or numbers.sort() to sort in place. min, max, len and sum cover most reductions. When nested comprehensions get hard to read, switch back to explicit loops; cleverness that saves one line but hides bugs is not clever.'}
      ],
      exercises: [
        'Create a list of five numbers, compute their sum and average with a loop, then with sum()/len(). Compare.',
        'Build a list of squares for 1 to 20 using a comprehension, then filter it to show only squares above 100.',
        'Write a program that stores tasks in a list; repeatedly print the current list, accept one task to add, and stop when the user types "quit".'
      ]
    },
    {
      sections: [
        {h: 'Dictionaries model real records', body: 'A dictionary maps keys to values: user = {"name": "Ada", "age": 36}. Lookup with user["name"] fails with KeyError if the key is missing; user.get("nickname") returns None (or a default you pass) instead. Keys must be immutable: strings, numbers and tuples work; lists do not. Values can be anything, including nested dicts and lists, which is how JSON-shaped data naturally lives in Python.'},
        {h: 'Iterating and updating', body: 'for key in user gives keys; for key, value in user.items() gives both, which is usually what you want. Add or overwrite with user["city"] = "London"; remove with pop("city") or del user["city"]. To count things, the pattern counts.get(word, 0) + 1 is so common that Python ships collections.Counter for it. To merge dictionaries, use updated = a | b (Python 3.9+) or a.update(b).'},
        {h: 'From dicts to programs', body: 'Combine lists of dicts to model tables: rows = [{"name": "Ada", "score": 90}, ...]. Loop once per row; compute totals; build a report. This is exactly how CSV and JSON data arrive from the real world, so this shape is your bridge to data work. Guard every lookup with .get or a membership test when the input is not under your control; external data never arrives as clean as the examples.'}
      ],
      exercises: [
        'Store three friends as dictionaries (name, city, favourite food) in a list and print each profile with an f-string.',
        'Write a function word_count(sentence) that returns a dict mapping each word in the sentence to its count.',
        'Given rows = a list of product dicts with "price" and "qty", compute the total bill, handling a missing "qty" with .get("qty", 1).'
      ]
    }
  ]
};
lessonMaterial.rust = [
  {
    sections: [
      {h: 'What makes Rust Rust', body: 'Rust is a compiled, statically typed systems language with two headline ideas: zero-cost abstractions (you do not pay at runtime for high-level patterns) and fearless concurrency without garbage collection. The compiler enforces memory safety at compile time through ownership and borrowing, which eliminates whole bug classes — use-after-free, data races, double frees — before the program ever runs. The price is an initial fight with the borrow checker; the reward is binaries that are fast and reliable.'},
      {h: 'Your first real workflow', body: 'Install via rustup, then create a project with cargo new hello and run it with cargo run. Cargo is the build tool and package manager: cargo build compiles, cargo test runs tests, cargo add pulls in dependencies. This toolchain discipline is part of the language design — formatting (cargo fmt), linting (cargo clippy) and testing are built in, so a Rust project starts organized. There are no makefiles to write.'},
      {h: 'Reading hello world', body: 'fn main() is the entry point. println! is a macro, noted by the exclamation mark: macros expand at compile time and can accept a variable number of arguments. Strings with {} are formatted like Python f-strings but stricter: {name} embeds a variable directly (2021+), and positional arguments also work. The program compiles before it runs, so obvious mistakes surface as compiler errors with notes pointing at the exact problem.'}
    ],
    exercises: [
      'Install Rust, create a new binary project and change the printed message. Run cargo run and confirm the output changes.',
      'Read the compiler error after deleting a semicolon or mismatching a brace; describe what cargo tells you.',
      'Write a program that prints three lines about you using three println! calls.'
    ]
  },
  {
    sections: [
      {h: 'let binds values; mut opts in to change', body: 'In let x = 5;, x is immutable by default. Assigning to x later fails at compile time. Mutability is explicit: let mut count = 0; count += 1;. Immutability by default catches accidental changes — a bug class in languages where everything is writable — and it also lets the compiler optimize aggressively. You will reach for mut mostly for counters, accumulators and buffers.'},
      {h: 'Shadowing versus mutation', body: 'Rust lets you write let x = 5; let x = x + 1; — the second let shadows the first, creating a new binding. This differs from mut: shadowing can change the type (let text = "42"; let number: i32 = text.parse().unwrap();), while mut cannot rebind to a different type. Shadowing keeps names meaningful without inventing number2, number3. Temporary bindings also avoid borrow issues by shortening lifetimes.'},
      {h: 'Static types, inferred mostly', body: 'The compiler infers types when it can: let mut count = 0; is i32 by default. You must annotate when inference is impossible or ambiguous, as in parse(). Integer types: i8 to i128 and isize (platform-sized), plus unsigned u8...u128. Floats: f32/f64. bool and char are first-class. Integer overflow panics in debug mode and wraps in release (or use wrapping_* methods), so it is caught early — unlike C where overflow silently wraps always.'}
    ],
    exercises: [
      'Write a program with let mut counter = 0; increment it five times in a loop and print it each iteration.',
      'Demonstrate shadowing by binding let value = "100"; then shadowing it as a number and printing doubled.',
      'Trigger a compile error by assigning to an immutable binding, read the error, then fix it with mut.'
    ]
  },
  {
    sections: [
      {h: 'Ownership: the one big idea', body: 'Every value in Rust has exactly one owner variable. When the owner goes out of scope, the value is dropped and its memory freed — deterministically, at compile-known points, with no garbage collector pause. Ownership can be moved (let a = vec![1,2]; let b = a;) which transfers responsibility, or borrowed (let b = &a;) which grants temporary access without taking ownership. After a move, using the old name is a compile error; this single rule prevents double-free and use-after-free bugs.'},
      {h: 'Borrowing rules', body: 'At any time you may have either many immutable references (&T) or exactly one mutable reference (&mut T) — never both. This XOR rule prevents data races and iterator invalidation at compile time. References must never outlive the data they point to, enforced by lifetimes, which usually need no annotation thanks to lifetime elision. When the borrow checker complains, the fix is usually to shorten the borrow or restructure the code, not to fight it with unsafe.'},
      {h: 'Why this matters for you', body: 'Ownership feels strict for the first week, then becomes a seatbelt you stop noticing. It is why Rust can guarantee memory safety without a runtime: leaks of ownership bugs move from 3 a.m. production incidents to compile errors at your desk. When you design data structures, ask "who owns this?" — one owner, borrowed access elsewhere. That question scales from tiny scripts to large systems.'}
    ],
    exercises: [
      'Write code that moves a String into a function and back (or take &String) and observe the borrow checker error; fix it by returning the String.',
      'Create a vec!, take two immutable borrows and print both; then attempt a mutable borrow while one is alive and read the error.',
      'Explain in your own notes why Rust needs no garbage collector for String values.'
    ]
  },
  {
    sections: [
      {h: 'Functions with explicit signatures', body: 'fn add(a: i32, b: i32) -> i32 { a + b } — parameter types are always written, and -> declares the return type. The final expression in a block, without a semicolon, is its value; return exits early. Snake_case names are idiomatic. Functions are the unit of reuse; keep them small and let the signature document intent better than a comment would.'},
      {h: 'Control flow with exhaustiveness', body: 'if is an expression: let label = if score >= 50 { "pass" } else { "fail" }; Both arms must produce the same type. match on integers, enums and ranges is checked for exhaustiveness: forget an arm and the compiler rejects it. Loops: loop runs forever until break (and can return a value with break expression), while checks a condition, for walks iterators like 1..=10 or a vector. The range 1..10 excludes the end; 1..=10 includes it.'},
      {h: 'Enums and match together', body: 'enum Direction { North, South, East, West } plus match is Rust\'s workhorse for modelling decisions. Unlike many languages, Rust enums can carry data: enum Message { Quit, Write(String) } and match can destructure it — that is how Result and Option work. Exhaustive matching means adding a new variant forces you to handle it everywhere, which is the compiler keeping your logic honest.'}
    ],
    exercises: [
      'Write a function fizzbuzz_value(n: u32) -> String and use it in a loop from 1 to 30.',
      'Write let label = if n % 2 == 0 { "even" } else { "odd" }; inside a loop and print number plus label.',
      'Define an enum for traffic lights and match on it to print a message per color.'
    ]
  },
  {
    sections: [
      {h: 'Result<T, E> instead of exceptions', body: 'Fallible functions return Result<T, E>: success arrives as Ok(value), failure as Err(error). The caller must handle both — the compiler refuses to let you ignore a Result accidentally, unlike ignored exceptions in many other languages. The ? operator unwraps Ok and returns early on Err, making error propagation tidy so the happy path stays readable. This design keeps errors visible in signatures, lets the compiler check that every failure path has at least been considered, and prevents the silent-failure culture of unchecked exceptions that plagues large codebases.'},
      {h: 'Three ways to handle a Result', body: 'match result { Ok(v) => ..., Err(e) => ... } handles both explicitly. .unwrap() says "I know this cannot fail" — it panics otherwise; fine for experiments, dangerous in services. .expect("why this cannot fail") is unwrap with a message, much better for debugging. Real applications define an error type or use libraries like thiserror/anyhow to attach context. Learning to write good error messages is a professional skill.'},
      {h: 'Panics are for bugs, not control flow', body: 'panic!! unwinds the stack and aborts the thread; index out of bounds also panics. Panics signal programmer error (invariant violated), while Result signals expected, recoverable failure (file missing, network down). Choose based on who can fix it: users can fix a missing file, not a corrupted internal state. Libraries return Result; binaries may panic on truly impossible states.'}
    ],
    exercises: [
      'Write fn read_first_line(path: &str) -> Result<String, std::io::Error> using std::fs::read_to_string and ?, then print the error for a missing file.',
      'Convert a panicking snippet that uses .unwrap() into one that matches on Result and prints a friendly message.',
      'Explain in two sentences when you would use unwrap in a test versus in production code.'
    ]
  },
  {
    sections: [
      {h: 'Vectors: growable arrays', body: 'Vec<T> is a heap-allocated, growable list: let mut v: Vec<i32> = Vec::new(); or let v = vec![1, 2, 3];. Push with v.push(4); index with v[0] (panics if missing) or safer .get(0) returning Option<&i32>. Iteration: for item in &v borrows; into_iter() consumes and gives owned values. Vectors store elements contiguously, so indexing is fast and cache-friendly.'},
      {h: 'Common vector operations', body: 'len and is_empty for size; iter().sum() for totals; iter().map(|x| x * 2).collect() to transform; iter().filter(...) for selection; sort and sort_by for ordering; dedup for removing consecutive duplicates. A Vec<T> clones cheaply for small T; for large T, prefer iterating by reference. If a function only needs to read items, take &[T] (a slice) — slices work with vectors and arrays alike and are the most flexible parameter type.'},
      {h: 'Slices are borrowed views', body: '&v[..] is a slice: a pointer plus length into the vector\'s buffer. Functions taking &[T] do not care whether you have a vec or an array. Strings behave the same way: &s is a &str borrowed view. Learning to accept slices by default (&str, &[T]) is the single biggest ergonomic upgrade in your Rust API design.'}
    ],
    exercises: [
      'Create a vector of ten numbers, print their sum using iter().sum(), then their max using iter().max().unwrap().',
      'Write a function average(values: &[f64]) -> f64 and call it with both a vec! and an array.',
      'Filter a vector of names to those starting with "A" and collect into a new vector.'
    ]
  },
  {
    sections: [
      {h: 'Option<T> replaces null', body: 'Rust has no null. Absent values are modelled with Option<T>: Some(value) or None. The compiler forces you to consider the None case; no more null pointer exceptions. Common adapters: unwrap_or(default), map (transform the Some case), and_then (chain fallible steps), is_some/is_none for checks, if let Some(v) = opt { ... } as a lightweight branch.'},
      {h: 'Combining Option with match', body: 'match find_user(id) { Some(user) => greet(&user), None => println!("not found") } reads plainly and handles every path. Pattern matching destructures nested data too: match response { Some(Ok(body)) => ..., Some(Err(e)) => ..., None => ... }. Exhaustiveness means forgetting a case is a compile error, which is exactly the safety you want at the edges of your program where data may be missing.'},
      {h: 'Where Option meets errors', body: 'Option and Result are siblings: Option for "maybe absent", Result for "maybe failed". Convert between them with .ok_or(err) (Option to Result) and .ok() (Result to Option, discarding the error). Libraries like serde produce Option for absent fields and Result for malformed data. Designing your own APIs: return Option when absence is routine and Result when absence means something went wrong; callers can always map one to the other.'}
    ],
    exercises: [
      'Write fn first_even(numbers: &[i32]) -> Option<i32> returning the first even number or None; test with and without an even number.',
      'Rewrite code using .unwrap() on a None-capable value to use unwrap_or(0) and explain the trade-off.',
      'Chain .map() to double an optional number and .unwrap_or(0) to print a final integer.'
    ]
  }
];
lessonMaterial.c = [
  {
    sections: [
      {h: 'Why C is still everywhere', body: 'C is a 1970s language that runs the world: operating system kernels, databases, interpreters, embedded devices and most other languages\' runtimes. Learning C teaches you what the machine actually does — memory is an array of bytes, functions are jumps with registers, and there is no safety net. It is not designed to be kind; it is designed to be close to the metal. That closeness makes it fast and dangerous in equal measure.'},
      {h: 'Compiling, not interpreting', body: 'Source code must be compiled with a C compiler (gcc or clang) into a native binary before running. gcc hello.c -o hello; ./hello. Compilation catches syntax errors; it does not catch buffer overflows or dangling pointers — those compile fine and crash at runtime. The compile-run-fix loop is fast on small programs, so build the habit of compiling after every few lines rather than writing a hundred lines and debugging at the end.'},
      {h: 'Hello, world decoded', body: '#include <stdio.h> pulls in the standard input/output declarations. int main(void) is the entry point; main\'s return value signals success (0) or failure to the operating system. printf("Hello, world!\\n"); writes formatted output — the \\n is a newline, and every statement ends with a semicolon. The braces define the block. Nothing is hidden: there is no runtime besides the C library.'}
    ],
    exercises: [
      'Compile and run the Hello, world! program with gcc -Wall -Wextra. Note what -Wall warns about.',
      'Write a program that prints your name and the current year on two lines.',
      'Remove the semicolon after printf and read the compiler error; then restore it and recompile.'
    ]
  },
  {
    sections: [
      {h: 'The primitive types', body: 'int (about 4 bytes), char (1 byte), float and double for decimals, plus short/long/long long and signed/unsigned variants. printf format specifiers must match the type: %d for int, %c for char, %f for double (floats are promoted), %s for strings. Mismatches read garbage from the stack — the most common beginner bug. long uses %ld; size_t uses %zu. When in doubt, print with the right specifier or cast explicitly.'},
      {h: 'Operators and integer division', body: '+ - * / work as in math, but 7 / 2 is 3, not 3.5 — integer division truncates toward zero. To get 3.5 write 7.0 / 2. The modulo operator % gives the remainder. Comparison operators yield 1 (true) or 0 (false). Logical && || ! short-circuit. Beware assignment in conditions: if (x = 5) is legal C and always true; -Wall -Wparentheses catches it. Use == for comparison.'},
      {h: 'Constants and readable expressions', body: 'Use #define MAX_SIZE 100 or const int max_size = 100; instead of magic numbers sprinkled everywhere. Parenthesize macros: #define SQUARE(x) ((x) * (x)) — without inner parentheses, SQUARE(1 + 2) expands wrongly. Group subexpressions with parentheses even when precedence works out; the reader (future you) should not need a precedence table.'}
    ],
    exercises: [
      'Write a program computing the area and perimeter of a rectangle from width and height stored in variables.',
      'Demonstrate integer division: print 7 / 2, 7.0 / 2 and 7 % 2. Predict each output first.',
      'Define a const or #define PI 3.14159 and compute the area of a circle with radius 5, formatted with %.2f.'
    ]
  },
  {
    sections: [
      {h: 'if, else if, else', body: 'C evaluates the condition; nonzero means true, zero means false. Braces define blocks; omitting them makes only the next single statement conditional — a classic bug source when you add a second statement later without braces. Always brace, even for one-liners. Compare with == != < <= > >=; combine with && || !. Test boundary values: == vs >= in range checks is where off-by-one lives.'},
      {h: 'for, while and do-while', body: 'for (int i = 0; i < n; i++) is the counting loop: init, condition, increment. while (condition) repeats while true; do ... while (condition) runs at least once. break exits, continue skips to the next iteration. Infinite loops come from conditions that never become false — every path through the body must move toward termination. Declare loop variables as locally as possible.'},
      {h: 'switch for discrete choices', body: 'switch (choice) { case 1: ...; break; default: ... } dispatches on integer-like values including char. Every case needs break; otherwise execution falls through to the next case — sometimes deliberate, usually a bug. default catches everything else. For dense ranges, switch is clearer than long else-if chains; for complex conditions, keep if.'}
    ],
    exercises: [
      'Print the multiplication table for 7 from 1x7 to 10x7 using a for loop.',
      'Write a program that reads three integers and prints the largest using nested if/else.',
      'Use a switch on a char grade (A, B, C, D, F) and print a remark for each; include a default case.'
    ]
  },
  {
    sections: [
      {h: 'Defining and calling functions', body: 'Return types and parameter types are mandatory: int add(int a, int b) { return a + b; }. The definition must appear before its first use, or you declare a prototype at the top: int add(int, int);. void for no return. Declaring prototypes in a .h header and defining in a .c file is how multi-file projects share functions. C99 lets you declare variables anywhere in a block; earlier standards required declarations at the top.'},
      {h: 'pass by value', body: 'C passes arguments by value: the function receives copies. Modifying a parameter does not affect the caller\'s variable. To let a function change a variable, pass its address: void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; } and call swap(&x, &y). This single idea — by value versus by address — explains most of C\'s pointer discipline. Arrays passed to functions decay into pointers to their first element, losing their length.'},
      {h: 'Scope and small functions', body: 'Variables declared inside braces live only inside. Recursion is legal (each call gets its own locals) but deep recursion can overflow the stack. Small functions with single responsibilities make C testable; without discipline it degenerates into a main() with 500 lines. Group related constants and prototypes at the top; comment why, not what — the code shows what.'}
    ],
    exercises: [
      'Write int max(int a, int b) and int min(int a, int b); call both on user-entered values and print results.',
      'Write void swap(int *a, int *b) and verify x and y actually exchange values.',
      'Write a recursive factorial(int n) and call it for 5; explain why it needs the base case.'
    ]
  },
  {
    sections: [
      {h: 'Pointers are addresses', body: 'Every variable lives at an address in memory. &x gives the address; int *p = &x makes p a pointer to that integer. *p (dereferencing) reads or writes the pointed-to value. Pointer types encode what the target contains: int*, double*, char*. Printing a pointer with %p shows the raw address — useful for understanding, never parse it as a number for logic. Pointer arithmetic moves in units of the pointed-to type.'},
      {h: 'Why pointers exist', body: 'Without pointers: functions cannot change caller variables (see swap), you cannot share large structures cheaply, and you cannot build dynamic memory (malloc). Every serious C program uses pointers constantly: for out-parameters (return multiple values), for arrays and strings, for callback tables and data structures. Pointers are just addresses with type information; the danger is using an address that is wrong: null, dangling, out of bounds or misaligned.'},
      {h: 'The classic pointer bugs', body: 'Dereferencing NULL crashes immediately. Use-after-free: you free() memory then use a stale pointer. Double free: freeing twice corrupts the allocator. Uninitialized pointer: int *p; *p = 5; writes to a random address. Buffer overflow: writing past an array\'s end. Mitigate with: initialize pointers to NULL, set freed pointers to NULL, bounds-check everything, and build with -fsanitize=address to catch these at runtime during testing.'}
    ],
    exercises: [
      'Write a function void increment(int *p) that adds 1 to the pointed-to value; call it on a main() variable and print before and after.',
      'Print the addresses of two integers with %p and observe they are close but distinct.',
      'Predict then verify: what happens when you dereference an uninitialized pointer? Use gcc -fsanitize=address to see a real report.'
    ]
  },
  {
    sections: [
      {h: 'Arrays are contiguous memory', body: 'int scores[5] reserves space for five ints back to back; scores[0]...scores[4]. The array name decays to a pointer to its first element when passed to a function, so functions receive a pointer plus must also receive the length: void total(int arr[], size_t n) — the [] in parameters is literally pointer syntax. Indices start at 0 and run to n-1; writing past n-1 corrupts neighbouring memory with no complaint from the compiler.'},
      {h: 'Bounds discipline', body: 'C does not check bounds. The library function strlen, the compiler and senior teammates are all depending on you to stay in range. Patterns that help: always carry (pointer, length) pairs; iterate i < n with the n you received, not with scanf guesses; use sizeof(arr)/sizeof(arr[0]) for stack arrays inside the same function (never on a decayed pointer); prefer sentinel-based iteration only when the sentinel is truly guaranteed.'},
      {h: 'Initializing and copying', body: 'int a[5] = {0} zeroes all elements; char greeting[] = "hi" creates 3 bytes (h, i, \\0). Copying arrays is element-wise or with memcpy(dst, src, n); assignment a = b does not compile for arrays. When a function fills the caller\'s array, pass both the array and its capacity, and document which one is the limit. That single habit eliminates most buffer overflows in real C code.'}
    ],
    exercises: [
      'Fill an int array of 10 elements with the squares 0..81 using a loop; print them with indices using %2d formatting.',
      'Write int sum(const int *arr, size_t n) and call it on a stack array.',
      'Deliberately write one element past the end, rebuild with -fsanitize=address, and read the report.'
    ]
  },
  {
    sections: [
      {h: 'Strings are char arrays with \\0', body: 'C has no string type. A string is an array of char terminated by the null character \\0. "hello" occupies 6 bytes. strlen counts up to the terminator; strcmp compares lexicographically and returns 0 when equal; strcpy copies, strcat appends. Every one of these relies on the terminator being present and the destination buffer being big enough — sprintf into an undersized buffer is the classic overflow.'},
      {h: 'Safe patterns with string.h', body: 'Prefer strncpy/strncat with explicit sizes, snprintf over sprintf, and always size destinations with the room for the terminator: char buf[64]; snprintf(buf, sizeof buf, "%s %s", a, b). Check return values: strlen, snprintf return counts (snprintf returns what would have been written). If you cannot guarantee the buffer size, use dynamic allocation with malloc(strlen(src) + 1).'},
      {h: 'Build a small program', body: 'Combine arrays, pointers and strings: read a name with fgets(buf, sizeof buf, stdin), strip the newline, print greeting with snprintf into a second buffer, then strlen it. This exercises the real workflow of C I/O with correct sizing. This is the level of care expected in production C; it is tedious at first and becomes automatic.'}
    ],
    exercises: [
      'Write a program that reads a word with fgets, prints its length strlen, and prints it uppercased.',
      'Compare two strings with strcmp and print which comes first alphabetically; print 0 for equal inputs.',
      'Create char dest[8] and safely copy a longer source with strncpy; show what happens to termination and fix it.'
    ]
  }
];
lessonMaterial.web = [
  {
    sections: [
      {h: 'The three languages of the web', body: 'Every web page is built from three layers. HTML defines structure and meaning: headings, paragraphs, lists, links, forms. CSS defines presentation: colors, type, layout, motion. JavaScript defines behavior: validation, animation, data loading. Browsers are forgiving by design — they guess at broken markup — so sloppy HTML still renders, which is exactly how millions of inaccessible pages happen. Discipline in the markup layer pays off in accessibility, SEO and maintainability forever.'},
      {h: 'Document structure', body: 'A page starts with <!doctype html>, then <html lang="bn"> or "en", <head> (metadata: charset, viewport, title, description, stylesheet links) and <body> (visible content). Headings h1 through h6 are outline markers, not font sizes; use one h1 per page and nest logically. Lists <ul>/<ol>/<li> mark actual lists. Paragraphs <p>. Links <a href="URL">. Every visible thing should be an element with the right meaning — that is semantic HTML.'},
      {h: 'Your first page end to end', body: 'Write a minimal page: DOCTYPE, head with meta charset and title, body with one h1, one paragraph, one list and one link. Open it from disk in the browser (no server needed), view source, and use the DevTools Element inspector to see the parsed DOM. That loop — write, reload, inspect — is the web development equivalent of a REPL and will serve you for years.'}
    ],
    exercises: [
      'Create index.html with a proper head (charset, viewport, title) and a body containing h1, two paragraphs, a list and a link.',
      'Open the page in DevTools and find where your paragraph lives in the Elements tree; note the parent tag names.',
      'Break the nesting (close elements in the wrong order), reload, and observe how the browser repairs it.'
    ]
  },
  {
    sections: [
      {h: 'How CSS attaches to HTML', body: 'Three ways: inline (style attribute — avoid except for one-off testing), internal (<style> in head), external (a .css file linked with <link rel="stylesheet" href="styles.css">). External wins for any real project. A rule is a selector plus a declaration block: .card { padding: 1rem; border-radius: 8px; }. The cascade resolves conflicts by origin, specificity and order; specificity climbs from element (0,0,1) to class (0,1,0) to id (1,0,0) to inline styles.'},
      {h: 'The properties you meet first', body: 'Color and background-color; font-family, font-size, font-weight, line-height; margin (outside space), padding (inside space), border; width/max-width. box-sizing: border-box makes width include padding and border — set it once, globally, and stop fighting the box model. Colors as hex, rgb, hsl or named values; contrast matters, aim for WCAG AA (4.5:1 for normal text).'},
      {h: 'DevTools is a live laboratory', body: 'In DevTools Elements, the Styles panel shows every matched rule and crossed-out losers; edit values live and watch the page change. The Computed tab shows final values after inheritance and cascade. Copy a selector from Styles when you cannot guess the right one in your stylesheet. Learn this panel before you memorize selectors; it answers "why is this blue?" in seconds.'}
    ],
    exercises: [
      'Create styles.css, link it, and give your page a max-width, centered text column and a readable line-height.',
      'Style all h2 elements with a color and a bottom border; style one element with a class and compare specificity.',
      'Use box-sizing: border-box and verify two boxes with width: 50% + padding sit side by side without overflow.'
    ]
  },
  {
    sections: [
      {h: 'Flexbox for one-dimensional layouts', body: 'display: flex on a container makes its children flex items. justify-content distributes them along the main axis (space-between, center, flex-start); align-items aligns them across it (center for vertical centering, the classic fix for "I can\'t center vertically"). gap adds gutters without margins. flex-direction: column switches axes; flex-wrap: wrap lets items flow to the next line; flex: 1 1 200px makes items grow and shrink with a sensible minimum.'},
      {h: 'Grid for two dimensions', body: 'display: grid on a container plus grid-template-columns: repeat(3, 1fr) creates equal columns; gap controls gutters. auto-fill with minmax(200px, 1fr) gives responsive card grids with no media queries. Grid is for arranging the page regions; flexbox is for arranging items within a region. They compose: a grid of cards, each card a flex column.'},
      {h: 'Responsive design with mobile first', body: 'Design for the smallest screen first, then add complexity with min-width media queries: @media (min-width: 720px) { ... }. Use relative units: rem for type (respects user settings), %/fr for widths, clamp() for fluid type (font-size: clamp(1.1rem, 1rem + 1vw, 1.6rem)). Images: max-width: 100%; height: auto. Test at 360px, 768px and 1280px. The viewport meta tag (width=device-width, initial-scale=1) is mandatory, always.'}
    ],
    exercises: [
      'Build a three-column card grid that collapses to one column under 720px using grid and one media query.',
      'Center a button horizontally and vertically inside a full-height hero using flexbox.',
      'Refactor one fixed-px layout into rem and clamp(); verify it at 360px and 1440px.'
    ]
  },
  {
    sections: [
      {h: 'Semantics over divs', body: 'header, nav, main, article, section, aside, footer carry meaning that div does not. Screen readers announce landmarks so users can jump straight to main. Search engines use the same signals to understand your page. Headings outline the document; lists list; buttons do actions; links go places. If you are pressing a div with a click handler, you built a button out of a div — replace it.'},
      {h: 'Accessibility essentials', body: 'Every image gets meaningful alt text or alt="" if decorative. Form inputs get <label for="id">. Color contrast ≥ 4.5:1. Focus must be visible: never remove outline without replacing it; test Tab flow with keyboard only. Interactive elements must be reachable and operable without a mouse. lang attribute on <html> and on foreign-language passages. These are not extras; they are the price of a public website.'},
      {h: 'A semantic skeleton to memorize', body: '<header> brand + nav </header>; <main> with exactly one <h1>; <article> for self-contained content; <section> for thematic groups with their own headings; <aside> for tangents; <footer> with contact and legal. Inside, prefer <h2>/<h3> hierarchy, <p>, <ul>, <blockquote cite="...">, <time datetime="2026-12-04">. Valid HTML (validator.w3.org) and a keyboard walkthrough cost minutes and buy years of correctness.'}
    ],
    exercises: [
      'Take a page built only with divs and rewrite it with header, nav, main, article, footer.',
      'Add alt text audit: list every img on your page and write proper alt attributes (or empty for decorative).',
      'Unplug the mouse and complete a form and a navigation using Tab, Shift+Tab and Enter only.'
    ]
  },
  {
    sections: [
      {h: 'Forms are the user input pipeline', body: 'A form wraps inputs and knows how to submit them: <form action="/submit" method="post">. method=post sends in the body (use for anything sensitive); get puts fields in the URL (good for search). Always pair inputs with labels; associate via for/id or by nesting. Common types: text, email, password, number, date, checkbox, radio, select, textarea, range, color. type=email and required give free browser validation before any server sees the data.'},
      {h: 'Names, values and validation', body: 'The name attribute is the key in the submitted data — no name, no data. value is the current content. required, minlength, maxlength, min, max, pattern enforce rules natively; invalid submissions are blocked by the browser with localized messages. For anything custom, use constraint validation API (setCustomValidity, checkValidity) before resort to libraries. Server-side validation is still mandatory; client validation is UX, not security.'},
      {h: 'Accessible and honest forms', body: 'Group related radios/checkboxes with <fieldset> and <legend>. Associate error messages with aria-describedby so screen readers announce them. Never convey state by color alone. Disable submit buttons during async submission and show a status message with role=status. Keep autocomplete attributes honest (autocomplete="email"). A good form is a conversation: clear labels, immediate feedback, no surprises, and data the server can trust only after it re-checks everything.'}
    ],
    exercises: [
      'Build a signup form: name (required), email (type=email, required), age (number, min 1, max 120), favorite language (select), and a submit button.',
      'Add a checkbox "I agree to the terms" with required, wrap the radio group in a fieldset with a legend, and test keyboard navigation.',
      'Trigger the browser\'s built-in validation errors on purpose and screenshot two of them; describe what each message tells the user.'
    ]
  }
];
lessonMaterial.javascript = [
  {
    sections: [
      {h: 'JavaScript in sixty seconds', body: 'JavaScript is the only language natively understood by browsers: it adds interactivity to every website. It also runs on servers (Node.js), in apps and in databases. It is dynamically typed, prototype-based (classes are sugar over prototypes) and single-threaded with an event loop for concurrency. Its warts (type coercion, == vs ===) are documented traps; learn them once and move on.'},
      {h: 'Where the code lives', body: 'Inside HTML you can write <script>inline</script>, but production code lives in external files loaded with defer: <script src="app.js" defer></script> — defer downloads in parallel and executes after parsing, so your elements exist when the script touches them. You can also type directly into the DevTools console for quick experiments; the console is the fastest loop for learning.'},
      {h: 'const, let, and the death of var', body: 'const declares a binding that cannot be reassigned — use it by default. let declares a changeable binding; use it when reassignment is required (counters). var is function-scoped and hoisted with undefined, source of decades of bugs; modern code does not use it. Note const does not freeze the value: const arr = []; arr.push(1) is legal. Reassignment is what is forbidden.'}
    ],
    exercises: [
      'Create app.js, link it with defer, and log "Hello from JavaScript" — check the console output.',
      'Write const pi = 3.14159 and try reassigning it; read the TypeError, then declare a let you reassign legitimately.',
      'In the console, compute 2 ** 10, "5" * 2 and "5" + 2; explain each result in one sentence.'
    ]
  },
  {
    sections: [
      {h: 'Functions are values', body: 'Functions in JavaScript are first-class values: you can store them in variables (const add = (a, b) => a + b), pass them to other functions (setTimeout(fn, 1000)), and return them. Arrow functions are concise and do not bind this; classic function declarations do. Prefer const with arrows for callbacks and function declarations for top-level APIs where hoisting helps readability.'},
      {h: 'Conditions and equality traps', body: 'if/else if/else mirror other languages. The critical habit: always use === and !== (strict, no coercion). "5" == 5 is true, which is almost never what you want. Falsy values: false, 0, "", null, undefined, NaN. Everything else is truthy — including "0" and [] (an empty array is truthy!), two of the most counter-intuitive facts for newcomers. When unsure, be explicit: if (items.length > 0).'},
      {h: 'Truthy-falsy in practice', body: 'Guard clauses make nested code flat: function greet(user) { if (!user) return "anonymous"; if (!user.name) return "unnamed"; return `Hello ${user.name}`; }. Short-circuit evaluation gives clean defaults: const display = user?.name ?? "guest"; — optional chaining survives missing intermediate objects, nullish coalescing (??) only replaces null/undefined, unlike || which also replaces 0 and "".'}
    ],
    exercises: [
      'Write isEven = n => n % 2 === 0; use it in a loop printing even numbers 2..20.',
      'Rewrite a nested if/else into flat guard clauses in your own code.',
      'Explain the outputs of [5 == "5", 5 === "5", Boolean("0"), [] == false] by running and reasoning each one.'
    ]
  },
  {
    sections: [
      {h: 'The DOM: your page as a tree', body: 'The browser parses HTML into the DOM, a tree of node objects. JavaScript reads and rewrites it: document.querySelector(".menu") finds the first match by CSS selector; querySelectorAll returns all matches. textContent sets plain text (safe); innerHTML parses HTML (powerful but injectable — never put unsanitized user input into innerHTML). setAttribute, classList.add/toggle/remove and style.* change the presentation layer.'},
      {h: 'Events are the pulse of interactivity', body: 'element.addEventListener("click", handler) registers interest. The handler receives an event object with target (the element), type and often specifics (event.key for keyboard). Events bubble: a click on a button also reaches its parent — which is why one listener on a list can serve every item (event delegation). preventDefault() cancels default behavior like form submission or following a link.'},
      {h: 'A worked example', body: 'Button toggles dark mode: document.querySelector("#toggle").addEventListener("click", () => document.body.classList.toggle("dark")). Counter: let count = 0; a span shows count; click handler increments and writes span.textContent = count. Three lines of logic beat fifty in jQuery in 2010; express it plainly and say no to premature abstraction until repetition hurts.'}
    ],
    exercises: [
      'Add a button that toggles a "highlight" class on a paragraph, with the class changing color/background in CSS.',
      'Build a character counter: a textarea and a live "n / 280" label.',
      'Implement one delegated click listener on a <ul> that logs which <li> was clicked.'
    ]
  },
  {
    sections: [
      {h: 'Arrays are the workhorse', body: 'const list = [1, 2, 3]; — indices from 0, length tracked automatically. push/pop operate at the end; unshift/shift at the front; splice(start, deleteCount, ...insert) edits anywhere; slice(start, end) copies a span; includes checks membership; indexOf finds position; concat/spread merge; join(", ") stringifies. for...of iterates values; entries() gives [index, value].'},
      {h: 'Iteration you will write daily', body: 'map transforms: prices.map(p => p * 1.1) builds a new array. filter selects: items.filter(i => i.inStock). reduce aggregates: nums.reduce((sum, n) => sum + n, 0). forEach is map without results (side effects). Chaining them reads like a pipeline. These return new arrays; mutate in place with sort/reverse only after copying ([...arr].sort()) because they reorder the original.'},
      {h: 'Choose the right tool', body: 'If you need indices and values, entries(). If the array grows/shrinks at the end only, use push/pop. If you need a numeric-keyed lookup, consider a Map. Arrays are fine up to thousands of items; beyond that, ask whether you need a different data structure. Prefer const declarations with arrow callbacks; keep callbacks small; name complicated predicates instead of nesting ternaries.'}
    ],
    exercises: [
      'Given scores = [45, 82, 90, 60, 73], compute the average with reduce, and a list of scores >= 70 with filter.',
      'Transform names = ["ada", "grace"] to capitalized with map, then join into "Ada, Grace".',
      'Sort a copy of nums ascending and descending; verify the original order is unchanged.'
    ]
  },
  {
    sections: [
      {h: 'Objects model entities', body: 'const user = { name: "Ada", age: 36, isAdmin: false }; — literal syntax, keys as strings under the hood. Read with user.name or user["name"] (dynamic keys). Add or replace with assignment; delete with delete user.age. Object.keys/values/entries give iteration. Spread clones and merges: const updated = { ...user, age: 37 }. Destructuring extracts: const { name, age } = user; — the idiomatic way to pull fields apart.'},
      {h: 'Methods and this', body: 'Functions inside an object are methods; their this binds to the object when called as user.greet() but is undefined in strict mode when the method is detached. Arrow functions do not bind this at all — perfect for callbacks, wrong for methods needing dynamic this. Modern style prefers closures and plain data: users with behavior become factory functions or classes depending on the design need.'},
      {h: 'Objects everywhere', body: 'JSON — JavaScript Object Notation — is literally JavaScript object syntax serialized: JSON.parse reads it from a response, JSON.stringify writes it. Every API you call speaks JSON; fluency with object manipulation is the real prerequisite for web work. Keep objects flat when you can; nest only when the shape has real structure (order: { items: [...] }); never reuse one object for two unrelated records.'}
    ],
    exercises: [
      'Create three person objects in an array; filter adults; map to "Name (age)" strings; join with newlines.',
      'Write clone = { ...original, updatedAt: Date.now() } and prove the original lacks the new key.',
      'Parse the string \'{"course":"JS","lessons":5}\' with JSON.parse and print course and lessons + 3.'
    ]
  }
];
lessonMaterial.cs = [
  {
    sections: [
      {h: 'What an algorithm is', body: 'An algorithm is a finite, unambiguous sequence of steps that transforms an input into an output. Washing dishes is an algorithm; so is binary search. Computer science studies which algorithms exist, how fast they run and how much memory they need. Before coding, write down: input, expected output, edge cases, and the smallest example that exercises them. That habit prevents more bugs than any debugger.'},
      {h: 'Stepwise refinement', body: 'Start coarse: "find the largest number in a list". Refine: look at each item; keep the biggest seen so far; start with the first item as current best; at the end, it is the answer. Refine again into code. This discipline — decompose until steps are mechanical — scales to huge systems. Never start from syntax; start from the problem.'},
      {h: 'Correctness before cleverness', body: 'A correct program solves the stated problem on all legal inputs. Beginners often write code that works on the two examples they tried. Ask: what if the list is empty? All equal? Negative? Huge? One element? A function that passes 100 random tests may still be wrong on the boundaries you never generated. Truth tables and tiny exhaustive cases beat vague confidence.'}
    ],
    exercises: [
      'Write step-by-step instructions (in English, no code) for checking whether a 4-digit year is a leap year, then translate to code.',
      'List three edge cases for "find the average of a list of numbers" and verify your program handles each.',
      'Explain the difference between an algorithm and a program in two sentences.'
    ]
  },
  {
    sections: [
      {h: 'The core four', body: 'Arrays (contiguous, index by number, O(1) access) — the default for ordered data. Linked lists (nodes pointing to nodes, O(1) insert at known position, O(n) search) — building blocks for stacks/queues. Stacks (LIFO: last in, first out; push/pop) — undo systems, expression parsing, DFS. Queues (FIFO: first in, first out; enqueue/dequeue) — task processing, BFS, rate limiting. Trees and hash tables extend the family; you will meet them in depth later.'},
      {h: 'Choosing by operation cost', body: 'Ask: what do I do most? Look up by key (hash map), take from the front (queue/deque), undo the last action (stack), keep items sorted with fast search (balanced tree; or sort once + binary search), iterate in order (array). Naming the dominant operation tells you the structure; memorizing structures without that lens is trivia, not skill.'},
      {h: 'Implementation sketches you should be able to write', body: 'Stack on a Python list: append to push, pop to pop. Queue with deque: append on the right, popleft on the left. Node for a linked list: class Node { constructor(value){ this.value = value; this.next = null; } } — walk with while (current) current = current.next;. Build each once by hand; library containers become comprehensible the moment you see the wheel underneath.'}
    ],
    exercises: [
      'Implement a stack with push, pop, peek and isEmpty in any language; use it to reverse the string "stressed".',
      'Implement a queue with enqueue and dequeue; simulate a printer queue with five jobs.',
      'Given a choice of array vs linked list for (a) random index access, (b) frequent front insertions, pick and justify each.'
    ]
  },
  {
    sections: [
      {h: 'Big-O in one paragraph', body: 'Big-O describes how running time grows as input grows, ignoring constants and small inputs: O(1) constant, O(log n) logarithmic (binary search), O(n) linear, O(n log n) good sorts, O(n^2) naive nested loops, O(2^n) branching recursion. It answers "will this fall over at 10,000 items or at 10 million?" — the single most important question before choosing an approach.'},
      {h: 'Testing your understanding', body: 'A single loop is O(n). Nested loops over the same data are O(n^2). Halving each step (binary search, building a balanced tree) is O(log n). Sorting comparison-based is O(n log n) minimum in the worst case — which is why avoid O(n^2) sorts (bubble, selection) on large data. Duplicate-dominated workloads may justify hashing (O(1) average) over sorting.'},
      {h: 'Testing as a habit', body: 'Testing is proving behavior on chosen inputs. Unit tests pin small behaviors (add(2,3) === 5); edge-case tests pin boundaries (empty, one item, negative, huge); property tests generate random inputs and check invariants (sorted output is ordered; reversing twice restores input). Write the test before fixing a bug: red first, then green. A test suite is the cheapest design reviewer you will ever get.'}
    ],
    exercises: [
      'Classify the complexity of: linear search, binary search, bubble sort, and a double sum loop over n items.',
      'Write five unit tests for a reverseString(str) function, including unicode and empty string.',
      'Measure time for n = 1000, 2000, 4000 on a quadratic loop and confirm it quadruples; compute the ratio.'
    ]
  },
  {
    sections: [
      {h: 'Linear search, honestly', body: 'Check each element until found or finished: O(n) worst case, O(1) best case. It is the right default for small or unsorted data and the baseline every other search must beat. Write it once: index = -1; for (let i = 0; i < arr.length; i++) if (arr[i] === target) { index = i; break; } — returning -1 as "not found" mirrors how C libraries signal absence.'},
      {h: 'Binary search on sorted data', body: 'On a sorted array, compare the middle element; discard the half that cannot contain the target; repeat. O(log n): 1,000,000 items need at most 20 comparisons. Requirements: sorted order and O(1) index access (arrays, not linked lists). The fiddly part is the loop invariant: keep low/high so the answer is always in [low, high], use mid = low + Math.floor((high - low) / 2) to avoid overflow, and stop when low > high.'},
      {h: 'Off-by-one, the eternal enemy', body: 'Choose one correct template and reuse it. Inclusive bounds: while (low <= high) with mid recomputed and high = mid - 1 / low = mid + 1. Exclusive: while (low < high) with high = mid. Mixing them creates infinite loops or skipped elements. Verify on tiny arrays by hand ([1], [1,2], [1,2,3]) before trusting it on big ones; then test boundaries (first element, last element, absent target).'}
    ],
    exercises: [
      'Implement binary search over [1, 3, 5, 7, 9, 11, 13, 15] for targets 7, 1, 16; trace each comparison.',
      'Explain why binary search fails on an unsorted array; demonstrate on a shuffled array.',
      'Instrument both searches with a comparison counter and compare counts at n = 1024.'
    ]
  },
  {
    sections: [
      {h: 'Stack behavior and why it matters', body: 'A stack is LIFO: push adds to the top, pop removes from the top, peek looks without removing. Every computer uses a stack for function calls (the call stack) — local variables and return addresses live there, which is why runaway recursion crashes with "stack overflow". Stacks also implement undo, browser history (kind of — that one has two stacks), balanced-parenthesis checking and expression evaluation.'},
      {h: 'Balanced parentheses with a stack', body: 'Walk the string; push opening brackets; on a closing bracket, pop and check the types match; at the end, the stack must be empty. Mismatches and leftovers mean unbalanced input. The same pattern validates nested tags and nested function calls. Time O(n), space O(depth) — elegant because the structure mirrors the data\'s nesting.'},
      {h: 'Stacks vs recursion', body: 'Any recursive algorithm can be rewritten with an explicit stack: push the initial state; while not empty, pop, process, push successors. Compilers turn recursion into jumps; you turn it into a while loop when recursion depth is unpredictable. DFS on trees, backtracking (sudoku, maze), and parsing all follow this shape. Recognizing the stack pattern is a superpower in competitive programming and debugging parsers.'}
    ],
    exercises: [
      'Implement a Stack class (or closures) with push/pop/peek/isEmpty and use it to reverse a list of tokens.',
      'Write isBalanced(s) checking (), [], {} nesting and test on five strings including tricky ones.',
      'Simulate the call stack by hand for factorial(4): write each frame with parameters and return values.'
    ]
  }
];
lessonMaterial.go = [
  {
    sections: [
      {h: 'The pitch for Go', body: 'Go is a statically typed, compiled language designed at Google for servers: fast builds, simple dependencies, excellent concurrency support, first-class tooling (gofmt, go vet, go test). It deliberately omits features (no inheritance, no generics until 1.18, tiny standard library surface you learn in a week) to keep codebases readable by teams. The payoff: huge systems that any team member can edit confidently.'},
      {h: 'The toolchain lifecycle', body: 'Install Go; go mod init example.com/hello creates a module; go run ./... compiles and runs; go build produces a static binary; go test ./... runs tests; go vet statically checks; gofmt rewrites to canonical style — there is one official style, no debates. The module system pins dependencies in go.mod/go.sum; no global installs, no dependency hell.'},
      {h: 'Hello, decoded', body: 'package main declares an executable program (not a library). import "fmt" brings in formatted I/O. func main() is the entry point. fmt.Println writes a line. Semicolons are inserted by the lexer at newlines — you never type them. Exported names are Capitalized; lowercase names are package-private. That single case rule is the whole visibility model — simple and enforced by the compiler.'}
    ],
    exercises: [
      'Install Go, create a module, and print your name with fmt.Println; run with go run.',
      'Break the program (remove an import, misuse a type) and read the compiler messages; restore it.',
      'Write a second file in the same package with an unexported helper and call it from main; verify lowercase = private.'
    ]
  },
  {
    sections: [
      {h: 'var, short declarations and constants', body: 'var count int = 0; or count := 0; — := infers and declares in one stroke, valid only inside functions. Package-level state needs var. const pi = 3.14159 — constants are typed or untyped and evaluated at compile time; iota generates enumerated constants (const ( A = iota; B; C )) yielding 0, 1, 2. Zero values are the rule: int 0, float 0.0, string "", bool false, pointers nil — no uninitialized garbage.'},
      {h: 'Functions and multiple returns', body: 'func add(a int, b int) int { return a + b } — consecutive same types collapse: (a, b int). Multiple return values are idiomatic: (result, err). Named return values document and allow naked return: func divide(a, b float64) (q float64, err error) {...}. Defer schedules cleanup: defer f.Close() runs at function exit — indispensable for files and locks.'},
      {h: 'Zero value craftsmanship', body: 'Designing structs so their zero value is useful is idiomatic Go: bytes.Buffer works empty; sync.Mutex is usable at declaration. This eliminates constructor ceremony for most types; constructors exist only for validation or defaults that differ from zero. When a type needs initialization, provide NewThing() and document it.'}
    ],
    exercises: [
      'Write min and max functions for ints and call them on three pairs of values.',
      'Write a function swap(a, b int) (int, int) returning them in reverse; demonstrate with short declarations.',
      'Define a const block with iota for weekdays starting at Monday=1 and print Thursday.'
    ]
  },
  {
    sections: [
      {h: 'One loop to rule them', body: 'Go has exactly one loop keyword, for. Three forms: C-style for i := 0; i < n; i++; conditional for for sum < 100; and infinite for for { ... } (use break to exit). No while, no do-while — one construct masters all cases. range iterates arrays, slices, maps, strings (by rune) and channels: for i, v := range items {...}.'},
      {h: 'Slices: views onto arrays', body: 'Slices are (pointer, length, capacity) triples over a backing array. s := []int{1,2,3}; s = append(s, 4) may reallocate. a[1:3] shares memory — mutating a slice element mutates the backing array; copy(dst, src) clones. len is current length; cap is capacity before the next reallocation. nil slices are valid and appendable — idiom for "no items yet".'},
      {h: 'Close enough is not good enough for ranges', body: 'Iterating a map with range yields keys in random order by design — never depend on order. Deleting from a map during range is safe. For large slices avoid append-in-loop without preallocating: make([]T, 0, expected). String iteration with range decodes UTF-8 runes, so s[i] indexes bytes, s[i] with range gives runes — know which you want when manipulating text.'}
    ],
    exercises: [
      'Sum 1..100 with a C-style for loop and with a conditional for loop; confirm 5050.',
      'Build a slice of the even numbers 2..50 with append; print it and its len/cap.',
      'Iterate a map of three countries to capitals printing each pair; run twice and note the order changes.'
    ]
  },
  {
    sections: [
      {h: 'Maps with safe lookup', body: 'm := map[string]int{}; m["a"] = 1; v := m["missing"] gives the zero value — silent misses cause real bugs. The comma-ok form distinguishes: v, ok := m["k"]; if !ok { ... }. delete(m, "k") removes. Maps are not safe for concurrent write without a mutex or sync.Map. Iteration order is randomized; sort keys when output order matters.'},
      {h: 'Building lookup tables', body: 'Default patterns: word counts (c, ok := counts[w]; counts[w] = c + 1), deduplication (seen := map[string]bool{}), grouping (groups[key] = append(groups[key], item)). Initialize with make(map[K]V, hint) when you know the rough size — avoids repeated rehashing. Keys must be comparable: strings, numbers, bools, pointers; slices and maps cannot be keys.'},
      {h: 'Designing with maps', body: 'Maps over structs of slices beats parallel arrays. For optional values in hot paths, a map is slower than slice indexing — switch when profiling says so. For JSON, map[string]interface{} works but typed structs are clearer and faster; decode JSON into structs whenever the shape is known.'}
    ],
    exercises: [
      'Count word frequencies in "the quick brown fox jumps over the lazy dog the"; print sorted output.',
      'Use comma-ok to look up three names in a map, printing "found"/"missing" for each.',
      'Group a slice of city structs {name, country} by country into map[string][]string.'
    ]
  },
  {
    sections: [
      {h: 'Errors are values, deal with them', body: 'Go functions return (T, error); nil error means success. if err != nil { return err } is the most-typed line in the language because ignoring errors is impossible by forgetfulness. errors.Is / errors.As compare and unwrap; fmt.Errorf("context: %w", err) wraps with a chain you can traverse later. No try/catch, no hidden control flow — errors live in the type system.'},
      {h: 'Designing error behavior', body: 'At the top of main, decide the policy: log and exit(1), or report to the user. Library code returns errors; it does not os.Exit (except unrecoverable programmer bugs via panic). Add context as the error travels: "open config: permission denied" beats bare "permission denied". Custom error types with fields carry structured details for programmatic handling.'},
      {h: 'When to panic', body: 'panic is for programmer mistakes (impossible state, failed invariants), not for expected failures like a missing file. Recovering via recover() inside a deferred function is rare — mostly for converting panics to errors at goroutine boundaries of servers. Rule of thumb: if a caller could reasonably retry or choose differently, return error; if nothing can be done, panic and let the process crash loudly.'}
    ],
    exercises: [
      'Write readFile(path string) (string, error) using os.ReadFile and %w-wrapped context; print the error for a missing file.',
      'Walk an error chain with errors.Unwrap or errors.As to extract a specific type.',
      'Replace a panic("unreachable") with a returned error and show the call-site change.'
    ]
  }
];
lessonMaterial.sql = [
  {
    sections: [
      {h: 'Think in tables', body: 'Relational databases store facts in tables: each row is one fact about one entity, each column is one attribute. A good table has a primary key (unique, never null) identifying each row. Normalization — splitting repeating groups into their own tables with keys — is how you avoid contradictions: one fact, one place, one truth. SQL is the language of asking (and changing) relational data; you describe what you want, not how to fetch it.'},
      {h: 'Your first tables', body: 'CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL, cohort INTEGER); — constraints enforce integrity at write time: NOT NULL, UNIQUE, CHECK (age >= 0), DEFAULT. INSERT INTO students (name, cohort) VALUES (\'Ada\', 2026); — text in single quotes. Every insert picks an id automatically with INTEGER PRIMARY KEY (rowid). Look at what you created with .schema in sqlite3 or the .tables/.schema commands in your tool of choice.'},
      {h: 'Why databases, not files', body: 'Files do not enforce types, uniqueness or relationships; concurrent writers corrupt them; "find all students from 2026 with average above 80" means writing a program each time. A database gives transactions (all-or-nothing groups of changes), constraints, indexes for speed, concurrent access and a standard language. Even a local SQLite file is a real database; production systems run PostgreSQL or similar with the same model.'}
    ],
    exercises: [
      'Create a courses table (id primary key, title text not null, minutes integer check >= 0) and insert five rows.',
      'Attempt two identical inserts of a unique column; read the constraint error; insert a legal duplicate instead.',
      'List the tables and the schema of your database using your tool\'s \'.schema\' equivalent.'
    ]
  },
  {
    sections: [
      {h: 'SELECT, distilled', body: 'SELECT column, ... FROM table WHERE condition ORDER BY column ASC|DESC LIMIT n; — pick columns, name rows to keep, order and cap them. SELECT * is convenient for exploring but fragile in scripts and wasteful over the wire. WHERE operators: =, !=, <, <=, >, >=, BETWEEN a AND b, IN (list), LIKE pattern (% any run, _ one char), IS NULL (never = NULL; NULL means unknown, not empty).'},
      {h: 'Composing queries deliberately', body: 'Build queries in stages: FROM (which rows exist), WHERE (rows you care about), SELECT (which columns), ORDER BY (how to present), LIMIT (how many). Test the WHERE clause alone first. Use EXPLAIN (or the query plan) when a query seems slow — it tells you whether indexes were used or a full scan happened. Naming: put the simplest columns first in SELECT for readability; align conditions logically and parenthesize mixed AND/OR.'},
      {h: 'NULL, the three-valued logic', body: 'NULL is not 0, not "" and not false; any comparison with NULL yields UNKNOWN, and WHERE keeps only TRUE. So WHERE col = NULL never matches; use IS NULL. COUNT(col) skips NULLs; COUNT(*) counts rows. COALESCE(col, fallback) substitutes a default. Excluding NULLs or handling them explicitly is part of query correctness, not an edge case.'}
    ],
    exercises: [
      'Insert six students; select name and cohort ordered by cohort desc with a limit of 3.',
      'Select students whose name starts with "A" and whose cohort is in (2025, 2026).',
      'Demonstrate NULL behavior: insert a student with NULL cohort and show = NULL vs IS NULL results.'
    ]
  },
  {
    sections: [
      {h: 'UPDATE and DELETE are dangerous tools', body: 'UPDATE table SET col = x WHERE condition; — the WHERE clause decides which rows change; without it, every row changes. DELETE FROM table WHERE condition; — same story. Databases have no undo button. The professional workflow: SELECT the candidate rows with the exact same WHERE first, eyeball them, then run the UPDATE/DELETE. Wrap multi-step changes in BEGIN; ... COMMIT; and ROLLBACK if anything looks wrong.'},
      {h: 'Transactions change everything', body: 'A transaction groups statements so they all succeed or all fail: BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; UPDATE accounts SET balance = balance + 100 WHERE id = 2; COMMIT; — run half and crash, and the database undoes it on recovery. Isolation levels control how concurrent transactions see each other\'s uncommitted work; SQLite\'s default is serializable for writes. Use transactions for anything involving more than one statement or dependent reads.'},
      {h: 'Constraints as guardrails', body: 'NOT NULL and CHECK catch absurd data at write time; UNIQUE stops duplicates; foreign keys STOP orphans (REFERENCES courses(id)); DEFAULT supplies values. Deferrable constraints postpone checks to transaction end. Design tables so bad data cannot exist, not so you can clean it later — integrity enforced by the database survives buggy application code.'}
    ],
    exercises: [
      'Select the rows you would change, then UPDATE only those rows; verify by re-selecting.',
      'BEGIN a transaction, DELETE some rows, SELECT to confirm, then ROLLBACK; show the rows are back.',
      'Add a CHECK constraint (minutes >= 0) and prove it rejects a negative value.'
    ]
  },
  {
    sections: [
      {h: 'Aggregates collapse rows to answers', body: 'COUNT(*) counts rows; COUNT(col) skips NULLs; SUM, AVG, MIN, MAX compute over groups. GROUP BY cohort turns "monthly spending per cohort" from a program into one line: SELECT cohort, AVG(quiz_score) FROM students GROUP BY cohort; — every output column is either an aggregate or a GROUP BY key; anything else is illegal in standard SQL. HAVING filters groups (after aggregation); WHERE filters rows (before).'},
      {h: 'Filtering groups with HAVING', body: 'WHERE runs before grouping, so it cannot reference aggregates; HAVING runs after: SELECT cohort, COUNT(*) AS n FROM students GROUP BY cohort HAVING COUNT(*) >= 5; — "cohorts of five or more". Combine: WHERE to narrow rows, GROUP BY, HAVING to narrow groups, ORDER BY to present, LIMIT to cap. Nesting: use a subquery or CTE (WITH ... AS) to filter on an aggregate without repeating it.'},
      {h: 'Reading query results like an analyst', body: 'Always alias aggregates (AS avg_score) — tools and humans read names, not expressions. sanity-check row counts: does GROUP BY produce fewer rows than the table? any NULL cohorts hiding in an ungrouped remainder? EXPLAIN the query if it slows down. And format SQL vertically; reviewers read it too. A well-formatted query is the difference between a 30-second review and a 30-minute archaeology dig.'}
    ],
    exercises: [
      'Compute per-cohort student counts and average quiz scores; find the top cohort with ORDER BY.',
      'Find all courses whose average rating is above 4.5 using HAVING.',
      'Use a CTE to rank cohorts by average score and return only the best.'
    ]
  },
  {
    sections: [
      {h: 'Joins reunite related tables', body: 'Data normalized into tables is joined at read time. INNER JOIN keeps only pairs that match in both tables: SELECT students.name, courses.title FROM enrollments INNER JOIN students ON enrollments.student_id = students.id INNER JOIN courses ON enrollments.course_id = courses.id; — ON states the relationship; the optimizer handles the rest. LEFT JOIN keeps every left row even without a match (right columns become NULL) — ideal for "everyone with their optional enrollments".'},
      {h: 'Choosing join types', body: 'INNER: both sides required (students with at least one enrollment). LEFT: all left rows (all students, zero or more enrollments). RIGHT: mirror of LEFT (usually rewritten as LEFT with swapped tables). FULL OUTER: all rows both sides (rare in SQLite; emulate with UNION of LEFT JOINs). CROSS JOIN: every combination — almost always a mistake unless you know you need a cartesian product. NATURAL JOIN: joins on same-named columns implicitly — avoid it; explicit ON survives schema changes.'},
      {h: 'Foreign keys make joins honest', body: 'REFERENCES students(id) ON DELETE CASCADE keeps enrollments consistent automatically; ON DELETE SET NULL preserves history with a hole marker; RESTRICT/NO ACTION blocks deletion of referenced rows. Enable PRAGMA foreign_keys = ON; in SQLite (off by default!). Multi-table schemas only stay truthful if every relationship is declared — otherwise joins lie silently.'}
    ],
    exercises: [
      'Create students, courses and enrollments tables with foreign keys; insert three students, two courses and five enrollments.',
      'Write the three-table JOIN listing each student with their course titles; include one student with no enrollment and switch between INNER and LEFT JOIN to compare.',
      'Enable foreign_keys pragma and attempt to insert an enrollment with a nonexistent student id; read the error.'
    ]
  }
];
lessonMaterial.git = [
  {
    sections: [
      {h: 'The problem Git solves', body: 'Without version control, collaboration means emailing zip files named project_final_v3_reallyfinal.zip. Git records every snapshot of your project as a commit: who, when, what and why. You can time-travel to any previous state, compare changes, branch to try ideas and merge work from many people. It is distributed — every clone is a full repository — so it works offline and lost laptops lose nothing once you pushed.'},
      {h: 'Your first repository', body: 'git init creates a repository in the current folder (a .git directory holds the history). git status tells you what changed — untracked, modified, staged. git add file stages changes for the next commit (staging is a curated selection, not everything you typed). git commit -m "message" records the snapshot. The message is a contract with future readers: say why, in the imperative mood — "Add retry to sync job", not "fixed stuff".'},
      {h: 'What Git actually stores', body: 'Commits are cryptographic snapshots (SHA-1 hashes) pointing to trees (folders) of blobs (file contents) plus parent commits. Branches are just movable pointers to commits; HEAD is the pointer to where you are. Nothing is ever overwritten: new commits get new hashes, and old ones stay reachable through history. That is why Git feels like a time machine, not like a file hoster.'}
    ],
    exercises: [
      'git init a folder, create a file, git add it, git commit -m, and read git log to see the hash.',
      'Modify the file, git status before and after staging, and observe the three areas (worktree, index, HEAD).',
      'Commit three separate small changes with three separate messages; then run git log --oneline and review.'
    ]
  },
  {
    sections: [
      {h: 'Anatomy of a good commit', body: 'A commit should be one logical change: a bug fix, a feature step, a rename. It should build (or at least be coherent) at its HEAD. The subject line: imperative, ≤ 72 chars, no period. Blank line. Body: why this change, what trade-offs, how tested. git commit -v shows the diff while you edit the message. git add -p stages hunk by hunk — the fastest way to split tangled work into clean commits.'},
      {h: 'The staging area is the superpower', body: 'Staging lets you commit partial progress: fix two bugs, stage one hunk at a time, make two clean commits. It enables git commit --amend to fix the last message or add a forgotten file before pushing. It is why Git workflows beat file-locking systems: precision beats volume. Practice git add -p until its y/n/s/e commands are muscle memory.'},
      {h: 'Undoing things, safely', body: 'Not committed yet: git restore file (or git restore --staged file to unstage). Committed locally, not pushed: git reset --soft HEAD~1 keeps changes staged; --mixed (default) keeps them unstaged; --hard discards — irreversible without reflog. Shared history: git revert <hash> makes a new commit that undoes the old one — always safe for pushed work. git reflog is the emergency undo for "I deleted my commit".'}
    ],
    exercises: [
      'Make two logically separate edits in one file; use git add -p to create two separate commits.',
      'Amend your last commit to extend the message body; verify with git log.',
      'Cause a mess (delete a file, wrong reset) and recover it using git reflog and git restore.'
    ]
  },
  {
    sections: [
      {h: 'Branches are cheap experiments', body: 'A branch is a movable pointer, so creating one costs nothing: git switch -c fix-login. Work on it, commit as usual; main stays untouched. When the work is ready, git switch main && git merge fix-login brings it in. If it was a dead end, discard the branch — no harm done. Trunk-based development: short-lived branches, frequent merges, always-green main.'},
      {h: 'Merging and conflicts', body: 'A fast-forward merge just moves the branch pointer; a three-way merge creates a merge commit when both sides moved. Conflicts happen when both sides edited the same lines: Git marks the file with <<<<<<< HEAD ... ======= ... >>>>>>> branch. Edit to keep the right content, git add, git commit. Conflicts are a normal part of collaboration, not an emergency; the fix is reading the code, not memorizing flags.'},
      {h: 'Remote collaboration', body: 'git clone copies a remote; git fetch downloads new objects without changing your work; git pull = fetch + merge (or rebase with --rebase); git push uploads your commits. Origin is the conventional name for your primary remote. Pull requests (GitHub/GitLab) are a review process on top of pushes: a branch, some commits, a discussion, then merge. Review early and small; reviewers drown in 2,000-line PRs.'}
    ],
    exercises: [
      'Create a branch add-readme, change the file, commit, switch back to main and merge.',
      'Manufacture a conflict on one line from two branches; resolve it manually; complete the merge.',
      'Push your branch to a practice GitHub repository and open a pull request describing the change.'
    ]
  },
  {
    sections: [
      {h: 'Reading history like a detective', body: 'git log --oneline --graph --decorate shows the shape of history; git log -p walks every diff; git log --follow -- file tracks a file across renames; git log -S "someString" finds commits where a string appeared or disappeared — the fastest way to answer "who introduced this line and in which release?". git blame line-by-line attributes each line; blame is for seeking context, not for policing people.'},
      {h: 'Diffs and ranges', body: 'git diff compares worktree to index; git diff HEAD to the last commit; git diff main..feature shows what a branch adds relative to main; git diff <a> <b> -- file limits to one file. Three-dot diff main...feature shows changes since the merge base — the fair comparison for review. Learn to read hunks (@@ -3,4 +3,6 @@); every serious review happens in this format.'},
      {h: 'Finding when behavior broke', body: 'git bisect binary-searches history: git bisect start; mark current as bad, a known-good commit as good; test each suggested commit (often automatically: git bisect run ./test.sh); blame the culprit in minutes across thousands of commits. For emergencies, stash (git stash; git stash pop) shelves work without committing. These tools are why Git remains the daily driver of every engineering team.'}
    ],
    exercises: [
      'Use git log --oneline --graph to draw your branch history as ASCII art.',
      'Find the commit that introduced a specific word with git log -S"word" -p.',
      'Run git bisect between a good and bad tag on any practice repository and report the first bad commit.'
    ]
  },
  {
    sections: [
      {h: 'Git config and hygiene', body: 'git config --global user.name/user.email identify your commits; git config core.editor sets your editor; git config alias.st status — aliases save thousands of keystrokes. Set init.defaultBranch main. Use .gitignore to exclude build artifacts and secrets; never commit credentials — once pushed, they are compromised, rotate them. git status in every muscle memory loop.'},
      {h: 'Rewriting history responsibly', body: 'git rebase main replays your commits on top of main for linear history; interactive rebase (git rebase -i) squashes, reorders, rewords — only before pushing. After pushing, rewriting rewrites other people\'s worlds; use merge or git revert instead. Golden rule: never rebase shared branches. Force-push (git push --force-with-lease) is a scalpel, not a hammer — only on your own unpushed-to-others work.'},
      {h: 'Tags, releases and safety nets', body: 'git tag v1.0.0 marks a release forever; push tags explicitly (git push origin v1.0.0). git reflog records every movement of HEAD and is the time machine\'s time machine: even after a destructive reset, reflog usually recovers the lost commits within weeks. Pair commits with frequent pushes: reflog + remote branches = outage-proof history.'}
    ],
    exercises: [
      'Configure your name, email and one alias; create .gitignore ignoring node_modules and *.log.',
      'Practice interactive rebase on three local commits: squash two, reword one.',
      'Create and push a v0.1.0 tag; then delete a branch by accident and restore it with reflog.'
    ]
  }
];
lessonMaterial.ai = [
  {
    sections: [
      {h: 'The three words everyone mixes up', body: 'Artificial intelligence is the broad ambition: machines doing tasks we associate with minds. Machine learning is the practical approach: instead of writing rules, you feed data to an algorithm that finds statistical patterns. Deep learning is ML with large neural networks and big data, responsible for the current wave of vision, language and generation systems. All of it is statistics plus computing, not thinking.'},
      {h: 'What a model actually learns', body: 'A model is a function with adjustable numbers (parameters) trained to minimize error on examples. Supervised learning: labeled pairs (email → spam/not spam). Unsupervised: structure without labels (clusters of customers). Reinforcement: rewards from an environment. Every claim like "the AI understands" reduces to: the model has adjusted millions of decimal numbers to match a training distribution — hence it interpolates brilliantly and extrapolates dangerously.'},
      {h: 'Where AI succeeds and fails', body: 'Succeeds: perception (speech, images), ranking, prediction on stable historical data, drafting and summarization. Fails: rare cases outside training data, causal reasoning (\'why\' questions), aligned objectives, and anything requiring accountability. The 2023-era rule still holds: treat outputs as confident drafts, not truth. Evaluation is the skill: measure error on data the model has never seen.'}
    ],
    exercises: [
      'For five products you use daily, classify each as rule-based software, ML, or not AI at all — justify one.',
      'Write the supervised learning loop in plain steps: data → train → evaluate → iterate.',
      'List two tasks you would never trust a model with alone; explain why.'
    ]
  },
  {
    sections: [
      {h: 'Splitting data honestly', body: 'Training set fits parameters; validation set tunes choices (model, settings); test set — touched once — estimates final performance. Leakage (e.g., preprocessing using test-set statistics) inflates scores; cross-validation averages folds for small data. Shuffling before splitting is mandatory for ordered time series you must split by time, not randomly. The test set is sacred: peeking turns your estimate into marketing.'},
      {h: 'Overfitting: memorizing instead of learning', body: 'Models too flexible memorize noise (high train score, low test score). Remedies: more data, simpler models, regularization (penalizing parameter size), dropout for networks, early stopping. Underfitting (high error everywhere) needs capacity or better features. The bias-variance trade-off: error from wrong assumptions vs error from sensitivity to data — your validation split measures both.'},
      {h: 'Baselines and ablations', body: 'Always compare to a dumb baseline: majority class, last-value, average. If your fancy model beats the baseline by 0.1%, it failed. Ablation studies remove one component at a time to prove it earns its complexity. Metrics with error bars and repeated seeds, not one lucky split. Good ML is mostly disciplined experiment design; the algorithm is 10% of the work.'}
    ],
    exercises: [
      'Simulate a dataset split: why is a 70/15/15 train/validation/test partition sensible here?',
      'Describe a leakage scenario with a housing price dataset and how to fix it.',
      'Define what "overfitting" would look like on a spam filter and one remedy for it.'
    ]
  },
  {
    sections: [
      {h: 'Bias is not just a fairness buzzword', body: 'Models amplify patterns in their data: if historical hiring data favored one group, the model reproduces it — often more aggressively, because it is optimizing exactly what you showed it. Biases hide in proxies (ZIP code as stand-in for race), in label definitions (\'productive\' defined narrowly), and in whose data was collected at all. Ask before deploying: who was missing from the training data?'},
      {h: 'Accountability and transparency', body: 'A responsible deployment knows: what data, what labels, what error rate on which subgroup, who reviews failures and how users appeal. In high-stakes areas (credit, medical, criminal), regulation (EU AI Act, sectoral rules) and professional codes demand documentation: model cards, data sheets, audit trails. "The model did it" is never an acceptable answer; a person owns the decision.'},
      {h: 'Practical guardrails', body: 'Human-in-the-loop for consequential actions; monitoring for drift; easy feedback channels for users who see errors; rollback plans; rate limits and refusal paths; privacy by design (minimize retention, pseudonymize). Red-team your own system before launch: what is the worst plausible misuse? Responsible AI is an engineering loop, not a manifesto — it lives in the incident log.'}
    ],
    exercises: [
      'Pick a real AI product and name one plausible bias source in its training data.',
      'Draft three questions a user should be able to ask about any deployed model, and where the answers should live.',
      'Design a small "model card" outline for a spam classifier.'
    ]
  },
  {
    sections: [
      {h: 'Accuracy lies; metrics tell the truth', body: 'With 99% legitimate email, a classifier that calls everything legitimate scores 99% accuracy — and is useless. Classification needs the full picture: the confusion matrix (TP, FP, TN, FN). Precision = TP/(TP+FP): when it says spam, how often is it right. Recall = TP/(TP+FN): how much spam it catches. F1 is their harmonic mean when you need one number.'},
      {h: 'Choosing the operating point', body: 'Spam filters favor precision (few false alarms); cancer screens favor recall (few misses). ROC curves trade TP rate vs FP rate across thresholds; precision-recall curves are more informative on imbalanced data. AUC summarizes ranking ability independent of threshold; but ship decisions at a specific, documented threshold, chosen on validation data, never on test.'},
      {h: 'Reading reports like an auditor', body: 'Demand per-class precision/recall, not just macro averages. Check calibration (do 80% confidence predictions happen 80% of the time?). Look for slice performance: one subgroup silently failing while global metrics glow green. Re-check after every retrain. Every number on the dashboard is a decision about whom the model fails and how loudly.'}
    ],
    exercises: [
      'Given TP=80, FP=10, FN=20, TN=890, compute precision, recall and F1; is the model acceptable for a spam filter?',
      'Explain which metric you prioritize for (a) credit fraud, (b) mammography triage, (c) movie recommendations.',
      'Describe how you would detect a subgroup with degraded recall in production.'
    ]
  },
  {
    sections: [
      {h: 'Hallucination: fluent fabrication', body: 'LLMs generate text by predicting likely continuations; plausibility is not truth. They invent citations, details and even plausible function names with absolute fluency. The failure mode is confident tone wrapped around fabricated content — users who do not verify propagate errors at scale. Architecture changes (retrieval-augmented generation, tool use, fine-tuning) reduce but never eliminate this.'},
      {h: 'Practical evaluation workflow', body: 'Build a golden set of inputs with known ideal answers (and acceptable variants) before deploying any prompt or fine-tune. Run it on every change; track pass rate and regressions. Score with rubrics: factuality, completeness, format compliance, refusal quality. Automate cheap checks in CI; keep expert human review for sampled outputs. Version everything: prompt, model, temperature, date.'},
      {h: 'Using LLMs responsibly today', body: 'Treat as an assistant: use for drafts, summaries, translations, code skeletons — with verification before consequence. Ground in retrieval when facts matter; cite sources explicitly in the answer. Teach users to check; log failures; give feedback with examples. The profession is shifting from "can I prompt it?" to "can I measure it?" — the second skill outranks the first.'}
    ],
    exercises: [
      'Write five evaluation questions for an LLM travel-itinerary assistant and note what a correct answer must contain.',
      'Take a model output with a citation and verify it; describe the failure if the citation is fabricated.',
      'Design a simple human-in-loop review loop for support-email drafts generated by an LLM.'
    ]
  }
];
