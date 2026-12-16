window.PORTFOLIO_SLIDES = [
{
  "title": "Ask Once",
  "label": "Unified audit · SOC 2 + ISO 27001 + HIPAA · Fictional data",
  "summary": "Turn three audits' request lists into one consolidated request per control owner, with evidence collected once and each auditor given only their own scope.",
  "proof": "132 requests → 44 asks across 8 owners · 17 next cycle · human-reviewed mapping · 9 tests",
  "url": "/projects/ask-once/",
  "source": "https://github.com/shassanahmed93-rgb/ask-once",
  "image": "/projects/ask-once/dashboard.png",
  "frames": [
    "Map 132 auditor requests to a 56-item shared evidence catalog, Claude first, a person second",
    "Compile one evidence contract per item that satisfies every audit's period, scope and retention",
    "Send each owner one packet, and slice shared populations so no auditor sees out-of-scope systems"
  ],
  "media": [
    {
      "url": "/projects/ask-once/dashboard.png",
      "label": "Ask Once unified audit report"
    }
  ],
  "presentationId": 33
},
{
  "title": "Identity & Asset Intelligence",
  "label": "Identity governance · IdP + GitHub + AWS · Fictional data",
  "summary": "Join an identity provider, GitHub and AWS into one model of people, accounts and assets, then run five access checks that only work on the joined data.",
  "proof": "56 accounts resolved to 20 people · 5 cross-source checks · 20 findings with evidence · 31 tests",
  "url": "/projects/identity-asset-intelligence/",
  "source": "https://github.com/shassanahmed93-rgb/identity-asset-intelligence",
  "image": "/projects/identity-asset-intelligence/dashboard.png",
  "frames": [
    "Collect users, org members, IAM users and tagged cloud resources through read-only APIs",
    "Resolve every account to a person and record how the match was made",
    "Find ghost accounts, orphaned admins, access drift and unowned assets, each with evidence"
  ],
  "media": [
    {
      "url": "/projects/identity-asset-intelligence/dashboard.png",
      "label": "Identity & Asset Intelligence findings dashboard"
    }
  ],
  "presentationId": 32
},
{
  "title": "AWS Compliance-as-Code Pipeline",
  "label": "GRC engineering · Terraform · OPA/Conftest",
  "summary": "Turn cloud security requirements into executable Rego policies, block insecure infrastructure changes in CI, and enforce expiry on approved exceptions.",
  "proof": "3 exception lifecycle scenarios · SOC 2 / PCI DSS cross-references · CI evidence",
  "url": "/projects/compliance-as-code/",
  "source": "https://github.com/shassanahmed93-rgb/shassanahmed93-rgb.github.io/tree/main/projects/compliance-as-code",
  "image": "/projects/compliance-as-code/cover.svg",
  "frames": [
    "Define a small AWS environment with Terraform and evaluate its plan using Conftest",
    "Block public access, missing encryption and unrestricted SSH through versioned Rego rules",
    "Accept a narrow approved exception, then reject the same change when its expiry date passes"
  ],
  "media": [
    {
      "url": "/projects/compliance-as-code/cover.svg",
      "label": "Compliance-as-Code pipeline and exception lifecycle"
    }
  ],
  "presentationId": 31
},

{
  "title": "SOC 2 Audit Evidence Tracker",
  "label": "GRC workflow · Fictional 40-person SaaS",
  "summary": "Coordinate 40 auditor requests, assign owners and deadlines, quality-check evidence packages, and distinguish internal readiness from auditor acceptance.",
  "proof": "40 requests · 15 QA checks · 5 status categories · Evidence mapping",
  "url": "/projects/soc2-audit-evidence-tracker/",
  "source": "https://github.com/shassanahmed93-rgb/soc2-audit-evidence-tracker",
  "image": "/projects/soc2-audit-evidence-tracker/cover.svg",
  "frames": [
    "Register requests, indicative criteria mappings, owners and due dates",
    "Run evidence packages through completeness, period, approval and traceability checks",
    "Track remediation and prepare internally reviewed evidence for auditor review"
  ],
  "media": [
    {
      "url": "/projects/soc2-audit-evidence-tracker/cover.svg",
      "label": "SOC 2 audit evidence tracker overview"
    }
  ],
  "presentationId": 27
},

{
  "title": "AccessReview Pro | Quarterly Access Review Simulation",
  "label": "SOX-oriented ITGC · Fictional data",
  "summary": "Reconcile AWS IAM and GitHub access inventories to a sample HR roster, review surfaced exceptions, and retain verifiable evidence.",
  "proof": "15 synthetic inventory records · 7 sample exceptions · SHA-256 evidence manifest · Human sign-off pending",
  "url": "/projects/access-review-pro/",
  "source": "https://github.com/shassanahmed93-rgb/access-review-pro",
  "frames": [
    "Collect fictional AWS IAM and GitHub access inventories",
    "Reconcile identities to the sample HR roster and inspect exceptions",
    "Keep reviewer decisions open, then retain the evidence bundle and hashes"
  ],
  "presentationId": 26
},
{
  "title": "Responsible AI Governance | NexaReach Studio",
  "label": "NIST AI RMF · Fictional remote marketing agency",
  "summary": "Connect 12 governance gaps and 10 evaluated risks to practical controls, clear owners and evidence requirements.",
  "proof": "4 AI use cases · 12 governance gaps · 10 evaluated risks · 24 synthetic policy checks passed; production validation pending.",
  "url": "/projects/ai-governance/",
  "source": "https://github.com/shassanahmed93-rgb/implement-ai-rmf-2.0",
  "image": "/projects/ai-governance/assets/overview.svg",
  "frames": [
    "Map the remote team, AI use cases and affected people",
    "Trace gaps and risks to controls, owners and deadlines",
    "Inspect policy checks and the evidence still needed before release"
  ],
  "media": [
    {
      "url": "/projects/ai-governance/assets/overview.svg",
      "label": "AI governance scope, risk assessment and implementation"
    }
  ],
  "presentationId": 25
},
{
  "title": "Deepfake-fraud-prevention — Social Engineering Fraud Prevention",
  "label": "Security product prototype · Human-centered fraud triage",
  "summary": "Turn high-pressure messages into explainable risk signals, safe verification steps, and a human-review case.",
  "proof": "Rule-based text triage · case workflow · API hardening · evaluation harness",
  "url": "/projects/sentinel-ai/",
  "source": "https://github.com/shassanahmed93-rgb/Deepfake-fraud-prevention",
  "image": "/projects/sentinel-ai/cover.svg",
  "frames": [
    "See why an urgent request deserves a pause",
    "Trace the score to visible indicators",
    "Verify through a known independent channel"
  ],
  "media": [
    {
      "url": "/projects/sentinel-ai/cover.svg",
      "label": "Deepfake-fraud-prevention project concept"
    }
  ],
  "presentationId": 24
},

{
  "title": "AI Vulnerability Explainer",
  "label": "Application security · Recorded synthetic examples",
  "summary": "From an HTTP request to measured evidence, reference remediation, and a carefully qualified next step.",
  "proof": "23 automated tests passed; sample reports use rules-only fixture results. Real-model inference still needs a smoke test.",
  "url": "/projects/ai-vulnerability-explainer/",
  "source": "https://github.com/shassanahmed93-rgb/AI-Vulnerability-Explainer-For-AWS",
  "image": "/projects/ai-vulnerability-explainer/cover.svg",
  "frames": [
    "Inspect the scoped request and recorded baseline",
    "Review indicators separately from confirmed observations",
    "Read patch guidance and assess retest limits"
  ],
  "media": [
    {
      "url": "/projects/ai-vulnerability-explainer/cover.svg",
      "label": "Request, evidence, and remediation workflow"
    }
  ],
  "presentationId": 23
},
  {
    "title": "Third-Party Risk Assessment",
    "label": "Public-source research · Fictional buyer",
    "summary": "Thirty questions, a transparent scoring model and a conditional onboarding decision grounded in public evidence.",
    "proof": "Designed a 30-question assessment and reusable questionnaire, distinguishing supported capabilities, partial answers and unknown evidence.",
    "url": "/projects/vendor-risk/",
    "source": "https://github.com/shassanahmed93-rgb/grc-cloud-assurance-project/tree/main/projects/vendor-risk",
    "image": "/projects/vendor-risk/cover.svg",
    "frames": [
      "Scope the supplier",
      "Score 30 assessment questions",
      "Review onboarding conditions"
    ],
    "media": [
      {
        "url": "/projects/vendor-risk/cover.svg",
        "label": "Project cover"
      }
    ],
    "presentationId": 1
  },
  {
    "title": "AWS–SOC 2 Evidence Mapping",
    "label": "Portfolio simulation · Synthetic evidence",
    "summary": "Twelve control workpapers connect cloud implementation to evidence requirements, tests and assurance limits.",
    "proof": "Mapped twelve selected criteria to cloud control procedures, ownership, shared responsibility and evidence requests.",
    "url": "/projects/aws-soc2/",
    "source": "https://github.com/shassanahmed93-rgb/grc-cloud-assurance-project/tree/main/projects/aws-soc2",
    "image": "/projects/aws-soc2/cover.svg",
    "frames": [
      "Select an AWS control",
      "Review its evidence workpaper",
      "Record the assurance limit"
    ],
    "media": [
      {
        "url": "/projects/aws-soc2/cover.svg",
        "label": "Project cover"
      }
    ],
    "presentationId": 2
  },
  {
    "title": "Cloud Credential Incident Tabletop",
    "label": "Portfolio simulation · Synthetic evidence",
    "summary": "Walk a cloud credential incident through eight injects, model decisions and an evidence-based improvement plan.",
    "proof": "Authored eight scenario injects on a fictional 120-minute clock, covering triage, containment, uncertain impact and recovery.",
    "url": "/projects/incident-tabletop/",
    "source": "https://github.com/shassanahmed93-rgb/grc-cloud-assurance-project/tree/main/projects/incident-tabletop",
    "image": "/projects/incident-tabletop/cover.svg",
    "frames": [
      "Read the incident inject",
      "Choose a response",
      "Capture the improvement action"
    ],
    "media": [
      {
        "url": "/projects/incident-tabletop/cover.svg",
        "label": "Project cover"
      }
    ],
    "presentationId": 3
  },
  {
    "title": "Cloud Controls Mock Internal Audit",
    "label": "Portfolio simulation · Synthetic evidence",
    "summary": "Inspect ten audit workpapers and see why missing evidence can change an assurance conclusion.",
    "proof": "Built ten workpapers with criteria, populations, samples, evidence links, findings and retest requirements.",
    "url": "/projects/internal-audit/",
    "source": "https://github.com/shassanahmed93-rgb/grc-cloud-assurance-project/tree/main/projects/internal-audit",
    "image": "/projects/internal-audit/cover.svg",
    "frames": [
      "Inspect the workpaper",
      "Check the evidence",
      "Record the audit conclusion"
    ],
    "media": [
      {
        "url": "/projects/internal-audit/cover.svg",
        "label": "Project cover"
      }
    ],
    "presentationId": 4
  },
  {
    "title": "Cloud Assurance Lab",
    "label": "Interactive case study",
    "summary": "Follow eight cloud risks from control testing to executive decisions and remediation.",
    "proof": "8 risks → 5 findings",
    "url": "/projects/cloud-assurance/",
    "source": "https://github.com/shassanahmed93-rgb/grc-cloud-assurance-project",
    "frames": [
      "Identify a cloud risk",
      "Test the linked control",
      "Record a finding and treatment"
    ],
    "presentationId": 5
  },
  {
    "title": "Cloud GRC OSCAL Platform",
    "label": "Python application · Synthetic findings",
    "summary": "Explore cloud finding prioritization, control references and an example OSCAL security plan.",
    "proof": "Built a searchable findings dashboard with illustrative likelihood × impact scoring, risk bands and control references.",
    "url": "https://github.com/shassanahmed93-rgb/cloud-grc-oscal-platform#readme",
    "source": "https://github.com/shassanahmed93-rgb/cloud-grc-oscal-platform",
    "image": "https://raw.githubusercontent.com/shassanahmed93-rgb/cloud-grc-oscal-platform/main/screenshots/dashboard.png",
    "frames": [
      "Prioritize a finding",
      "Review its control reference",
      "Inspect the example OSCAL plan"
    ],
    "media": [
      {
        "url": "https://raw.githubusercontent.com/shassanahmed93-rgb/cloud-grc-oscal-platform/main/screenshots/dashboard.png",
        "label": "Dashboard screenshot"
      },
      {
        "url": "https://raw.githubusercontent.com/shassanahmed93-rgb/cloud-grc-oscal-platform/main/screenshots/findings-and-controls.png",
        "label": "Findings and controls screenshot"
      },
      {
        "url": "https://raw.githubusercontent.com/shassanahmed93-rgb/cloud-grc-oscal-platform/main/screenshots/findings-and-controls2.png",
        "label": "Additional findings screenshot"
      }
    ],
    "presentationId": 6
  },
  {
    "title": "Enterprise Risk Register and ISO 27001 ISMS Documentation Set",
    "label": "Documentation case study",
    "summary": "An enterprise risk register and connected ISMS documentation for a fictional manufacturer.",
    "proof": "75 enterprise risks",
    "url": "https://github.com/shassanahmed93-rgb/grc-portfolio-to-show/blob/main/risk-assessment-summary.md",
    "source": "https://github.com/shassanahmed93-rgb/grc-portfolio-to-show",
    "frames": [
      "Scope the fictional organization",
      "Assess and score risks",
      "Map controls and policies"
    ],
    "presentationId": 7
  },
  {
    "title": "Journal API on AWS: Terraform, EKS, CI/CD, OpenTelemetry",
    "label": "AWS deployment · Resources retired",
    "summary": "Infrastructure automation, identity federation and observability for a cloud API.",
    "proof": "Terraform → AWS",
    "url": "https://github.com/shassanahmed93-rgb/journal-starter#readme",
    "source": "https://github.com/shassanahmed93-rgb/journal-starter",
    "frames": [
      "Build through GitHub Actions",
      "Deploy the image through ECR and EKS",
      "Trace the API to private PostgreSQL"
    ],
    "presentationId": 8
  },
  {
    "title": "Phishing Incident Response Playbook",
    "label": "Interactive incident response case study · Synthetic evidence",
    "summary": "Follow a credential phishing and payment-change attempt from report intake through containment and controlled recovery.",
    "proof": "6 response phases",
    "url": "/projects/phishing-ir/",
    "source": "https://github.com/shassanahmed93-rgb/phishing-incident-response-playbook",
    "image": "/projects/phishing-ir/cover.svg",
    "frames": [
      "Triage the phishing report",
      "Contain the affected account",
      "Verify recovery"
    ],
    "media": [
      {
        "url": "/projects/phishing-ir/cover.svg",
        "label": "Project cover"
      }
    ],
    "presentationId": 9
  },
  {
    "title": "GRC Sentinel",
    "label": "Application · Private source",
    "summary": "A private GRC application that links organization-level risk scoring, evidence integrity, and audit remediation.",
    "proof": "5×5 risk heat maps · Versioned evidence · Audit workpapers",
    "url": "/projects/grc-sentinel/",
    "source": null,
    "frames": [
      "Score a risk before and after treatment",
      "Link and verify supporting evidence",
      "Assign remediation and record the review decision"
    ],
    "presentationId": 10
  },
  {
    "title": "Journal API · CloudFormation Deployment",
    "label": "Cloud deployment · Resources retired",
    "summary": "A second Journal API architecture with API Gateway, EC2, and private PostgreSQL.",
    "proof": "API Gateway → EC2 → private RDS",
    "url": "https://github.com/shassanahmed93-rgb/journal-api-aws#readme",
    "source": "https://github.com/shassanahmed93-rgb/journal-api-aws",
    "frames": [
      "Receive HTTPS through API Gateway",
      "Run FastAPI on EC2",
      "Store data in private RDS"
    ],
    "presentationId": 11
  },
  {
    "title": "Linux CTF Practice",
    "label": "Hands-on learning · Learn to Cloud fork",
    "summary": "Linux and cloud practice covering log analysis, permissions, and network services.",
    "proof": "18 challenges available in the lab",
    "url": "https://github.com/shassanahmed93-rgb/linux-ctfs#readme",
    "source": "https://github.com/shassanahmed93-rgb/linux-ctfs",
    "frames": [
      "Deploy the learning environment",
      "Investigate the Linux challenge",
      "Validate the result"
    ],
    "presentationId": 12
  },
  {
    "title": "AI Phishing Triage Bot",
    "label": "SOC • Email security",
    "summary": "Score suspicious messages using sender alignment, urgency and URL evidence.",
    "proof": "Distinguish suspicious content from benign business email",
    "url": "/cyber-labs/ai-phishing-triage-bot/",
    "source": "https://github.com/shassanahmed93-rgb/ai-phishing-triage-bot",
    "frames": [
      "Review the synthetic scenario",
      "Score suspicious messages using sender alignment, urgency and URL evidence.",
      "Compare the outcome and export evidence"
    ],
    "output": "{\n  \"score\": 100,\n  \"disposition\": \"quarantine for review\",\n  \"evidence\": [\n    \"Reply-To domain differs from sender\",\n    \"Urgency language\",\n    \"Credential request language\",\n    \"Unencrypted URL\"\n  ]\n}",
    "presentationId": 14
  },
  {
    "title": "AI SOC Copilot",
    "label": "SOC • Analyst workflow",
    "summary": "Explain a detection and generate evidence-linked investigation steps.",
    "proof": "Turn an alert into an evidence-backed analyst handoff",
    "url": "/cyber-labs/ai-soc-copilot/",
    "source": "https://github.com/shassanahmed93-rgb/ai-soc-copilot",
    "frames": [
      "Review the synthetic scenario",
      "Explain a detection and generate evidence-linked investigation steps.",
      "Compare the outcome and export evidence"
    ],
    "output": "{\n  \"alertId\": \"A-301\",\n  \"priority\": \"high\",\n  \"explanation\": \"Repeated failures followed by a successful login suggest possible credential stuffing.\",\n  \"evidence\": [\n    \"28 failed logins\",\n    \"1 successful logins\",\n    \"Account: demo-user\"\n  ],\n  \"nextSteps\": [\n    \"Verify the successful session and source IP\",\n    \"Correlate MFA and device events\",\n    \"Record evidence before containment\"\n  ]\n}",
    "presentationId": 15
  },
  {
    "title": "Cloud Attack Detector",
    "label": "Cloud • AWS and Azure",
    "summary": "Flag CloudTrail and Azure Activity operations that weaken logging or elevate access.",
    "proof": "Correlate high-impact AWS and Azure administrative changes",
    "url": "/cyber-labs/cloud-attack-detector/",
    "source": "https://github.com/shassanahmed93-rgb/cloud-attack-detector",
    "frames": [
      "Review the synthetic scenario",
      "Flag CloudTrail and Azure Activity operations that weaken logging or elevate access.",
      "Compare the outcome and export evidence"
    ],
    "output": "{\n  \"scanned\": 3,\n  \"count\": 2,\n  \"findings\": [\n    {\n      \"id\": \"aws-4\",\n      \"provider\": \"AWS\",\n      \"operation\": \"StopLogging\",\n      \"reason\": \"Logging disabled\"\n    },\n    {\n      \"id\": \"az-4\",\n      \"provider\": \"Azure\",\n      \"operation\": \"microsoft.authorization/roleassignments/write\",\n      \"reason\": \"Role assignment changed\"\n    }\n  ]\n}",
    "presentationId": 16
  },
  {
    "title": "Identity Attack Detector",
    "label": "Identity • Authentication",
    "summary": "Find clusters of login failures followed by success for the same account.",
    "proof": "Correlate authentication events within a five-minute window",
    "url": "/cyber-labs/identity-attack-detector/",
    "source": "https://github.com/shassanahmed93-rgb/identity-attack-detector",
    "frames": [
      "Review the synthetic scenario",
      "Find clusters of login failures followed by success for the same account.",
      "Compare the outcome and export evidence"
    ],
    "output": "{\n  \"count\": 1,\n  \"findings\": [\n    {\n      \"user\": \"demo-user\",\n      \"time\": 140,\n      \"failures\": 3,\n      \"windowSeconds\": 300\n    }\n  ]\n}",
    "presentationId": 17
  },
  {
    "title": "AI Log Analyzer",
    "label": "Detection • Log analytics",
    "summary": "Scan a deterministic million-event workload and isolate the injected detection.",
    "proof": "Demonstrate bounded log processing and reproducible detections",
    "url": "/cyber-labs/ai-log-analyzer/",
    "source": "https://github.com/shassanahmed93-rgb/ai-log-analyzer",
    "frames": [
      "Review the synthetic scenario",
      "Scan a deterministic million-event workload and isolate the injected detection.",
      "Compare the outcome and export evidence"
    ],
    "output": "{\n  \"scanned\": 1000000,\n  \"count\": 1,\n  \"findings\": [\n    {\n      \"index\": 824139,\n      \"path\": \"/etc/passwd\",\n      \"rule\": \"sensitive-path-access\"\n    }\n  ]\n}",
    "presentationId": 18
  },
  {
    "title": "Auto IOC Blocker",
    "label": "Response • IOC handling",
    "summary": "Evaluate indicators against allowlists, confidence, and corroborating sources in dry run.",
    "proof": "Show how response automation protects legitimate traffic",
    "url": "/cyber-labs/auto-ioc-blocker/",
    "source": "https://github.com/shassanahmed93-rgb/auto-ioc-blocker",
    "frames": [
      "Review the synthetic scenario",
      "Evaluate indicators against allowlists, confidence, and corroborating sources in dry run.",
      "Compare the outcome and export evidence"
    ],
    "output": "{\n  \"mode\": \"dry run\",\n  \"proposed\": 1,\n  \"decisions\": [\n    {\n      \"ip\": \"192.0.2.5\",\n      \"action\": \"allowlisted\"\n    },\n    {\n      \"ip\": \"203.0.113.25\",\n      \"action\": \"propose block\"\n    },\n    {\n      \"ip\": \"198.51.100.4\",\n      \"action\": \"review\"\n    }\n  ]\n}",
    "presentationId": 19
  },
  {
    "title": "AI Risk Register",
    "label": "GRC • Risk assessment",
    "summary": "Prioritize risks by likelihood and impact and expose ownership and treatment.",
    "proof": "Connect risk ratings to ownership and treatment",
    "url": "/cyber-labs/ai-risk-register/",
    "source": "https://github.com/shassanahmed93-rgb/ai-risk-register",
    "frames": [
      "Review the synthetic scenario",
      "Prioritize risks by likelihood and impact and expose ownership and treatment.",
      "Compare the outcome and export evidence"
    ],
    "output": "{\n  \"high\": 1,\n  \"risks\": [\n    {\n      \"id\": \"R-01\",\n      \"scenario\": \"Overprivileged production account\",\n      \"likelihood\": 4,\n      \"impact\": 5,\n      \"owner\": \"Platform\",\n      \"treatment\": \"Reduce permissions\",\n      \"score\": 20,\n      \"tier\": \"high\",\n      \"followUp\": \"Review with risk owner\"\n    },\n    {\n      \"id\": \"R-02\",\n      \"scenario\": \"Delayed test restore\",\n      \"likelihood\": 2,\n      \"impact\": 3,\n      \"owner\": \"Operations\",\n      \"treatment\": \"Schedule restore drill\",\n      \"score\": 6,\n      \"tier\": \"low\",\n      \"followUp\": \"Review with risk owner\"\n    }\n  ]\n}",
    "presentationId": 20
  },
  {
    "title": "AI Incident Plan",
    "label": "Response • Playbook drafting",
    "summary": "Draft a phased playbook for a compromised account or cloud exposure.",
    "proof": "Draft a playbook with evidence preservation and review gates",
    "url": "/cyber-labs/ai-incident-plan/",
    "source": "https://github.com/shassanahmed93-rgb/ai-incident-plan",
    "frames": [
      "Review the synthetic scenario",
      "Draft a phased playbook for a compromised account or cloud exposure.",
      "Compare the outcome and export evidence"
    ],
    "output": "{\n  \"status\": \"draft for review\",\n  \"lead\": \"SOC lead\",\n  \"severity\": \"high\",\n  \"phases\": [\n    {\n      \"phase\": \"Validate\",\n      \"action\": \"Preserve and timestamp evidence\",\n      \"evidence\": [\n        \"Authentication logs\",\n        \"MFA challenge history\"\n      ]\n    },\n    {\n      \"phase\": \"Contain\",\n      \"action\": \"Revoke suspicious sessions after preserving evidence\"\n    },\n    {\n      \"phase\": \"Recover\",\n      \"action\": \"Rotate affected credentials and re-enroll MFA\"\n    },\n    {\n      \"phase\": \"Close\",\n      \"action\": \"Record impact, verify recovery, and assign follow-up owners\"\n    }\n  ]\n}",
    "presentationId": 21
  },
  {
    "title": "Cybersecurity Final Report",
    "label": "Reporting • Evidence and remediation",
    "summary": "Generate a one-page incident report with proof, a fix, and a verification decision.",
    "proof": "Tie closure to evidence, remediation, and retest",
    "url": "/cyber-labs/cyber-final-report/",
    "source": "https://github.com/shassanahmed93-rgb/cyber-final-report",
    "frames": [
      "Review the synthetic scenario",
      "Generate a one-page incident report with proof, a fix, and a verification decision.",
      "Compare the outcome and export evidence"
    ],
    "output": "{\n  \"id\": \"IR-010\",\n  \"title\": \"Incident report\",\n  \"finding\": \"Synthetic AWS CloudTrail logging interruption\",\n  \"impact\": \"Potential visibility gap in the synthetic lab\",\n  \"evidence\": [\n    \"E-001 StopLogging at 10:01 UTC\",\n    \"E-002 StartLogging at 10:09 UTC\"\n  ],\n  \"remediation\": {\n    \"fix\": \"Restore logging and restrict StopLogging to break-glass access.\",\n    \"owner\": \"Cloud Operations\"\n  },\n  \"verification\": \"passed\",\n  \"status\": \"ready for closure review\"\n}",
    "presentationId": 22
  },
{
  "title": "PropertyFin Enterprise Risk Assessment",
  "label": "Enterprise risk · Fictional property valuation fintech",
  "summary": "Move from asset inventory and ten threat scenarios to control evaluation, treatment decisions, and an executive risk acceptance record.",
  "proof": "18 assets · 10 risk scenarios · 5×5 scoring · 1 time-bound risk acceptance",
  "url": "/projects/propertyfin-risk-assessment/",
  "source": "https://github.com/shassanahmed93-rgb/propertyfin-enterprise-risk-assessment",
  "image": "/projects/propertyfin-risk-assessment/cover.svg",
  "frames": [
    "Inventory the business assets and classify the data they hold",
    "Score inherent and residual risks, then evaluate control evidence",
    "Assign treatment owners and document executive risk decisions"
  ],
  "media": [
    {
      "url": "/projects/propertyfin-risk-assessment/cover.svg",
      "label": "PropertyFin enterprise risk assessment overview"
    }
  ],
  "presentationId": 28
},
{
  "title": "Cyber Insurance Underwriting Assessment",
  "label": "Cyber risk analysis · Public-source underwriting",
  "summary": "Compare MGM Resorts International and Caesars Entertainment through incident disclosures, governance evidence, loss scenarios and a transparent weighted rubric.",
  "proof": "2 companies · 6 categories · MGM 61/100 · Caesars 65/100",
  "url": "/projects/cyber-insurance-underwriting/",
  "source": "https://github.com/shassanahmed93-rgb/cyber-insurance-underwriting-assessment",
  "frames": [
    "Trace disclosed incidents and governance statements to primary public sources",
    "Score six underwriting categories and compare evidence strength",
    "Translate the findings into focused CISO questions and practical recommendations"
  ],
  "presentationId": 29
},
{
  "title": "Multi-Framework Control Engineering",
  "label": "GRC engineering · JSON Schema · GitHub Actions",
  "summary": "Turn 25 fictional security controls into structured data, validate their shape, generate framework coverage documentation, and reject malformed changes in CI.",
  "proof": "25 controls · 3 framework references · Automated validation · Verified CI pass/fail",
  "url": "/projects/multi-framework-control-engineering/",
  "source": "https://github.com/shassanahmed93-rgb/multi-framework-control-engineering",
  "image": "/projects/multi-framework-control-engineering/cover.svg",
  "frames": [
    "Define control owners, test procedures, evidence sources and framework references in JSON",
    "Validate records against JSON Schema and run Python unit tests",
    "Generate the control catalogue and framework coverage matrix automatically"
  ],
  "media": [
    {
      "url": "/projects/multi-framework-control-engineering/cover.svg",
      "label": "Multi-Framework Control Engineering project overview"
    }
  ],
  "presentationId": 30
},
];
