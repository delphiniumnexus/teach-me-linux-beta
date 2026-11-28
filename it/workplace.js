export const workplace = [
  {
    "id": "access",
    "title": "Staff turnover and access",
    "role": "Systems administrator",
    "severity": "High",
    "brief": "A support employee left yesterday. Their account is still active. A new support employee needs read-only ticket access. Finance records must stay restricted. You have authorization to manage the demo directory.",
    "facts": "Directory: former.support (active; Support-Read), new.support (active; no groups), Finance-Admin (restricted). The new employee does not need billing access.",
    "fields": [
      [
        "Action on former.support (disable or delete)",
        [
          "disable"
        ]
      ],
      [
        "Group for new.support",
        [
          "support-read"
        ]
      ],
      [
        "Should the new employee receive Finance-Admin? (yes/no)",
        [
          "no"
        ]
      ]
    ],
    "verify": [
      "Attempt a sign-in for the former employee; it must fail.",
      "Check the new employee can read tickets but not modify them or access finance."
    ],
    "quiz": [
      "What should you do after access changes?",
      "Verify both authorized and unauthorized access paths",
      "Assume group changes work",
      "Grant temporary global administrator rights",
      "Verification tests the intended access and the boundary."
    ]
  },
  {
    "id": "network",
    "title": "The office cannot reach its portal",
    "role": "Network technician",
    "severity": "High",
    "brief": "Everyone on one LAN can reach the portal using its documented IP. Its hostname fails; the local link and gateway are healthy. You may diagnose the simulated infrastructure, not change real DNS.",
    "facts": "Direct-IP request: 200. Name lookup: timeout. Gateway: reachable. DHCP lease: valid.",
    "fields": [
      [
        "Likely service to investigate",
        [
          "dns",
          "dns resolver",
          "name resolution"
        ]
      ],
      [
        "Which layer check already passed: direct-IP connectivity or name resolution?",
        [
          "direct-ip connectivity",
          "direct ip connectivity",
          "connectivity"
        ]
      ],
      [
        "Should the first action be replacing every cable? (yes/no)",
        [
          "no"
        ]
      ]
    ],
    "verify": [
      "Check the configured resolver, record and cache.",
      "After approved remediation, test the portal using its hostname from affected clients."
    ],
    "quiz": [
      "Which result would verify the user-facing repair?",
      "The affected users can resolve and access the portal by hostname",
      "The router has a green light",
      "The technician changed a random record",
      "The original failed workflow is the verification target."
    ]
  },
  {
    "id": "web",
    "title": "The registration form accepts empty names",
    "role": "Web developer",
    "severity": "Medium",
    "brief": "A web application accepts records with empty names. Browser validation is missing, and the server accepts any string. You are authorized to propose a fix for the demo.",
    "facts": "POST /register with name='' returns 201. Valid names return 201. The form has a name input and a submit button.",
    "fields": [
      [
        "HTML Boolean attribute for a mandatory field",
        [
          "required"
        ]
      ],
      [
        "Where must authoritative validation occur?",
        [
          "server",
          "backend",
          "server-side",
          "server side"
        ]
      ],
      [
        "Expected HTTP result for a malformed request: 201 or 400?",
        [
          "400"
        ]
      ]
    ],
    "verify": [
      "Test a normal submission and an empty submission.",
      "Bypass browser validation in the authorized test environment and confirm the server still rejects invalid input."
    ],
    "quiz": [
      "Why test the API separately from the form?",
      "A client can bypass browser-side checks",
      "The browser automatically secures the API",
      "HTML is a database engine",
      "The server must enforce the same input contract."
    ]
  },
  {
    "id": "database",
    "title": "Inventory report contains unrelated orders",
    "role": "Database analyst",
    "severity": "Medium",
    "brief": "An inventory report must contain orders of at least 25 units. A second report must include every customer, including customers with no orders.",
    "facts": "Orders (id, quantity): (1,12), (2,25), (3,40). Customers (id,name) relates to Orders.customer_id.",
    "fields": [
      [
        "Expected order IDs (comma-separated, ascending)",
        [
          "2,3"
        ]
      ],
      [
        "SQL clause used to filter by quantity",
        [
          "where"
        ]
      ],
      [
        "Join type retaining customers with no order",
        [
          "left join",
          "left outer join",
          "left"
        ]
      ]
    ],
    "verify": [
      "Test a boundary order of exactly 25 units.",
      "Test one customer with no matching order and confirm they remain in the second report."
    ],
    "quiz": [
      "Why specify ORDER BY for a report with required sorting?",
      "SQL otherwise does not guarantee result order",
      "The WHERE clause automatically sorts",
      "Primary keys always determine display order",
      "Sorting is part of the query contract."
    ]
  },
  {
    "id": "incident",
    "title": "Unexpected sign-in alert",
    "role": "Security analyst",
    "severity": "High",
    "brief": "A demo endpoint reports an unexpected successful sign-in after multiple failed attempts. No attribution is proven. The incident lead authorizes evidence collection and isolation if required.",
    "facts": "10:01 UTC: failed login. 10:02 UTC: failed login. 10:04 UTC: success. Endpoint monitoring shows an unusual process. Logs are available.",
    "fields": [
      [
        "Name the phase that limits ongoing harm",
        [
          "containment"
        ]
      ],
      [
        "Should you erase logs first? (yes/no)",
        [
          "no"
        ]
      ],
      [
        "Is the identity of the person who signed in confirmed by this information? (yes/no)",
        [
          "no"
        ]
      ]
    ],
    "verify": [
      "Preserve the relevant records and document timestamps and scope.",
      "Follow the incident lead's approved response; verify normal operations before closure."
    ],
    "quiz": [
      "How should the report describe the suspicious login?",
      "Document the evidence and state that attribution is unconfirmed",
      "Identify a person based only on the alert",
      "Delete evidence once the alert clears",
      "A report distinguishes facts and hypotheses."
    ]
  },
  {
    "id": "outage",
    "title": "Recover a critical business service",
    "role": "IT operations specialist",
    "severity": "High",
    "brief": "An order system went offline after an approved release. The previous version is known-good. The business requires no more than 30 minutes of lost data and 90 minutes of downtime.",
    "facts": "Latest release introduced a service error. Backup restore capability was tested last week. The approved rollback is available.",
    "fields": [
      [
        "Recovery action for the faulty release",
        [
          "rollback",
          "roll back"
        ]
      ],
      [
        "Recovery point objective in minutes",
        [
          "30"
        ]
      ],
      [
        "Recovery time objective in minutes",
        [
          "90"
        ]
      ]
    ],
    "verify": [
      "Confirm the rollback has been authorized and preserve logs.",
      "Test the order workflow and confirm recovery against both objectives."
    ],
    "quiz": [
      "What establishes successful recovery?",
      "A verified working order workflow and measured recovery results",
      "The rollback command finished",
      "A new deployment number exists",
      "Successful execution is not the same as successful recovery."
    ]
  }
];
export const careers = [
  [
    "IT Support Specialist",
    "computer",
    "support",
    "os",
    "network",
    "security"
  ],
  [
    "Systems Administrator",
    "os",
    "admin",
    "network",
    "security",
    "devops",
    "cloud"
  ],
  [
    "Network Technician",
    "network",
    "computer",
    "admin",
    "security",
    "cloud"
  ],
  [
    "Software Developer",
    "logic",
    "software",
    "web",
    "java",
    "python",
    "frontend",
    "database",
    "devops"
  ],
  [
    "Cybersecurity Analyst",
    "security",
    "network",
    "os",
    "admin",
    "forensics"
  ],
  [
    "Database Specialist",
    "database",
    "logic",
    "admin",
    "security"
  ],
  [
    "Cloud & DevOps Engineer",
    "cloud",
    "devops",
    "network",
    "admin",
    "security"
  ],
  [
    "AI & Data Practitioner",
    "logic",
    "python",
    "database",
    "ai",
    "security"
  ],
  [
    "IT Operations Manager",
    "enterprise",
    "support",
    "admin",
    "cloud",
    "security",
    "devops"
  ]
];
