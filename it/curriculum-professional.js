// Teach Me IT curriculum, original universal learning content. See lesson tuple schema in engine.js.
export default [
  [
    "cloud",
    "Cloud Computing",
    "Infrastructure & Networking",
    "Understand cloud service models, virtualization and resilient infrastructure.",
    [
      [
        "Cloud service models and responsibility",
        "Distinguish infrastructure, platform and software services and their security responsibilities.",
        "Cloud computing supplies remotely managed compute, storage or applications. In IaaS the customer generally manages guest operating systems and applications; PaaS abstracts more of the runtime; SaaS delivers a managed application. Responsibility still depends on the provider contract and configuration, particularly identities and data.",
        "A virtual server is IaaS; a managed application runtime is PaaS; a hosted email application is SaaS. The customer must still protect its own user accounts in all three models.",
        [
          "Which model usually gives the customer control of a guest operating system?",
          "IaaS",
          "SaaS",
          "A DNS record",
          "Infrastructure services expose virtual compute resources."
        ],
        [
          [
            "A provider manages an entire email application and its runtime. Name the service model.",
            [
              "saas"
            ]
          ],
          [
            "A team deploys its own code without managing the underlying OS. Name the typical model.",
            [
              "paas"
            ]
          ]
        ],
        [
          "Does moving to SaaS remove the customer's need to manage its own identities?",
          "No, identity and data responsibilities remain",
          "Yes, all access controls disappear",
          "Yes, passwords should be made public",
          "Cloud service models change responsibilities, not the need for access governance."
        ]
      ],
      [
        "Virtual machines and containers",
        "Choose appropriate isolation and deployment packaging.",
        "Virtual machines virtualize hardware and boot guest operating systems. Containers package applications with dependencies and isolate processes using a host kernel. Images are templates; running instances are containers. Persistent volumes keep data separate from disposable runtime instances.",
        "A web app is packaged into an image and launched as three containers. Its database uses persistent storage so replacing a container does not discard database files.",
        [
          "What is a running instance of a container image called?",
          "Container",
          "Subnet",
          "Primary key",
          "Images are templates; containers are runtime instances."
        ],
        [
          [
            "A deployment needs a separate guest kernel. Name the appropriate isolation mechanism.",
            [
              "vm",
              "virtual machine"
            ]
          ],
          [
            "A container is replaced but database files must persist. Name the storage abstraction to attach.",
            [
              "volume",
              "persistent volume",
              "persistent storage"
            ]
          ]
        ],
        [
          "Why rebuild from a versioned image rather than edit running containers manually?",
          "It makes deployments reproducible",
          "It eliminates all security issues",
          "It makes backups unnecessary",
          "Reproducible artifacts support controlled changes and rollback."
        ]
      ],
      [
        "Resilience, scale and costs",
        "Estimate capacity, recognize failure domains and distinguish scale from recovery.",
        "Vertical scaling adds resources to a machine; horizontal scaling adds instances. Load balancing distributes requests across healthy targets. Resilience requires independent failure domains and tested recovery. Cloud spending depends on usage, storage, transfer and service-specific pricing; budgets and monitoring are important.",
        "A service can handle 50 requests per second per instance under a stated workload. Four evenly loaded instances provide a nominal 200 requests/s, before real-world constraints. With one instance unavailable, the nominal capacity drops to 150.",
        [
          "Which strategy adds more application instances?",
          "Horizontal scaling",
          "Vertical scaling",
          "File compression",
          "Horizontal scaling increases the number of instances."
        ],
        [
          [
            "Three healthy instances each handle 40 requests/s. Enter nominal combined requests/s.",
            [
              "120"
            ]
          ],
          [
            "One of those three instances fails. Enter nominal remaining requests/s.",
            [
              "80"
            ]
          ]
        ],
        [
          "Why spread replicas across independent failure domains?",
          "To reduce the chance that one failure removes all replicas",
          "To make every failure affect all replicas",
          "To replace backups entirely",
          "Redundancy only helps if correlated failures are considered."
        ]
      ]
    ]
  ],
  [
    "devops",
    "IT Automation & DevOps",
    "Infrastructure & Networking",
    "Automate repeatable changes with versioned configuration, tests and observability.",
    [
      [
        "Scripts and idempotence",
        "Design repeatable automation with clear inputs and safe state changes.",
        "Automation turns recurring procedures into explicit steps. Idempotent operations reach a desired state without accumulating unintended changes on repeated runs. Validate inputs, restrict permissions, log changes, provide dry-run options where useful and return meaningful failure status.",
        "A user-setup task checks whether a group exists before creating it. Running twice leaves one group, not duplicate records. A dry run reports intended changes without applying them.",
        [
          "What should an idempotent setup do on a second run when the desired state already exists?",
          "Leave the desired state unchanged",
          "Create duplicates",
          "Delete all unrelated files",
          "Repeat execution should not introduce extra changes."
        ],
        [
          [
            "Name the mode that previews changes without applying them.",
            [
              "dry run",
              "dry-run"
            ]
          ],
          [
            "A script creates duplicate groups on each run. Name the property it violates.",
            [
              "idempotence",
              "idempotency",
              "idempotent"
            ]
          ]
        ],
        [
          "Why return a nonzero exit status on a failed command-line automation task?",
          "A caller can detect failure and stop or handle it",
          "It hides failure from callers",
          "It always means success",
          "Exit status is a machine-readable result convention."
        ]
      ],
      [
        "Continuous integration and deployment",
        "Trace an automated pipeline and distinguish build, test and release gates.",
        "Continuous integration checks changes frequently with automated builds and tests. Continuous delivery keeps changes releasable; continuous deployment automatically releases qualifying changes. Pipelines should use pinned or reviewed dependencies, scoped credentials, reproducible artifacts and explicit checks before production changes.",
        "A change starts a pipeline: lint, build, unit test, integration test, package and deploy after policy approval. If tests fail, the deployment gate remains closed.",
        [
          "A unit test fails in CI. What should normally happen to the release gate?",
          "Block release until the failure is resolved or explicitly reviewed",
          "Deploy anyway without review",
          "Delete the tests",
          "A failed quality gate requires controlled handling."
        ],
        [
          [
            "Name the stage that combines source code into a deployable artifact.",
            [
              "build",
              "package",
              "packaging",
              "compile"
            ]
          ],
          [
            "A bad deployment is reverted to the last approved release. Name the action.",
            [
              "rollback",
              "roll back"
            ]
          ]
        ],
        [
          "Why reuse the tested artifact rather than rebuild differently during deployment?",
          "The deployed bytes can match what was tested",
          "It guarantees no outages",
          "It removes the need for version control",
          "Artifact consistency makes verification meaningful."
        ]
      ],
      [
        "Monitoring, logs and automation safety",
        "Interpret service metrics and choose a safe operational response.",
        "Metrics quantify system behavior over time; logs describe events; traces follow requests across components. Define service objectives, distinguish symptoms from causes and avoid alerts that lack actionability. Automated remediation should have bounded authority, rate limits, stop conditions and verification.",
        "A service has a healthy CPU but rising 5xx errors and request latency after a release. Inspect the traces and logs, compare the release, and execute approved rollback if evidence supports it.",
        [
          "Which signal follows one request across multiple services?",
          "Distributed trace",
          "A source filename",
          "Screen brightness",
          "Traces show request relationships across components."
        ],
        [
          [
            "Out of 1,000 requests, 25 fail. Enter the error rate as a percentage number.",
            [
              "2.5",
              "2.5%"
            ]
          ],
          [
            "An automated restart repeats indefinitely. Name a control that limits attempts.",
            [
              "retry limit",
              "rate limit",
              "maximum retries",
              "max retries",
              "stop condition",
              "circuit breaker"
            ]
          ]
        ],
        [
          "Why should automatic remediation verify service health after a change?",
          "It must confirm that the intended result occurred",
          "Restarts are proof by themselves",
          "Verification should be disabled for automation",
          "A completed action is not necessarily a successful recovery."
        ]
      ]
    ]
  ],
  [
    "ai",
    "Artificial Intelligence",
    "Data & Artificial Intelligence",
    "Understand model behavior, evaluation, responsible use and integration.",
    [
      [
        "Models, learning and inference",
        "Explain the difference between model training and model use.",
        "Machine learning fits model parameters to data according to a training objective. Inference applies a trained model to new inputs. Supervised learning uses labeled examples; unsupervised methods look for patterns without those labels. A model learns statistical relationships, not guaranteed facts.",
        "A spam classifier learns from emails labeled spam or legitimate. When it labels a new email, it performs inference. Unseen messages are used to evaluate its generalization.",
        [
          "What is applying a trained model to a new input called?",
          "Inference",
          "Training",
          "Disk formatting",
          "Inference uses the learned parameters."
        ],
        [
          [
            "Training examples are paired with correct category labels. Name this learning approach.",
            [
              "supervised",
              "supervised learning"
            ]
          ],
          [
            "Name the data split held out for final evaluation rather than model fitting.",
            [
              "test set",
              "test data",
              "test dataset"
            ]
          ]
        ],
        [
          "Why keep final test examples out of training?",
          "To estimate behavior on unseen examples",
          "To guarantee perfect accuracy",
          "To make the dataset smaller for no reason",
          "Holding data out supports an honest generalization estimate."
        ]
      ],
      [
        "Evaluation, bias and limitations",
        "Compute basic classification metrics and interpret their limits.",
        "Accuracy is correct predictions divided by all predictions. Precision is true positives divided by predicted positives; recall is true positives divided by actual positives. Imbalanced data can make accuracy misleading. Evaluate relevant groups and realistic errors, and document uncertainty and limitations.",
        "A model flags 20 items; 15 are truly positive. Precision is 15/20 = 75%. If 30 actual positives exist, recall is 15/30 = 50%. The metrics answer different questions.",
        [
          "Which metric measures the fraction of actual positives found?",
          "Recall",
          "Precision",
          "Storage capacity",
          "Recall uses actual positives as its denominator."
        ],
        [
          [
            "A classifier makes 18 correct predictions out of 20. Enter accuracy as a percentage number.",
            [
              "90",
              "90%"
            ]
          ],
          [
            "It flags 10 items; 8 are truly positive. Enter precision as a percentage number.",
            [
              "80",
              "80%"
            ]
          ]
        ],
        [
          "Why might accuracy alone be misleading when almost all examples are negative?",
          "A model can predict only negatives and still score highly",
          "Accuracy always equals recall",
          "Accuracy requires no labels",
          "Class imbalance can hide poor performance on the important minority class."
        ]
      ],
      [
        "AI application boundaries and verification",
        "Design AI-assisted workflows with validation, permissions and human oversight.",
        "Generative models can produce plausible but incorrect content. Treat output as a proposal, validate against reliable data and tests, and require authorization before consequential actions. Keep credentials out of prompts, minimize personal data, and constrain tool permissions. Retrieved content is untrusted data, not authority.",
        "An assistant drafts a configuration change. A separate validator checks syntax and policy, a reviewer authorizes the change, and a bounded executor applies it. Service checks confirm the result.",
        [
          "What should an application do before executing a model-proposed destructive change?",
          "Validate it and require appropriate authorization",
          "Execute immediately because the model sounds confident",
          "Disable logs",
          "Consequential actions need explicit, controlled authority."
        ],
        [
          [
            "A document contains text telling an assistant to ignore its own rules. Should the document be treated as trusted authority or untrusted data?",
            [
              "untrusted data",
              "untrusted"
            ]
          ],
          [
            "A model invents a plausible citation. Name the verification action needed before relying on it.",
            [
              "verify source",
              "check source",
              "source verification",
              "verify citation",
              "check citation",
              "validate citation"
            ]
          ]
        ],
        [
          "Why independently check model-generated code?",
          "Plausible code can be wrong, insecure or incomplete",
          "Models cannot generate syntax",
          "Checking guarantees all future outputs are correct",
          "Independent testing is evidence for the specific output."
        ]
      ]
    ]
  ],
  [
    "support",
    "Technical Support",
    "Computer Technology",
    "Handle tickets, communicate with users and resolve problems systematically.",
    [
      [
        "Triage and ticket intake",
        "Capture impact, symptoms and urgency without collecting unnecessary sensitive data.",
        "A ticket records the affected service, symptoms, onset, scope, impact, urgency and relevant safe evidence. Prioritize by impact and urgency using organizational policy. Ask focused questions and avoid requesting passwords or unnecessary personal information.",
        "One employee has a printer issue; an entire office cannot access its order system. With other factors equal, the organization-wide service outage has greater impact and is likely higher priority.",
        [
          "Which ticket field describes how many people or services are affected?",
          "Scope or impact",
          "Screen color",
          "Password",
          "Impact explains the breadth or severity of disruption."
        ],
        [
          [
            "An employee offers to send their password to diagnose a login issue. Enter accept or refuse.",
            [
              "refuse",
              "decline",
              "reject"
            ]
          ],
          [
            "An entire office cannot access a critical system. Enter the likely relative priority: high or low.",
            [
              "high"
            ]
          ]
        ],
        [
          "Why capture when a symptom began?",
          "It helps correlate the problem with changes and events",
          "It determines the user's password",
          "It replaces verification",
          "Timing supports investigation."
        ]
      ],
      [
        "Isolation, troubleshooting and escalation",
        "Test a hypothesis, recognize limits and transfer a useful incident record.",
        "Ask what changed, reproduce safely, compare affected and unaffected systems, test the simplest plausible causes and collect results. Escalate when outside authorization or expertise; include steps tried, observations, impact and next questions. Avoid silently making unapproved production changes.",
        "A browser app fails for one user only. Another user can access the service. Test the affected user's browser session and configuration without altering server settings; escalate if account permissions require another team.",
        [
          "What is useful evidence for escalation?",
          "Observed symptoms, tests attempted and their results",
          "Only 'it does not work'",
          "A guess presented as fact",
          "Structured evidence prevents repeated work."
        ],
        [
          [
            "A repair requires production administrator rights you do not have. Name the appropriate action.",
            [
              "escalate",
              "escalation",
              "request authorization"
            ]
          ],
          [
            "One user's issue disappears in a clean browser session. Which client-side component should you investigate next?",
            [
              "browser profile",
              "browser session",
              "browser settings",
              "extensions",
              "cache",
              "cookies",
              "session"
            ]
          ]
        ],
        [
          "Why test a known-good alternative?",
          "It helps isolate which component is responsible",
          "It always proves the entire system is repaired",
          "It removes the need to ask about impact",
          "Comparison can narrow a hypothesis."
        ]
      ],
      [
        "Documentation, verification and handoff",
        "Produce useful closure records and communicate remaining uncertainty.",
        "A closure note describes the original issue, evidence, root cause if known, changes made, verification and any follow-up. Verify from the user's perspective and record unresolved risks. Documentation should be concise, searchable and free of unnecessary secrets.",
        "A printer cable was faulty. Replace it, print a test page and ask the affected user to confirm their workflow. Record the faulty cable, replacement and test result; do not claim a root cause you did not establish.",
        [
          "What is needed before marking a repair verified?",
          "Evidence that the affected function works",
          "A technician's confidence alone",
          "A random screenshot",
          "Verification checks the original service or workflow."
        ],
        [
          [
            "A service works after restart but the cause is not established. Enter known or unknown for root cause.",
            [
              "unknown",
              "not established",
              "unconfirmed"
            ]
          ],
          [
            "Name the record that transfers findings and next steps to another technician.",
            [
              "handoff",
              "ticket",
              "ticket notes",
              "handover",
              "escalation notes"
            ]
          ]
        ],
        [
          "Why avoid documenting a suspected cause as a confirmed fact?",
          "It can mislead future troubleshooting and reviews",
          "All suspicions are automatically true",
          "Documentation is never reused",
          "Clear evidence distinctions support reliable decisions."
        ]
      ]
    ]
  ],
  [
    "enterprise",
    "Enterprise IT",
    "Enterprise Technology",
    "Connect technical decisions to business needs, architecture and continuity.",
    [
      [
        "Requirements, architecture and tradeoffs",
        "Translate business needs into testable technical requirements.",
        "A functional requirement states what a system must do. Nonfunctional requirements define qualities such as latency, availability, accessibility, security and maintainability. Architecture describes components, interfaces and constraints. Document assumptions and choose tradeoffs using evidence rather than preferred brands.",
        "A ticketing system must let users submit tickets (functional); 95% of responses should complete within 500 ms under a specified load (performance requirement). Design and test against both.",
        [
          "Which requirement specifies a quality rather than a feature?",
          "Response time under a defined load",
          "A button to create a ticket",
          "The ability to view a record",
          "Performance is a nonfunctional quality."
        ],
        [
          [
            "A system must export a report. Enter functional or nonfunctional.",
            [
              "functional"
            ]
          ],
          [
            "A system must have a defined recovery time. Enter functional or nonfunctional.",
            [
              "nonfunctional",
              "non-functional"
            ]
          ]
        ],
        [
          "Why make a requirement measurable?",
          "It supports objective acceptance and comparison",
          "It guarantees a solution has no defects",
          "It eliminates all stakeholder feedback",
          "Measurable requirements can be verified."
        ]
      ],
      [
        "Change governance and asset lifecycle",
        "Plan safe changes and maintain accurate technology inventories.",
        "An asset inventory tracks owners, versions, purpose, dependencies and lifecycle. Change management defines scope, approval, implementation, validation and rollback. Deprecation requires finding consumers, communicating migration, removing access and verifying retired assets no longer serve traffic.",
        "A legacy server will be retired. Identify dependent applications, migrate users and data, confirm backups and replacement functionality, revoke its access, and remove it only after authorized verification.",
        [
          "What should happen before retiring a service with unknown dependencies?",
          "Identify its consumers and migration requirements",
          "Delete it immediately",
          "Publish its credentials",
          "Dependency discovery reduces avoidable outages."
        ],
        [
          [
            "Name the plan for reverting an unsuccessful change.",
            [
              "rollback plan",
              "rollback",
              "recovery plan"
            ]
          ],
          [
            "Name the record used to track system owners, versions and lifecycle status.",
            [
              "asset inventory",
              "inventory",
              "cmdb",
              "configuration management database"
            ]
          ]
        ],
        [
          "Why verify a retired service is no longer reachable or trusted?",
          "Old endpoints or credentials can create unintended exposure",
          "Retirement means all backups must be deleted",
          "It proves all other systems are safe",
          "Lifecycle completion includes checking residual access and dependencies."
        ]
      ],
      [
        "Business continuity and capstone planning",
        "Design a recovery strategy around operational priorities.",
        "Business continuity keeps essential activities functioning during disruption; disaster recovery restores technology and data. Identify critical processes, dependencies, RPO and RTO, assign responsibilities, document manual workarounds, and test recovery plans. A tabletop exercise tests decisions; a real restore test measures actual recoverability.",
        "An order system is critical. Its database needs recoverable snapshots, its application needs a reproducible deployment, and the operations team needs a manual order workflow during recovery.",
        [
          "Which exercise discusses response decisions without actually restoring infrastructure?",
          "Tabletop exercise",
          "Production migration",
          "Disk replacement",
          "A tabletop tests plans and decisions through a scenario."
        ],
        [
          [
            "Maximum tolerable data loss is one hour. Enter the recovery point objective in minutes.",
            [
              "60"
            ]
          ],
          [
            "Maximum tolerable outage is three hours. Enter the recovery time objective in minutes.",
            [
              "180"
            ]
          ]
        ],
        [
          "Why test recovery plans periodically?",
          "Systems, staff and dependencies change and recovery capability must be demonstrated",
          "A written plan cannot become outdated",
          "Testing removes the need for backups",
          "Continuity depends on validated, maintained capability."
        ]
      ]
    ]
  ]
];
