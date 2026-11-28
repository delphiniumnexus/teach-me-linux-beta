// Teach Me IT curriculum, original universal learning content. See lesson tuple schema in engine.js.
export default [
  [
    "computer",
    "Computer Fundamentals",
    "Computer Technology",
    "Understand the components, data and diagnostics of a computer.",
    [
      [
        "Inside a computer",
        "Match CPU, RAM, storage and peripherals to their functions.",
        "The CPU executes instructions, RAM holds working data while powered, and persistent storage retains files after shutdown. Input devices capture information; output devices display or play it. A slow computer is not automatically a slow CPU: measure the resource under pressure.",
        "A workstation has 8 GB RAM with 7.8 GB used and a mostly idle CPU. Opening another application causes heavy paging to storage. Inspect memory pressure before replacing a processor.",
        [
          "Which component temporarily holds a running program's working data?",
          "RAM",
          "SSD",
          "Monitor",
          "Think about volatile working memory."
        ],
        [
          [
            "A machine is powered off. Which component retains its saved document?",
            [
              "ssd",
              "storage",
              "persistent storage",
              "hdd"
            ]
          ],
          [
            "The CPU is idle but RAM is nearly full. Which resource should be investigated first?",
            [
              "ram",
              "memory"
            ]
          ]
        ],
        [
          "Which evidence best identifies a bottleneck?",
          "Measurements of resource utilization",
          "The computer's brand",
          "The color of its case",
          "Measure first; different symptoms can have different causes."
        ]
      ],
      [
        "Data, units and storage",
        "Distinguish bits, bytes, binary units and storage capacity.",
        "A bit is a binary digit, while a byte is eight bits. Decimal kilobytes are 1,000 bytes; kibibytes are 1,024 bytes. Filesystems organize named files on storage. A backup is a separate recoverable copy, not simply another filename on the same failing disk.",
        "A 2 MiB file contains 2 × 1,048,576 = 2,097,152 bytes. A 100 Mb/s link has a theoretical maximum of 12.5 MB/s before overhead.",
        [
          "How many bits are in three bytes?",
          "24",
          "3",
          "12",
          "Multiply the number of bytes by eight."
        ],
        [
          [
            "A file is 4 KiB. Enter its size in bytes.",
            [
              "4096"
            ]
          ],
          [
            "A connection is 80 Mb/s. Enter its theoretical MB/s before overhead.",
            [
              "10"
            ]
          ]
        ],
        [
          "Why is a second folder on the same disk insufficient as a disaster backup?",
          "The same disk failure can destroy both copies",
          "Folders cannot contain copies",
          "Backups must always be printed",
          "Independent failure domains make recovery more reliable."
        ]
      ],
      [
        "Troubleshoot a workstation",
        "Use evidence to isolate a hardware or software fault.",
        "A reproducible troubleshooting workflow is to identify symptoms, gather evidence, form a hypothesis, test one change, verify recovery and document the result. Stop and preserve data if a failing disk is suspected. Power off and unplug equipment before servicing internal hardware; follow manufacturer safety guidance.",
        "A monitor reports no signal. Verify its input selection and cable, then test with a known-good display or cable. If the same machine works on another display, the fault is narrowed without reinstalling software.",
        [
          "What is the next step after applying a targeted repair?",
          "Verify the original symptom is gone",
          "Change several other settings",
          "Close the ticket immediately",
          "A repair is not proven until you test it."
        ],
        [
          [
            "Two monitors work when connected to a known-good cable; both fail with the original cable. Identify the likely faulty item.",
            [
              "cable",
              "original cable",
              "display cable"
            ]
          ],
          [
            "Before replacing an internal component, disconnect the machine from what?",
            [
              "power",
              "power supply",
              "mains",
              "electricity"
            ]
          ]
        ],
        [
          "Why change one factor at a time?",
          "To attribute the observed result to a specific change",
          "To make the repair slower",
          "Because hardware cannot have multiple faults",
          "Controlled changes make cause and effect easier to distinguish."
        ]
      ]
    ]
  ],
  [
    "logic",
    "Programming Fundamentals",
    "Software Engineering",
    "Develop reusable computational thinking before learning a specific language.",
    [
      [
        "Algorithms and variables",
        "Describe a procedure and trace variable state.",
        "An algorithm is an ordered set of steps that transforms input into output. Variables name values; assignment changes stored state. Write clear steps, identify inputs and outputs, then test small cases including boundaries.",
        "Start total = 5. Add 3, then multiply by 2. The final total is 16, not 11, because each statement updates the current value.",
        [
          "What is the output after x = 4; x = x + 2?",
          "6",
          "4",
          "2",
          "Trace the assignments in order."
        ],
        [
          [
            "Start count = 7; subtract 2; multiply by 3. Enter the final count.",
            [
              "15"
            ]
          ],
          [
            "Name the type of value that is supplied to an algorithm before it runs.",
            [
              "input",
              "inputs"
            ]
          ]
        ],
        [
          "What is pseudocode useful for?",
          "Planning logic independently of a language's exact syntax",
          "Executing machine instructions directly",
          "Replacing all testing",
          "Pseudocode clarifies a solution before implementation."
        ]
      ],
      [
        "Decisions and Boolean logic",
        "Trace conditional branches with AND, OR and NOT.",
        "A condition evaluates to true or false. AND requires both operands to be true, OR at least one, and NOT reverses a Boolean. An if/else selects exactly one of its two branches. Boundary comparisons matter: greater-than excludes equality.",
        "An employee may enter only when active AND authorized. Active=true and authorized=false yields false; the entry must be denied.",
        [
          "A condition is x >= 10 with x = 10. What is the result?",
          "true",
          "false",
          "undefined",
          "Greater than or equal includes the boundary."
        ],
        [
          [
            "Evaluate (8 > 3) AND (2 > 5).",
            [
              "false"
            ]
          ],
          [
            "A rule allows age >= 18. A person is 18. Enter allow or deny.",
            [
              "allow"
            ]
          ]
        ],
        [
          "Which operator expresses either of two acceptable conditions?",
          "OR",
          "AND",
          "NOT",
          "OR is true when at least one operand is true."
        ]
      ],
      [
        "Loops, functions and tests",
        "Trace repetition, return values and edge cases.",
        "A loop repeats a body while a condition holds or for each item. Update counters so termination is possible. A function groups reusable behavior with defined inputs and outputs. A useful test suite covers normal, boundary and unusual valid or invalid inputs.",
        "Initialize sum=0, then add every number in [2,4,6]. The state progresses 0→2→6→12. A sum function should also return 0 for an empty list.",
        [
          "What is the total after adding 1, 2 and 3 to zero?",
          "6",
          "3",
          "0",
          "Update the running total each iteration."
        ],
        [
          [
            "For each value in [4, 1, 8], add the value to an initially zero total. Enter the result.",
            [
              "13"
            ]
          ],
          [
            "What should a sum function return for an empty list?",
            [
              "0"
            ]
          ]
        ],
        [
          "Which change can prevent a counter-controlled loop from running forever?",
          "Update its counter toward the stopping condition",
          "Remove the condition",
          "Always reset the counter to zero",
          "Progress toward termination is necessary for a bounded counter loop."
        ]
      ]
    ]
  ],
  [
    "os",
    "Operating Systems",
    "Computer Technology",
    "Understand OS roles, files, processes and access across platforms.",
    [
      [
        "Kernel, applications and virtualization",
        "Explain the responsibilities of an OS and distinguish hosts and guests.",
        "An OS mediates hardware access, schedules processes, manages memory and provides files and security boundaries. The kernel is its privileged core. A virtual machine presents virtual hardware to a guest OS; the host runs the virtualization software. A container normally shares a host kernel.",
        "A laptop runs a guest Linux VM while the host runs Windows. Stopping the VM ends guest processes, not ordinary host applications.",
        [
          "Which component schedules processes and manages hardware resources?",
          "Operating system kernel",
          "A web page",
          "A text document",
          "The kernel is the privileged OS core."
        ],
        [
          [
            "A Windows machine runs an Ubuntu virtual machine. Enter the host operating system.",
            [
              "windows"
            ]
          ],
          [
            "Enter the guest operating system.",
            [
              "ubuntu",
              "ubuntu linux",
              "linux"
            ]
          ]
        ],
        [
          "How is a typical container different from a VM?",
          "It shares a host kernel rather than booting its own guest kernel",
          "It has no isolation at all",
          "It always requires physical hardware replacement",
          "Container isolation uses OS mechanisms; a VM virtualizes a machine."
        ]
      ],
      [
        "Files, paths and access",
        "Interpret paths and apply least privilege to files.",
        "Absolute paths identify a location from a root; relative paths depend on the current directory. File permissions distinguish reading, writing and executing or traversing. ACLs can add identity-specific rules. Use the narrowest permissions that satisfy the task, regardless of platform.",
        "A report directory needs read access for a team but no edits for visitors. Grant the team read access and withhold write permission from visitors; avoid globally granting full control.",
        [
          "Which path type depends on your current directory?",
          "Relative",
          "Absolute",
          "Encrypted",
          "A relative path is resolved from a working directory."
        ],
        [
          [
            "You are in /home/learner. Resolve the relative path docs/report.txt.",
            [
              "/home/learner/docs/report.txt"
            ]
          ],
          [
            "A user needs to view a file but never modify it. Name the file permission they need.",
            [
              "read",
              "read only",
              "read-only"
            ]
          ]
        ],
        [
          "What is least privilege?",
          "Granting only the access needed for the task",
          "Giving everyone administrator access",
          "Denying all access forever",
          "Access is scoped to legitimate work."
        ]
      ],
      [
        "Processes, services and resources",
        "Distinguish running programs, background services and resource pressure.",
        "A process is a running program with an identity and resources. A service performs background functionality and often has a lifecycle managed by the OS. Observe CPU, memory, disk and logs before restarting anything. A restart may relieve symptoms without fixing the cause.",
        "A web service fails repeatedly with an out-of-memory log entry. Inspect usage and configuration; record evidence and test service health after a controlled repair.",
        [
          "What is a running instance of a program called?",
          "Process",
          "Directory",
          "Backup",
          "Processes execute instructions and consume resources."
        ],
        [
          [
            "The service log says 'address already in use'. Identify the resource to investigate.",
            [
              "port",
              "network port",
              "socket",
              "listening port"
            ]
          ],
          [
            "After a service restart, name the verification you should perform.",
            [
              "health check",
              "service health check",
              "test service",
              "test functionality",
              "functional test"
            ]
          ]
        ],
        [
          "Why inspect logs before restarting a failing service?",
          "A restart can erase useful transient evidence and may not resolve the cause",
          "Logs are always unrelated",
          "Restarting always permanently fixes services",
          "Preserve observations before changing state."
        ]
      ]
    ]
  ],
  [
    "software",
    "Software Development",
    "Software Engineering",
    "Build, test and maintain software using transferable practices.",
    [
      [
        "Code, compilation and interpretation",
        "Explain source code, runtimes and common failure types.",
        "Source code expresses a program. Compilers translate code to another representation; interpreters execute code or an intermediate representation. Some runtimes combine both. Syntax errors violate language rules, runtime errors occur during execution, and logic errors produce wrong behavior.",
        "A Java source file is compiled to bytecode, then a JVM executes it. A valid program returning 9 when the requirement says 10 has a logic error.",
        [
          "Which error describes a valid program that returns the wrong answer?",
          "Logic error",
          "Syntax error",
          "Power failure",
          "Execution succeeds but behavior violates requirements."
        ],
        [
          [
            "A missing closing parenthesis prevents parsing. Name the error category.",
            [
              "syntax",
              "syntax error"
            ]
          ],
          [
            "Java bytecode runs on which runtime? Enter its abbreviation.",
            [
              "jvm"
            ]
          ]
        ],
        [
          "Why separate source from runtime?",
          "Different runtime or translation strategies can execute a program",
          "All programs must be handwritten in machine code",
          "Source cannot be saved",
          "The runtime makes executable behavior possible."
        ]
      ],
      [
        "Objects, interfaces and composition",
        "Model domain entities while keeping behavior and data organized.",
        "A class describes a category of objects; an instance holds its own state. Encapsulation hides internal representation behind operations. Interfaces define a contract. Composition builds a larger object from smaller components; inheritance is useful when a subtype really satisfies the parent contract.",
        "A Ticket has an id, status and close() operation. Two Ticket instances can have different status values. A NotificationService can depend on a sender interface rather than a particular email provider.",
        [
          "Which term describes one concrete object created from a class?",
          "Instance",
          "Compiler",
          "Repository",
          "A class is a definition; instances have their own state."
        ],
        [
          [
            "A User object contains a Profile object rather than extending it. Name this design relationship.",
            [
              "composition"
            ]
          ],
          [
            "A payment component exposes charge(amount) without revealing its internals. Name this principle.",
            [
              "encapsulation",
              "information hiding"
            ]
          ]
        ],
        [
          "Why depend on an interface?",
          "To allow compatible implementations to be substituted",
          "To make all implementations identical",
          "To eliminate all tests",
          "A contract decouples callers from implementation details."
        ]
      ],
      [
        "Debugging, version control and tests",
        "Use reproducible tests and controlled source changes.",
        "Reproduce defects, identify expected versus actual behavior, reduce the case, inspect state and make a minimal fix. Version control records changes; a branch isolates work. A regression test demonstrates that a previously failing case stays fixed. Test behavior, not implementation trivia.",
        "An invoice total rounds each line incorrectly. Create a test using two small prices, compare the expected total, fix the rounding rule, rerun all tests, then commit the focused change.",
        [
          "What should you create for a bug that has just been fixed?",
          "A regression test",
          "An unrelated feature",
          "A new production password",
          "The regression test captures the previously failing behavior."
        ],
        [
          [
            "An existing main branch must remain stable while you experiment. What version-control construct should you create?",
            [
              "branch",
              "feature branch"
            ]
          ],
          [
            "A test expects 12 but receives 10. Enter the actual value.",
            [
              "10"
            ]
          ]
        ],
        [
          "Why test boundary values?",
          "Defects often occur when inputs transition between cases",
          "Only boundary values are valid inputs",
          "Tests replace requirements",
          "Boundaries reveal comparison and indexing errors."
        ]
      ]
    ]
  ],
  [
    "web",
    "Web Development",
    "Software Engineering",
    "Understand web documents, interactions, requests and APIs.",
    [
      [
        "HTML and CSS",
        "Structure accessible pages and separate appearance from meaning.",
        "HTML gives content semantic structure: headings, paragraphs, navigation, forms and labels. CSS controls presentation through selectors, cascade, layout and responsive rules. Accessible form controls need associated labels and visible keyboard focus.",
        "A form can use <label for=\"email\">Email</label> and <input id=\"email\" type=\"email\">. CSS can adjust spacing without changing the field's meaning.",
        [
          "Which technology primarily describes the structure of a web document?",
          "HTML",
          "CSS",
          "DNS",
          "HTML provides semantic structure."
        ],
        [
          [
            "A label's for attribute is 'name'. Enter the input id that associates it with the label.",
            [
              "name"
            ]
          ],
          [
            "Enter the CSS property used to set text color.",
            [
              "color"
            ]
          ]
        ],
        [
          "Why use a real button instead of a clickable generic div?",
          "It supplies native keyboard and accessibility behavior",
          "It prevents all security flaws",
          "It automatically saves to a database",
          "Semantic controls have built-in interaction behavior."
        ]
      ],
      [
        "JavaScript, events and forms",
        "Trace event-driven behavior and validate user input.",
        "JavaScript updates state, responds to events and manipulates the DOM. Event listeners react to user actions. Client-side validation improves usability but cannot replace server-side validation. Render untrusted text as text rather than HTML.",
        "On form submit, an event handler can prevent the default navigation, check that a name is nonempty, then display a message using textContent. The server independently checks incoming values.",
        [
          "Which event commonly fires when a form is submitted?",
          "submit",
          "download",
          "shutdown",
          "Forms dispatch a submit event."
        ],
        [
          [
            "Enter the DOM property that safely inserts plain text into an element.",
            [
              "textcontent"
            ]
          ],
          [
            "A browser validates a form. Where must authoritative validation also occur?",
            [
              "server",
              "backend",
              "server side",
              "server-side"
            ]
          ]
        ],
        [
          "Why is client validation insufficient for security?",
          "A client can bypass or modify it",
          "Browsers cannot validate strings",
          "Only CSS can validate inputs",
          "The server must enforce its own trust boundary."
        ]
      ],
      [
        "HTTP, APIs and full-stack requests",
        "Interpret common HTTP methods, status codes and application boundaries.",
        "A client sends an HTTP request to a server; the response includes a status, headers and optional body. GET retrieves representations; POST commonly submits data. A 2xx status indicates success, 4xx a client-side problem, and 5xx a server-side problem. Authentication and authorization belong on the server.",
        "A client sends GET /api/products and receives 200 with JSON. A request for an absent resource receives 404. Sending a new order commonly uses POST, with server validation and authorization.",
        [
          "Which status indicates a resource was not found?",
          "404",
          "200",
          "500",
          "404 is Not Found."
        ],
        [
          [
            "Enter the HTTP method commonly used to retrieve a list of products.",
            [
              "get"
            ]
          ],
          [
            "Enter the HTTP status code for Unauthorized (missing or invalid authentication).",
            [
              "401"
            ]
          ]
        ],
        [
          "Where should a secret database credential be stored?",
          "On the server in protected configuration",
          "In public browser JavaScript",
          "In a public HTML comment",
          "Clients are not a safe location for server secrets."
        ]
      ]
    ]
  ]
];
