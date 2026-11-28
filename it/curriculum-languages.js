// Additional language and frontend learning tracks.
export default [
  [
    "java",
    "Java",
    "Software Engineering",
    "Learn Java syntax, objects and robust application behavior.",
    [
      [
        "Java variables and control flow",
        "Trace strongly typed variables, expressions, decisions and loops.",
        "Java requires compatible declared types. int stores integral values, double stores floating-point values, boolean stores truth values, and String represents text. The main method is a conventional entry point. Braces delimit blocks; if, for and while control execution. Use equals for content comparison of strings rather than == reference comparison.",
        "int total = 0; for (int i = 1; i <= 3; i++) { total += i; } System.out.println(total); prints 6. The loop includes 3 because of <=.",
        [
          "Which Java type represents a truth value?",
          "boolean",
          "String",
          "double",
          "A boolean holds true or false."
        ],
        [
          [
            "Trace: int x = 4; x += 3; System.out.println(x * 2); Enter the printed number.",
            [
              "14"
            ]
          ],
          [
            "Enter the Java method name used to compare String content.",
            [
              "equals",
              "equals()"
            ]
          ]
        ],
        [
          "What is the consequence of assigning a decimal literal such as 2.5 to an int without conversion?",
          "A compile-time type error",
          "The int silently stores all decimals",
          "Java converts the variable to String",
          "Java enforces compatible assignment types."
        ]
      ],
      [
        "Classes and methods in Java",
        "Identify constructors, instance fields and method return values.",
        "A class declares fields and methods. A constructor initializes a new object and has the class name with no declared return type. Instance fields belong to each object; static members belong to the class. private fields can be accessed through controlled methods.",
        "class Ticket { private int id; Ticket(int id) { this.id = id; } int getId() { return id; } } creates tickets with separate IDs. new Ticket(7).getId() returns 7.",
        [
          "Which keyword creates an instance of a Java class?",
          "new",
          "import",
          "return",
          "new creates an object through a constructor."
        ],
        [
          [
            "A class is named Account. Enter its constructor name.",
            [
              "account"
            ]
          ],
          [
            "Ticket t = new Ticket(21); System.out.println(t.getId()); Enter the output using the worked example.",
            [
              "21"
            ]
          ]
        ],
        [
          "Why keep fields private when callers need controlled access?",
          "Methods can enforce invariants and hide representation",
          "Private fields can never be used internally",
          "It forces every method to be static",
          "Encapsulation protects the internal state."
        ]
      ],
      [
        "Collections, exceptions and tests",
        "Reason about Java collections, error handling and test cases.",
        "Lists keep ordered elements; maps associate keys with values. Java exceptions report abnormal conditions; catch a specific exception when meaningful recovery is possible. Test normal, empty and invalid inputs. Do not suppress exceptions without recording or handling the problem.",
        "List<String> names = new ArrayList<>(); names.add(\"Ada\"); names.add(\"Grace\"); names.get(0) returns Ada. Accessing index 2 is out of bounds for a list of size 2.",
        [
          "Which Java collection associates a key with a value?",
          "Map",
          "List",
          "boolean",
          "A map provides key-based lookup."
        ],
        [
          [
            "A list contains [\"a\", \"b\", \"c\"]. Enter the zero-based index of c.",
            [
              "2"
            ]
          ],
          [
            "Enter the exception name for accessing an invalid List index.",
            [
              "indexoutofboundsexception"
            ]
          ]
        ],
        [
          "Why test an empty list as well as a populated list?",
          "Empty input can reveal invalid indexing or assumptions",
          "Lists are always nonempty",
          "It makes exception handling unnecessary",
          "Boundary tests expose common collection defects."
        ]
      ]
    ]
  ],
  [
    "python",
    "Python",
    "Software Engineering",
    "Practice Python logic, data structures and functions.",
    [
      [
        "Python variables and branches",
        "Trace values and indentation-based conditional blocks.",
        "Python binds names to values and uses indentation to define blocks. int, float, str and bool are common built-in types. An if/elif/else chain selects the first matching branch. Use == for equality and = for assignment.",
        "x = 8; if x > 10: print('high') else: print('normal') (written on separate properly indented lines) prints normal because 8 is not greater than 10.",
        [
          "What operator compares two values for equality?",
          "==",
          "=",
          "+=",
          "Equality comparison uses ==; = assigns."
        ],
        [
          [
            "x = 3; x = x ** 2. Enter the final value.",
            [
              "9"
            ]
          ],
          [
            "A condition is x < 5 with x = 5. Enter true or false.",
            [
              "false"
            ]
          ]
        ],
        [
          "What defines a Python conditional block?",
          "Consistent indentation",
          "HTML tags",
          "SQL semicolons",
          "Indentation is part of Python syntax."
        ]
      ],
      [
        "Lists, dictionaries and loops",
        "Trace iteration and dictionary lookup.",
        "A list is an ordered sequence indexed from zero. A dictionary maps unique hashable keys to values. A for loop visits elements from an iterable; range(n) yields integers 0 through n-1. Use len to measure a collection, and choose a data structure that matches the task.",
        "scores = [2, 4, 6]; total = 0; for score in scores: total += score (with the body indented) produces 12. A dictionary {'open': 4, 'closed': 2} retrieves 4 for key 'open'.",
        [
          "Which collection is suited to mapping usernames to user IDs?",
          "Dictionary",
          "An integer",
          "A Boolean",
          "A dictionary retrieves values by key."
        ],
        [
          [
            "Enter the last integer produced by range(5).",
            [
              "4"
            ]
          ],
          [
            "A list is [10, 20, 30]. Enter the value at index 1.",
            [
              "20"
            ]
          ]
        ],
        [
          "What happens if you access a nonexistent key using dict[key]?",
          "A KeyError is raised",
          "Python always returns zero",
          "The key is automatically created",
          "Use get or explicit membership handling when absence is expected."
        ]
      ],
      [
        "Functions, files and validation",
        "Reason about reusable functions, resource handling and error paths.",
        "Define a function with def, parameters and a return value. Keep input validation explicit. A with open(...) block manages file closure. Catch specific exceptions and report failures instead of assuming every input is valid. Test functions using deterministic examples.",
        "def double(x): return x * 2 (with the return on an indented line) returns 14 when called with 7. A call with an unsupported type should be validated if the contract requires a number.",
        [
          "Which keyword sends a result back to the caller?",
          "return",
          "import",
          "for",
          "return completes a function call with a value."
        ],
        [
          [
            "For def triple(x): return x * 3, enter the result of triple(6).",
            [
              "18"
            ]
          ],
          [
            "Enter the keyword used for a context manager such as with open(...).",
            [
              "with"
            ]
          ]
        ],
        [
          "Why catch a specific exception instead of hiding every exception?",
          "Different errors require different handling and diagnostics",
          "Exceptions never convey information",
          "It prevents tests from running",
          "Specific handling preserves unexpected failure evidence."
        ]
      ]
    ]
  ],
  [
    "frontend",
    "Interactive Web & jQuery",
    "Software Engineering",
    "Practice DOM selection, event handling and responsive interface behavior.",
    [
      [
        "CSS selectors and layout",
        "Select elements and reason about responsive layouts.",
        "A class selector starts with a dot; an ID selector starts with #. CSS Flexbox arranges items along a main axis; Grid supports rows and columns. Media queries adapt styles to viewport or user preferences. Avoid fixed widths that cause horizontal overflow.",
        ".card { display: grid; gap: 1rem; } applies to every element with class card. #status targets an element whose id is status.",
        [
          "Which selector targets every element with class item?",
          ".item",
          "#item",
          "item",
          "The dot prefix indicates a class."
        ],
        [
          [
            "Enter the CSS selector for an element with id='menu'.",
            [
              "#menu"
            ]
          ],
          [
            "Name the CSS layout mode suited to rows and columns.",
            [
              "grid",
              "css grid"
            ]
          ]
        ],
        [
          "Why use responsive layout rules?",
          "To accommodate different viewport sizes and user needs",
          "To disable all keyboard navigation",
          "To make HTML inaccessible",
          "Responsive layouts maintain usability across devices."
        ]
      ],
      [
        "DOM selection and jQuery events",
        "Understand the relationship between jQuery helpers and browser DOM APIs.",
        "The DOM represents document elements. Native querySelector selects the first matching element; jQuery's $(selector) wraps matching elements. jQuery .on('click', handler) registers a listener; .text(value) inserts text rather than treating the value as HTML. Native APIs often suffice without an extra library.",
        "$('#save').on('click', function() { $('#status').text('Saved'); }); updates the status text when the button is clicked, assuming jQuery is loaded and the elements exist.",
        [
          "Which jQuery method registers an event listener?",
          "on",
          "text",
          "width",
          "The on method attaches event handlers."
        ],
        [
          [
            "Enter the jQuery selector expression that selects id 'save'.",
            [
              "$('#save')",
              "$(\"#save\")"
            ]
          ],
          [
            "Enter the jQuery method name that sets plain text.",
            [
              "text",
              "text()"
            ]
          ]
        ],
        [
          "Why prefer .text() to .html() for arbitrary user strings?",
          "It avoids interpreting the string as HTML markup",
          "It automatically encrypts all content",
          "It saves the string to a database",
          "Text insertion reduces unintended markup interpretation."
        ]
      ],
      [
        "Forms, validation and accessibility",
        "Design accessible form behavior and distinguish client checks from security enforcement.",
        "Forms group controls and submit values. Required fields and appropriate input types provide native checks. Associate labels, announce errors near their controls and preserve keyboard focus. Validate all authoritative data on the server; a browser-only check can be bypassed.",
        "A registration form uses type='email', required and a label. The submit handler reports validation errors; the server separately validates the request and returns an appropriate status.",
        [
          "Which attribute connects a label to a control by its id?",
          "for",
          "src",
          "href",
          "The label for value matches the control id."
        ],
        [
          [
            "Enter the HTML input type suited to an email address.",
            [
              "email"
            ]
          ],
          [
            "Name the HTML Boolean attribute that makes a field mandatory.",
            [
              "required"
            ]
          ]
        ],
        [
          "If a browser form passes validation, what should the server do?",
          "Independently validate and authorize the submitted data",
          "Trust every submitted value",
          "Expose its credentials to the client",
          "The browser does not define the server trust boundary."
        ]
      ]
    ]
  ]
];
