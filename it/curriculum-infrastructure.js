// Teach Me IT curriculum, original universal learning content. See lesson tuple schema in engine.js.
export default [
  [
    "network",
    "Networking",
    "Infrastructure & Networking",
    "Understand addressing, protocols, connectivity and traffic flow.",
    [
      [
        "Packets, addresses and protocols",
        "Describe how devices communicate across local and remote networks.",
        "A network carries data in packets or frames. An IP address identifies a network-layer endpoint; a MAC address identifies an interface on a local link. Switches forward frames within a LAN; routers forward packets between IP networks. TCP provides reliable ordered delivery; UDP sends independent datagrams without that guarantee.",
        "A laptop sends a web request to a remote IP. Its local switch forwards the frame to the default router, which routes packets toward the remote network.",
        [
          "Which device forwards IP packets between different networks?",
          "Router",
          "Keyboard",
          "Local disk",
          "A router makes network-layer forwarding decisions."
        ],
        [
          [
            "Name the transport protocol that provides reliable ordered byte-stream delivery.",
            [
              "tcp"
            ]
          ],
          [
            "Name the address type commonly used by an Ethernet switch to forward frames.",
            [
              "mac",
              "mac address"
            ]
          ]
        ],
        [
          "Why might an application use UDP?",
          "It needs datagrams and can handle loss or ordering itself",
          "UDP guarantees every packet arrives",
          "UDP does not use addresses",
          "UDP offers a simpler datagram service without TCP's reliability guarantees."
        ]
      ],
      [
        "IPv4 and subnetting",
        "Calculate a simple subnet and identify whether hosts share it.",
        "An IPv4 address has 32 bits. CIDR prefix length specifies how many bits identify the network. A /24 uses mask 255.255.255.0; a /26 uses 255.255.255.192 and groups 64 addresses. For ordinary IPv4 /24 and /26 subnets, the first and last addresses identify the network and broadcast.",
        "192.0.2.70/26 is in 192.0.2.64–127; usable host addresses are .65–.126. The next /26 begins at .128. A host sends traffic to a different subnet via its gateway.",
        [
          "What is the dotted-decimal mask for /24?",
          "255.255.255.0",
          "255.0.0.0",
          "255.255.255.255",
          "The first 24 bits are ones."
        ],
        [
          [
            "Find the network address for 192.0.2.130/26.",
            [
              "192.0.2.128"
            ]
          ],
          [
            "How many ordinary usable host addresses are in a /26?",
            [
              "62"
            ]
          ]
        ],
        [
          "Two hosts are on different IPv4 subnets. What normally forwards traffic between them?",
          "Router",
          "USB cable",
          "File permissions",
          "Routing connects different IP networks."
        ]
      ],
      [
        "DNS, DHCP and troubleshooting",
        "Use a systematic sequence to isolate a network fault.",
        "DHCP can provide addresses, masks, gateways and DNS configuration. DNS resolves names to records, including IP addresses. Start diagnosis with local link and configuration, then check gateway and destination connectivity, then name resolution and application behavior. Ping can be blocked, so one failed ping does not prove the host is down.",
        "A laptop has valid IP configuration and can access a service by its documented IP, but its hostname cannot resolve. Check resolver settings and DNS records rather than replacing the network cable.",
        [
          "What does DHCP commonly provide?",
          "IP configuration",
          "Web page source code",
          "Disk encryption keys",
          "DHCP distributes network configuration to clients."
        ],
        [
          [
            "An application works by IP but its name fails to resolve. Name the service to investigate.",
            [
              "dns",
              "name resolution",
              "dns resolver"
            ]
          ],
          [
            "A host needs to reach a different network. What configured address identifies its next hop?",
            [
              "default gateway",
              "gateway",
              "router address"
            ]
          ]
        ],
        [
          "Why shouldn't one failed ping be treated as conclusive proof that a server is down?",
          "ICMP may be filtered even while the service works",
          "Ping always tests DNS only",
          "Ping changes server permissions",
          "Verify actual service connectivity and other evidence."
        ]
      ]
    ]
  ],
  [
    "admin",
    "Systems Administration",
    "Infrastructure & Networking",
    "Manage identities, services, permissions and recovery safely.",
    [
      [
        "Users, groups and least privilege",
        "Translate job responsibilities into appropriate access controls.",
        "Authentication establishes identity; authorization determines allowed actions. Groups collect users with shared access needs. A service account should have a scoped purpose, controlled credentials and minimal rights. Administrative privileges must be separate from ordinary work where feasible.",
        "A new support technician needs to read ticket records but not manage payroll. Add them to the support reader group rather than granting administrator or finance access.",
        [
          "Which concept determines whether an authenticated user may modify a record?",
          "Authorization",
          "Compression",
          "Authentication",
          "Identity and allowed operations are distinct."
        ],
        [
          [
            "A departed employee still has an active account. Enter the immediate access-control action.",
            [
              "disable account",
              "disable",
              "revoke access",
              "deactivate",
              "suspend"
            ]
          ],
          [
            "A set of employees has the same job permissions. What identity-management construct should contain them?",
            [
              "group",
              "security group",
              "role"
            ]
          ]
        ],
        [
          "Why prefer scoped groups to individual ad hoc grants?",
          "They make access review and consistent changes easier",
          "They make every account an administrator",
          "They eliminate authentication",
          "Groups or roles organize permissions by need."
        ]
      ],
      [
        "Service administration and logs",
        "Use service status, logs and change control to diagnose failures.",
        "Service managers start, stop and supervise background processes. Logs record events and errors; monitoring records state over time. Read status, inspect recent logs and dependencies, back up configuration, make an authorized change, and perform a health check. Document both the change and rollback.",
        "A service fails after its configuration changes. Logs report an invalid parameter. Compare the versioned configuration with the last working one; restore or fix only the faulty setting, then check service behavior.",
        [
          "What should you examine before making an uncertain configuration change?",
          "Logs and current configuration",
          "A random password list",
          "Only the service name",
          "Evidence supports targeted changes."
        ],
        [
          [
            "An update introduced a fault and the prior approved configuration is known-good. Name the controlled recovery action.",
            [
              "rollback",
              "roll back",
              "restore previous configuration"
            ]
          ],
          [
            "A service starts but clients still cannot connect. What kind of check is still needed?",
            [
              "connectivity test",
              "functional test",
              "health check",
              "end to end test",
              "end-to-end test"
            ]
          ]
        ],
        [
          "Why document the rollback method before a risky change?",
          "It provides a defined recovery path if verification fails",
          "It prevents any failure from occurring",
          "It replaces authorization",
          "A rollback plan reduces recovery uncertainty."
        ]
      ],
      [
        "Backups and restore verification",
        "Distinguish backup creation from tested recoverability.",
        "A full backup captures selected data; incremental backups record changes since a preceding backup. Recovery point objective (RPO) expresses tolerable data loss in time; recovery time objective (RTO) expresses tolerable restoration duration. Test restores in an isolated location and compare integrity and application usability.",
        "A business needs at most four hours of data loss and service recovery within two hours. Schedule recoverable copies no more than four hours apart and design/test recovery within two hours.",
        [
          "What proves that a backup can be used?",
          "A successful restore and verification",
          "A backup filename alone",
          "A large disk capacity",
          "A backup must be recoverable, not merely present."
        ],
        [
          [
            "A service can tolerate at most 30 minutes of lost data. Enter its recovery metric abbreviation.",
            [
              "rpo"
            ]
          ],
          [
            "The service must return within 90 minutes. Enter its recovery metric abbreviation.",
            [
              "rto"
            ]
          ]
        ],
        [
          "Why restore to an isolated location during a test?",
          "To verify recoverability without overwriting production data",
          "To make the original data disappear",
          "To skip integrity verification",
          "Isolation reduces unintended production changes."
        ]
      ]
    ]
  ],
  [
    "database",
    "Database Management",
    "Data & Artificial Intelligence",
    "Design relational data and reason about queries, integrity and transactions.",
    [
      [
        "Tables, keys and relationships",
        "Identify primary and foreign keys and model simple relationships.",
        "A relational database represents data in tables with rows and named columns. A primary key uniquely identifies a row. A foreign key references a key in another table and can enforce referential integrity. A one-to-many relationship links one parent to multiple children.",
        "Customers(id, name) and Orders(id, customer_id, total) can relate one customer to many orders. Orders.customer_id references Customers.id.",
        [
          "What uniquely identifies a row in a relational table?",
          "Primary key",
          "A nonunique description",
          "A backup filename",
          "A primary key is unique and non-null."
        ],
        [
          [
            "In Orders(id, customer_id), which field references Customers(id)?",
            [
              "customer_id"
            ]
          ],
          [
            "Name the type of constraint that prevents an order from referencing a nonexistent customer.",
            [
              "foreign key",
              "foreign key constraint",
              "referential integrity"
            ]
          ]
        ],
        [
          "Why separate customers and orders into related tables?",
          "To avoid repeatedly storing customer details for every order",
          "To ensure every customer has exactly one order",
          "To eliminate all query requirements",
          "Relationships reduce duplication and support consistency."
        ]
      ],
      [
        "SQL selection and joins",
        "Trace SELECT, WHERE and JOIN behavior on sample records.",
        "SELECT chooses result columns, FROM identifies sources, and WHERE filters rows. An INNER JOIN returns combinations that satisfy the join condition. LEFT JOIN retains all left rows and fills unmatched right columns with NULL. ORDER BY controls result order; without it, order is not guaranteed.",
        "Tickets: (1,open),(2,closed),(3,open). SELECT id FROM Tickets WHERE status='open' ORDER BY id returns 1,3. A join can connect a ticket's assigned_user_id to Users.id.",
        [
          "Which clause filters rows according to a condition?",
          "WHERE",
          "ORDER BY",
          "CREATE TABLE",
          "WHERE determines which rows qualify."
        ],
        [
          [
            "Rows are (1,10),(2,25),(3,25). SELECT id FROM items WHERE amount >= 25 ORDER BY id. Enter returned IDs separated by commas.",
            [
              "2,3",
              "2, 3"
            ]
          ],
          [
            "Which join retains every left-table row even without a right-table match?",
            [
              "left join",
              "left outer join",
              "left"
            ]
          ]
        ],
        [
          "What guarantees a defined order in an SQL result?",
          "ORDER BY",
          "A table's filename",
          "The order a user remembers inserting rows",
          "Results need an explicit ordering clause."
        ]
      ],
      [
        "Normalization, transactions and safe queries",
        "Preserve consistency through constraints and transactional changes.",
        "Normalization organizes facts so updates do not create unnecessary duplication or inconsistencies. Transactions group operations as a unit. ACID refers to atomicity, consistency, isolation and durability. Use parameterized queries for untrusted input; restrict database privileges and back up data before high-risk changes.",
        "A transfer subtracts 50 from account A and adds 50 to B. Both updates must commit together, or both must roll back. A parameterized lookup binds a user-supplied name as data rather than concatenating it into SQL.",
        [
          "What prevents a partially completed transfer from remaining committed?",
          "Transaction atomicity",
          "Sorting by account ID",
          "A larger monitor",
          "Atomicity means all or none of the transaction's changes."
        ],
        [
          [
            "If any operation in a transaction fails, enter the operation used to discard the uncommitted changes.",
            [
              "rollback",
              "roll back"
            ]
          ],
          [
            "Name the query technique that binds user input as data instead of concatenating it into SQL.",
            [
              "parameterized query",
              "parameterized queries",
              "prepared statement",
              "prepared statements",
              "parameter binding"
            ]
          ]
        ],
        [
          "Why enforce a UNIQUE constraint in the database when duplicates are forbidden?",
          "The database can enforce the rule across concurrent clients",
          "It eliminates backups",
          "It makes all columns primary keys",
          "The storage layer enforces integrity consistently."
        ]
      ]
    ]
  ],
  [
    "security",
    "Cybersecurity",
    "Security & Digital Forensics",
    "Apply defensive security, threat analysis and safe incident handling.",
    [
      [
        "Threats, risk and security controls",
        "Distinguish assets, vulnerabilities, threats, impact and controls.",
        "An asset has value. A vulnerability is a weakness; a threat can exploit it; risk considers likelihood and impact in context. Confidentiality protects against unauthorized disclosure, integrity against unauthorized modification, and availability against disruption. Controls reduce risk but rarely remove it completely.",
        "An outdated internet-facing service has a known vulnerability. Patching reduces exploitability, access restrictions reduce exposure, and monitoring supports detection.",
        [
          "Which security objective protects data from unauthorized alteration?",
          "Integrity",
          "Availability",
          "Compression",
          "Integrity concerns correctness and authorized change."
        ],
        [
          [
            "A service cannot be reached by legitimate users. Which CIA objective is affected?",
            [
              "availability"
            ]
          ],
          [
            "A file is exposed to unauthorized readers. Which CIA objective is affected?",
            [
              "confidentiality"
            ]
          ]
        ],
        [
          "What should determine the priority of remediation?",
          "Risk in context, including exposure and business impact",
          "The alphabetical order of vulnerability names",
          "The age of the computer case",
          "Security work should address meaningful risk."
        ]
      ],
      [
        "Identity, MFA and encryption",
        "Distinguish security mechanisms and design narrow access.",
        "Authentication proves identity; authorization scopes access. MFA uses distinct factor categories such as knowledge and possession. Encryption protects data confidentiality using keys; hashing generates a digest and is not reversible decryption. Password storage requires a suitable salted password-hashing scheme. Protect keys and recovery methods.",
        "A technician signs in with a password plus a registered security key, receives a limited role, and uses TLS to communicate with a service. These controls address different parts of the trust boundary.",
        [
          "Which pair uses two different authentication factor categories?",
          "Password and security key",
          "Password and a second password",
          "Two security questions",
          "Knowledge and possession are separate factors."
        ],
        [
          [
            "Name the protocol used to encrypt ordinary HTTPS connections.",
            [
              "tls"
            ]
          ],
          [
            "Name the access principle of granting only necessary permissions.",
            [
              "least privilege",
              "principle of least privilege"
            ]
          ]
        ],
        [
          "Why is hashing not the same as encryption?",
          "A hash digest is not intended to be decrypted to recover the original",
          "Hashing always stores the original text",
          "Encryption never uses keys",
          "Encryption is reversible with appropriate keys; hashing serves different purposes."
        ]
      ],
      [
        "Defensive monitoring and incident response",
        "Respond safely to a suspicious event without destroying evidence.",
        "Incident handling includes preparation, detection, triage, containment, eradication, recovery and lessons learned. Confirm indicators and preserve relevant evidence. Follow the organization's authorization and escalation rules; isolate compromised assets as appropriate, avoid uncontrolled changes, and verify recovery.",
        "An endpoint produces an unexpected login alert and suspicious process activity. Record timestamps and logs, notify the incident lead, isolate the endpoint according to policy, then investigate and restore it through approved procedures.",
        [
          "What should happen before wiping a potentially compromised endpoint?",
          "Follow incident procedures and preserve necessary evidence",
          "Delete all logs",
          "Ignore the alert",
          "Evidence and authorization matter before destructive actions."
        ],
        [
          [
            "Name the incident phase that limits ongoing spread or damage.",
            [
              "containment"
            ]
          ],
          [
            "Name the phase that restores verified normal operations.",
            [
              "recovery"
            ]
          ]
        ],
        [
          "Why document timestamps and actions?",
          "They support incident reconstruction and accountability",
          "They guarantee a threat is harmless",
          "They replace monitoring",
          "A reliable timeline helps investigators understand events."
        ]
      ]
    ]
  ],
  [
    "forensics",
    "Digital Forensics",
    "Security & Digital Forensics",
    "Preserve and examine authorized digital evidence with reproducible methods.",
    [
      [
        "Evidence integrity and custody",
        "Explain how to preserve evidence and document handling.",
        "Digital evidence may change when accessed or copied. Work under proper authorization, record source, acquisition method, timestamps and custody, and use verified copies where appropriate. Cryptographic hashes help demonstrate that a captured artifact has not changed. A hash does not prove the artifact's origin by itself.",
        "An investigator acquires an authorized disk image, records its SHA-256 digest, retains the original in controlled storage, and analyzes a verified working copy.",
        [
          "Which process tracks who handled evidence and when?",
          "Chain of custody",
          "Subnetting",
          "Load balancing",
          "Custody records document evidence handling."
        ],
        [
          [
            "Name one modern cryptographic hash algorithm commonly used to check file integrity.",
            [
              "sha-256",
              "sha256",
              "sha 256",
              "sha-512",
              "sha512"
            ]
          ],
          [
            "Should routine analysis use the preserved original or a verified working copy?",
            [
              "copy",
              "working copy",
              "verified copy",
              "verified working copy"
            ]
          ]
        ],
        [
          "If two hashes differ, what can you conclude?",
          "The hashed byte sequences are not identical",
          "The person who changed the file is known",
          "The original file is automatically recoverable",
          "A mismatch establishes a byte difference, not identity or causation."
        ]
      ],
      [
        "Logs and event timelines",
        "Correlate records while respecting clock and time-zone uncertainty.",
        "Logs can contain event times, sources, identities and outcomes. Normalize timestamps to a common zone, note clock offsets and incomplete coverage, and order events cautiously. Correlation between two events does not establish causation without additional evidence.",
        "System A records 09:15 UTC and system B records 04:17 at UTC-05:00. B corresponds to 09:17 UTC, so it is two minutes after A if both clocks are accurate.",
        [
          "Why normalize timestamps?",
          "To compare records recorded in different time zones",
          "To change what happened",
          "To make all events simultaneous",
          "A common time basis supports accurate ordering."
        ],
        [
          [
            "Convert 13:20 UTC to UTC-05:00. Use HH:MM.",
            [
              "08:20",
              "8:20"
            ]
          ],
          [
            "An alert occurs at 10:00 UTC; a matching login occurs at 10:03 UTC. How many minutes later is the login?",
            [
              "3"
            ]
          ]
        ],
        [
          "What limitation should be noted when logs have unsynchronized clocks?",
          "Exact event ordering may be uncertain",
          "The logs prove no activity occurred",
          "Clock differences prove compromise",
          "Timing uncertainty must be reflected in conclusions."
        ]
      ],
      [
        "Findings and investigative reporting",
        "Separate observed facts from interpretations and recommendations.",
        "A report should identify scope, authorization, evidence, methods, findings, limitations and recommendations. Distinguish observations from inference; state confidence and alternative explanations. Avoid exposing unnecessary personal data. Preserve references so another authorized analyst can reproduce the finding.",
        "Observed: three failed logins preceded a successful login. Inference: credentials may have been guessed, but the logs alone do not establish who entered them. Recommendation: corroborate with authentication and endpoint evidence.",
        [
          "Which is an observed fact if it appears in the examined log?",
          "Three login attempts failed",
          "A specific person definitely stole the account",
          "The organization has no other vulnerabilities",
          "Report direct observations separately from hypotheses."
        ],
        [
          [
            "A missing log interval prevents full reconstruction. Name the report section where this should be disclosed.",
            [
              "limitations",
              "limitation",
              "evidence limitations"
            ]
          ],
          [
            "A proposed explanation has not been proven. Is it an observation or an inference?",
            [
              "inference",
              "hypothesis"
            ]
          ]
        ],
        [
          "Why include evidence references?",
          "Another authorized reviewer can inspect or reproduce the finding",
          "References make speculation certain",
          "They replace privacy controls",
          "Traceable claims support review and accountability."
        ]
      ]
    ]
  ]
];
