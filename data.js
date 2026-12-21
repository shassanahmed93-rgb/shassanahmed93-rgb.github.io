// Portfolio content and project evidence.
const SITE = {
  "firstName": "Syed Hassan",
  "lastName": "Ahmed",
  "initials": "SH",
  "avatar": "avatar.jpg",
  "tagline": "Cloud Security Associate | GRC Engineering | Security Compliance",
  "location": "Karachi, Pakistan",
  "email": "s.hassanahmed93@gmail.com",
  "phone": "+92 333 2124852",
  "linkedin": "https://linkedin.com/in/syed-hassan-ahmed-a333bba2",
  "github": "https://github.com/shassanahmed93-rgb",
  "resumePdf": "Syed_Hassan_Ahmed_Resume_2026-12-17.pdf",
  "summary": [
    "Cloud security associate who deploys and hardens client websites on AWS and other cloud hosts, and builds GRC engineering projects independently. Moving into cloud security and GRC engineering after ten years in broadcast journalism.",
    "AWS Certified Cloud Practitioner, Empire Certified GRC Analyst (ECGRC), and CyberExam Certified GRC Practitioner, with training in ISO/IEC 27001:2022 Implementation, ISO/IEC 27701 (Lead Auditor), SOC 2, NIST CSF 2.0, NIST RMF, and PCI DSS 4.0.1.",
    "The projects on this site are personal projects I built on my own, with fictional or public data, to practise compliance automation, risk assessment and control mapping across ISO/IEC 27001:2022, SOC 2 and NIST CSF 2.0. No company or client paid for them, none is a real audit, and the source is open on GitHub (except GRC Sentinel, which is private). From the newsroom I bring verification habits, SOP writing, deadline discipline and clear incident escalation."
  ],
  "seeking": [
    "GRC Analyst",
    "IT Risk Analyst",
    "Compliance Analyst",
    "Information Security Analyst"
  ],
  "experience": [
    {
      "company": "Multi Chaos Media",
      "location": "Michigan, USA · Remote",
      "dates": "March 2026 – Present",
      "description": "Cloud-based digital media company delivering animation production, website development, and PPC advertising services.",
      "roles": [
        {
          "title": "Cloud Security Associate (Remote)",
          "dates": "",
          "points": [
            "Deployed and supported 7 websites across cloud hosting environments, contributing to deployment, configuration, and operational reliability.",
      "Deploy client websites and web applications securely on AWS, Hostinger and other cloud hosting platforms, from first build through go-live.",
            "Harden each deployment before launch: TLS certificates, least-privilege access for hosting, DNS and admin panels, multi-factor authentication, and secure handling of credentials and secrets.",
            "Configure backups and check that sites can be restored, and keep hosting, CMS and plugin versions patched.",
            "Review cloud and hosting settings for exposed services, open ports and public storage, and fix findings with the development team before release.",
            "Document hosting and access setups for each client so configurations can be reviewed and handed over."
          ]
        }
      ]
    },
    {
      "company": "BOL Network",
      "location": "Karachi, Pakistan",
      "dates": "Sep 2016 – Present",
      "roles": [
        {
          "title": "Lead News Producer",
          "dates": "Sep 2019 – Present",
          "points": [
            "Lead editorial governance for daily live and recorded news broadcasts, setting content standards and making real-time, risk-based publishing decisions under legal and regulatory exposure.",
            "Author and enforce standard operating procedures (SOPs) for editorial workflows, incident escalation, and crisis coverage, ensuring consistent, documented decision-making across teams and shifts.",
            "Coordinate escalation during breaking news and crisis events, verifying information, assessing legal and reputational risk, and briefing senior leadership for decisions.",
            "Serve as primary liaison between the newsroom, senior management, external stakeholders, and regulatory bodies, ensuring accurate and compliant information flow under time pressure.",
            "Lead and mentor cross-functional production teams, aligning priorities and resources against strict, non-negotiable on-air deadlines."
          ]
        },
        {
          "title": "Program Manager",
          "dates": "Jul 2017 – Sep 2019",
          "points": [
            "Managed end-to-end delivery of broadcast programs, coordinating internal teams and external stakeholders to ensure on-time, compliant execution.",
            "Monitored risk and quality control across simultaneous productions, identifying issues early and driving corrective action before broadcast."
          ]
        },
        {
          "title": "Producer",
          "dates": "Dec 2016 – Jul 2017",
          "points": [
            "Planned and produced news segments, verifying content accuracy and ensuring adherence to editorial and regulatory standards."
          ]
        },
        {
          "title": "Associate Producer",
          "dates": "Sep 2016 – Nov 2016",
          "points": [
            "Supported senior producers with content research, source verification, and production logistics."
          ]
        }
      ]
    },
    {
      "company": "XLO (Xport Left Overs)",
      "location": "Karachi, Pakistan",
      "dates": "Jul 2020 – Mar 2022",
      "roles": [
        {
          "title": "Founder & Business Owner (E-commerce Apparel)",
          "dates": "",
          "points": [
            "Founded and operated an e-commerce apparel brand, managing supplier relationships, daily operations, and customer-facing risk including fraud prevention and dispute resolution."
          ]
        }
      ]
    },
    {
      "company": "Souda Ghar",
      "location": "Karachi, Pakistan",
      "dates": "Jan 2021 – May 2021",
      "roles": [
        {
          "title": "Senior Marketing Executive",
          "dates": "",
          "points": [
            "Owned brand P&L and marketing strategy for an online grocery platform, balancing growth objectives against operational and reputational risk."
          ]
        }
      ]
    }
  ],
  "projects": [
{
  "slug": "identity-asset-intelligence",
  "name": "Identity & Asset Intelligence",
  "subtitle": "IdP, GitHub and AWS joined into one access-review model · Fictional data",
  "category": "engineering",
  "tags": ["Identity Governance", "Access Reviews", "AWS IAM", "GitHub", "Auth0", "DuckDB", "Python", "Streamlit"],
  "summary": "Collects an identity provider, GitHub and AWS into one DuckDB model of people, accounts and assets, then runs five access checks that only work on the joined data.",
  "points": [
    "Built read-only collectors for Auth0, the GitHub org API and AWS IAM and resource tagging, with a demo mode that uses fictional snapshots shaped like the real API responses.",
    "Resolved 56 accounts to 20 people and recorded how each one matched (IdP link, email tag, username convention or service-account owner), so every match can be explained.",
    "Wrote five cross-source checks (orphaned admins, AWS access drift, ghost accounts, unowned cloud assets, privilege mismatch) that surface 20 findings with JSON evidence in a Streamlit dashboard. 31 automated tests. Findings are review prompts, not compliance conclusions."
  ],
  "link": "projects/identity-asset-intelligence/",
  "presentation": {
    "id": "identity-asset-intelligence",
    "kind": "Identity governance · GRC engineering · Fictional data",
    "summary": "Join identity, code-hosting and cloud data to find access problems no single admin console can show.",
    "image": "projects/identity-asset-intelligence/dashboard.png",
    "demo": "projects/identity-asset-intelligence/",
    "study": "https://github.com/shassanahmed93-rgb/identity-asset-intelligence",
    "metric": "3 sources · 56 accounts · 5 checks · 20 findings",
    "route": "Collect → Normalize → Resolve identity → Check → Review"
  }
},
{
  "slug": "ask-once",
  "name": "Ask Once",
  "subtitle": "Unified audit requests for SOC 2, ISO 27001 and HIPAA · Fictional data",
  "category": "assurance",
  "tags": ["Unified Audit", "SOC 2", "ISO 27001", "HIPAA", "Evidence Reuse", "Claude", "Python"],
  "summary": "Maps 132 auditor requests from three concurrent audits to one evidence catalog and sends each control owner a single consolidated request: 43 asks across 8 owners, 17 next cycle.",
  "points": [
    "Wrote three request lists in each auditor's own phrasing and mapped them to a 56-item shared evidence catalog. Claude does the first pass; deterministic checks flag low-confidence, wrong-shape and generic-for-ePHI mappings for human review, and a correction counts only once a named reviewer accepts it; all 8 decisions are signed off.",
    "Compiled an evidence contract per item: the widest population window, a snapshot date inside every audit period, HIPAA's 6-year retention and every field any auditor asked for, so one pull passes all three audits.",
    "Showed the scope risk of reuse: one terminations export holds a 57-hour late revocation in an ePHI system outside SOC 2 scope. Ask Once collects once and gives each auditor only their own slice. Standard-library Python, 9 tests."
  ],
  "link": "projects/ask-once/",
  "presentation": {
    "id": "ask-once",
    "kind": "Unified audit program · GRC operations · Fictional data",
    "summary": "Collect evidence once, ask each owner once, and give each auditor only what is in their scope.",
    "image": "projects/ask-once/dashboard.png",
    "demo": "projects/ask-once/",
    "study": "https://github.com/shassanahmed93-rgb/ask-once",
    "metric": "132 requests → 43 asks · 8 owners · 17 next cycle",
    "route": "Request lists → Claude first pass → Human review → Contracts → Owner packets"
  }
},
{
  "slug": "cui-enclave-ssp-alignment",
  "name": "CUI Enclave: SSP vs Configuration",
  "subtitle": "NIST SP 800-171 SSP checked against a Microsoft 365 tenant export · Fictional data",
  "category": "engineering",
  "tags": ["NIST 800-171", "800-171A", "CMMC", "Microsoft365DSC", "Conditional Access", "Intune", "Python"],
  "summary": "Checks each claim in a NIST 800-171 System Security Plan against a Microsoft365DSC export of the Microsoft 365 enclave, maps the evidence to 800-171A assessment objectives, and records which side is wrong when they disagree.",
  "points": [
    "Wrote an SSP excerpt for 8 access control and audit requirements and turned it into 19 testable claims, plus a Microsoft365DSC configuration for the Conditional Access, Intune and Exchange audit settings it describes.",
    "Built a parser for Microsoft365DSC exports and a comparison that reports match, mismatch or missing for every claim, then rolled the evidence up to 27 NIST SP 800-171A objectives.",
    "On a fictional tenant it found 3 mismatches: a report-only policy and drifted session timeout (fix the tenant) and a break-glass exclusion (edit the SSP, with proposed text). Standard-library Python, 11 tests; tenant scripts not yet run against a real tenant."
  ],
  "link": "projects/cui-enclave-ssp-alignment/",
  "presentation": {
    "id": "cui-enclave-ssp-alignment",
    "kind": "CMMC / NIST 800-171 · GRC engineering · Fictional data",
    "summary": "When the SSP and the tenant disagree, decide which one is wrong.",
    "image": "projects/cui-enclave-ssp-alignment/dashboard.png",
    "demo": "projects/cui-enclave-ssp-alignment/",
    "study": "https://github.com/shassanahmed93-rgb/cui-enclave-ssp-alignment",
    "metric": "19 claims · 27 objectives · 3 mismatches resolved",
    "route": "SSP claims → Microsoft365DSC export → Compare → 800-171A map"
  }
},
{
  "slug": "sox-change-control-testing",
  "name": "SOX Change-Control Testing",
  "subtitle": "SOX 404 ITGC program change, full-population test on GitHub · Fictional data",
  "category": "engineering",
  "tags": ["SOX 404", "ITGC", "Change Management", "IT Audit", "GitHub API", "Python"],
  "summary": "A test of the SOX program-change control that checks every change to main, not a sample, and packages the evidence an IT auditor asks for: narrative, population with completeness proof, results per attribute, exceptions and a workpaper.",
  "points": [
    "Wrote the control narrative (objective, owner, attributes, population, full-population sampling, emergency-change procedure, exception handling) from the same settings the test uses, so the documented and tested control cannot drift.",
    "Built the population from main's first-parent history and reconciled it to the merged-PR list, so direct pushes cannot hide. Tests flag self-approval by co-authors, dismissed or stale approvals, admin merges without review, and emergency changes labelled after merge or not reviewed within 2 business days.",
    "On a fictional repo with 19 changes it found all 10 seeded exceptions. Standard-library Python, 13 tests, deterministic output with a SHA-256 manifest; optional read-only live mode against a repo I own."
  ],
  "link": "projects/sox-change-control-testing/",
  "presentation": {
    "id": "sox-change-control-testing",
    "kind": "IT audit · SOX ITGC · Fictional data",
    "summary": "Test every change to production for independent approval, and make the population provably complete.",
    "image": "projects/sox-change-control-testing/dashboard.png",
    "demo": "projects/sox-change-control-testing/",
    "study": "https://github.com/shassanahmed93-rgb/sox-change-control-testing",
    "metric": "19 changes · 100% tested · 10 exceptions found",
    "route": "GitHub API → Population + reconciliation → Attribute tests → Workpaper"
  }
},
{
  "slug": "proof-of-fix",
  "name": "Proof of Fix",
  "subtitle": "FedRAMP continuous monitoring: inventory, Trivy scans and POA&M · Fictional data",
  "category": "engineering",
  "tags": ["FedRAMP", "Continuous Monitoring", "POA&M", "Trivy", "AWS", "OSCAL", "Python"],
  "summary": "A daily ConMon pipeline that builds the inventory workbook, reads Trivy scans and updates the POA&M, but closes an item only when a trusted scan of the deployed asset proves the fix.",
  "points": [
    "Built the daily run: AWS inventory to a FedRAMP-style Integrated Inventory Workbook, Trivy JSON scans to POA&M items with due dates set by severity (30/90/180 days), and an OSCAL-shaped POA&M export.",
    "Wrote closure rules that refuse to treat a missing finding as fixed: a failed scan, a scan of an image that is not deployed, a stale vulnerability database or an unchanged package version keeps the item open as unverified. Over a 3-day demo it avoided 5 wrong closures and closed 6 with evidence.",
    "Made each day's evidence tamper-evident with a hash-chained ledger and byte-identical reruns. Standard-library Python, 11 tests. Live AWS and Trivy paths are written but not yet run against a real account."
  ],
  "link": "projects/proof-of-fix/",
  "presentation": {
    "id": "proof-of-fix",
    "kind": "Continuous monitoring · GRC engineering · Fictional data",
    "summary": "Close a POA&M item only when the evidence proves the fix, not when a finding goes missing.",
    "image": "projects/proof-of-fix/dashboard.png",
    "demo": "projects/proof-of-fix/",
    "study": "https://github.com/shassanahmed93-rgb/proof-of-fix",
    "metric": "3 days · 6 closed with proof · 5 wrong closures avoided",
    "route": "Inventory → Scan trust check → POA&M → Evidence ledger"
  }
},
{
  "slug": "compliance-as-code",
  "name": "AWS Compliance-as-Code Pipeline",
  "subtitle": "Terraform, OPA/Conftest, GitHub Actions and governed exceptions",
  "category": "engineering",
  "tags": ["Compliance as Code", "Terraform", "OPA", "Conftest", "GitHub Actions", "SOC 2", "PCI DSS"],
  "summary": "A CI policy gate that blocks insecure AWS changes, accepts a scoped approved exception, and blocks again when that exception expires.",
  "points": [
    "Authored Rego policies for public S3 access, default encryption and unrestricted SSH ingress, with indicative SOC 2 and PCI DSS cross-references.",
    "Built a time-bound exception register requiring a matching rule, resource, owner, justification, approval state and expiry date.",
    "Added deterministic CI scenarios for a blocked change, an active exception and an expired exception, plus evidence artifact retention. The project uses fictional fixtures and does not deploy AWS resources."
  ],
  "link": "projects/compliance-as-code/",
  "presentation": {
    "id": "compliance-as-code",
    "kind": "GRC engineering · Policy-as-code",
    "summary": "Turn infrastructure security requirements into executable controls and enforce exception expiry in CI.",
    "image": "projects/compliance-as-code/cover.svg",
    "demo": "projects/compliance-as-code/",
    "study": "https://github.com/shassanahmed93-rgb/shassanahmed93-rgb.github.io/tree/main/projects/compliance-as-code",
    "metric": "3 lifecycle scenarios · Rego policies · CI evidence",
    "route": "Terraform → Policy Gate → Exception Review → Evidence"
  }
},
{
  "slug": "soc2-audit-evidence-tracker",
  "name": "SOC 2 Audit Evidence Tracker",
  "subtitle": "Auditor request coordination, evidence QA and indicative Trust Services Criteria mapping for a fictional SaaS company",
  "category": "assurance",
  "tags": [
    "SOC 2",
    "Audit Evidence",
    "Trust Services Criteria",
    "Evidence QA",
    "Excel",
    "Audit Coordination"
  ],
  "summary": "A 40-request evidence coordination simulation that makes ownership, deadlines, evidence quality and review readiness visible.",
  "points": [
    "Built an Excel tracker for a fictional 40-person B2B SaaS company, including a status dashboard, request owners, due dates and indicative Trust Services Criteria mapping.",
    "Created an evidence QA checklist with 15 checks across three sample packages, showing a clean pass, an approval-timing gap and an incomplete testing package.",
    "Documented request expectations, control mapping and production improvements. All company details and evidence are fictional; this is not a real audit or compliance determination."
  ],
  "link": "projects/soc2-audit-evidence-tracker/",
  "presentation": {
    "id": "soc2-audit-evidence-tracker",
    "kind": "SOC 2 audit coordination · Fictional SaaS",
    "summary": "Coordinate auditor requests, check evidence quality, and keep internal readiness separate from auditor acceptance.",
    "image": "projects/soc2-audit-evidence-tracker/cover.svg",
    "demo": "projects/soc2-audit-evidence-tracker/",
    "study": "https://github.com/shassanahmed93-rgb/soc2-audit-evidence-tracker",
    "metric": "40 requests · 15 QA checks",
    "route": "Request → Assign → Collect → QA → Remediate"
  }
},

{
  "slug": "ai-governance",
  "name": "Responsible AI Governance | NexaReach Studio",
  "subtitle": "NIST AI RMF case study for a fictional remote marketing agency",
  "category": "governance",
  "tags": [
    "AI Governance",
    "NIST AI RMF",
    "Risk Assessment",
    "Remote Work"
  ],
  "summary": "Connect 12 governance gaps and 10 evaluated risks to practical controls, clear owners and evidence requirements.",
  "points": [
    "Inventoried four AI use cases across campaigns, lead processing, FAQ drafts and workflow tasks; assessed risks to clients, customers and remote teams.",
    "Created 12 control designs, acceptable-use rules, supplier criteria, approval requirements and a staged 90-day rollout aligned to NIST AI RMF 1.0 and its Generative AI Profile.",
    "Passed 24 synthetic metadata policy checks. The case is fictional; production controls and target residual ratings remain unvalidated."
  ],
  "link": "https://github.com/shassanahmed93-rgb/implement-ai-rmf-2.0",
  "presentation": {
    "id": "ai-governance",
    "kind": "AI governance case study · Fictional remote agency",
    "summary": "From an assumed gap to a documented control, a testable decision and a clear release boundary.",
    "image": "projects/ai-governance/assets/overview.svg",
    "demo": "projects/ai-governance/",
    "study": "projects/ai-governance/NexaReach_AI_Governance_Brief.pdf",
    "metric": "12 gaps · 10 risks · 24 synthetic checks",
    "route": "Scope → Gaps → Risks → Controls → Evidence"
  }
},
    {
      "slug": "deepfake-fraud-prevention",
      "name": "Deepfake-fraud-prevention",
      "subtitle": "Human-centered fraud triage prototype",
      "tags": ["Fraud Prevention", "Social Engineering", "Explainable Triage", "Security"],
      "category": "security",
      "summary": "Explore how explainable message signals, independent verification guidance, and human case review can help teams respond to social-engineering pressure.",
      "points": [
        "Built a dark security-operations dashboard with message triage, transparent rule matches, demo cases, and case-status workflow.",
        "Added production-mode API-key protection, rate limiting, automated checks, and an offline triage evaluation harness.",
        "Presented with clear scope: the current prototype does not provide validated audio, image, or video deepfake classification or live platform integrations."
      ],
      "link": "https://github.com/shassanahmed93-rgb/Deepfake-fraud-prevention",
      "presentation": {
        "id": "deepfake-fraud-prevention",
        "kind": "Security product prototype · Human-reviewed triage",
        "summary": "Pause the pressure. Trace the signals. Verify the person through a trusted channel.",
        "image": "projects/sentinel-ai/cover.svg",
        "demo": "projects/sentinel-ai/",
        "metric": "Explainable rules · Case review · API hardening",
        "route": "Submit → Review signals → Verify independently → Track case"
      }
    },

  {
  "slug": "ai-vulnerability-explainer",
  "name": "AI Vulnerability Explainer",
  "subtitle": "Evidence-backed HTTP assessment with a local Ollama adapter",
  "tags": [
    "Application Security",
    "Local AI",
    "Evidence & Remediation",
    "Python"
  ],
  "category": "practice",
  "summary": "Trace bounded web checks to measured evidence, clear explanations, and practical remediation guidance.",
  "points": [
    "Implemented SQL diagnostic indicators, inert HTML reflection checks, response-policy review, and cookie-attribute checks with explicit confidence and assurance limits.",
    "Built a local Ollama adapter for structured explanations, plus SQLite history, report exports, and same-endpoint retest comparison.",
    "Passed 23 automated tests on Windows/Linux with Python 3.11/3.12; real-model inference remains unverified. Explore recorded synthetic results in this case study."
  ],
  "link": "https://github.com/shassanahmed93-rgb/AI-Vulnerability-Explainer-For-AWS",
  "presentation": {
    "id": "ai-vulnerability-explainer",
    "kind": "Application security · Local AI integration",
    "summary": "From an HTTP request to measured evidence, reference remediation, and a carefully qualified next step.",
    "image": "projects/ai-vulnerability-explainer/cover.svg",
    "demo": "projects/ai-vulnerability-explainer/",
    "metric": "23 tests · 4 check categories",
    "route": "Request → Evidence → Explain → Fix → Retest"
  }
},
    {
      "slug": "vendor-risk",
      "name": "Third-Party Risk Assessment",
      "subtitle": "Public-source Notion assessment for a fictional SaaS buyer",
      "tags": [
        "Vendor Due Diligence",
        "Evidence Review",
        "Risk Decisions"
      ],
      "category": "assurance",
      "summary": "Thirty questions, a transparent scoring model and a conditional onboarding decision grounded in public evidence.",
      "points": [
        "Designed a 30-question assessment and reusable questionnaire, distinguishing supported capabilities, partial answers and unknown evidence.",
        "Calculated evidence coverage separately from published support; unresolved critical questions block sensitive-data approval.",
        "Documented sources, contractual and tenant-verification requests, proposed owners and the limits of public-source assurance."
      ],
      "link": "https://github.com/shassanahmed93-rgb/grc-cloud-assurance-project/tree/main/projects/vendor-risk",
      "presentation": {
        "id": "vendor-risk",
        "kind": "Public-source research · Fictional buyer",
        "summary": "Thirty questions, a transparent scoring model and a conditional onboarding decision grounded in public evidence.",
        "image": "projects/vendor-risk/cover.svg",
        "demo": "projects/vendor-risk/",
        "study": "projects/vendor-risk/?view=overview"
      }
    },
    {
      "slug": "aws-soc2",
      "name": "AWS–SOC 2 Evidence Mapping",
      "subtitle": "Selected criterion mappings and evidence collection design",
      "tags": [
        "AWS",
        "SOC 2",
        "Shared Responsibility",
        "Evidence"
      ],
      "category": "cloud",
      "summary": "Twelve control workpapers connect cloud implementation to evidence requirements, tests and assurance limits.",
      "points": [
        "Mapped twelve selected criteria to cloud control procedures, ownership, shared responsibility and evidence requests.",
        "Provided read-only collection tooling with offline dry-run, account verification and output hashing; no live collection was performed.",
        "Kept all live-evidence requests Not collected while using labeled synthetic fixtures to demonstrate review technique."
      ],
      "link": "https://github.com/shassanahmed93-rgb/grc-cloud-assurance-project/tree/main/projects/aws-soc2",
      "presentation": {
        "id": "aws-soc2",
        "kind": "Portfolio simulation · Synthetic evidence",
        "summary": "Twelve control workpapers connect cloud implementation to evidence requirements, tests and assurance limits.",
        "image": "projects/aws-soc2/cover.svg",
        "demo": "projects/aws-soc2/",
        "study": "projects/aws-soc2/?view=overview"
      }
    },
    {
      "slug": "incident-tabletop",
      "name": "Cloud Credential Incident Tabletop",
      "subtitle": "Original scripted scenario with facilitator materials",
      "tags": [
        "Incident Response",
        "Tabletop",
        "Communications"
      ],
      "category": "assurance",
      "summary": "Walk a cloud credential incident through eight injects, model decisions and an evidence-based improvement plan.",
      "points": [
        "Authored eight scenario injects on a fictional 120-minute clock, covering triage, containment, uncertain impact and recovery.",
        "Created a facilitator guide, decision-log and observer templates, plus a sample holding statement and three open improvement actions.",
        "Clearly separated model responses from participant observations; no actual exercise performance or response times are claimed."
      ],
      "link": "https://github.com/shassanahmed93-rgb/grc-cloud-assurance-project/tree/main/projects/incident-tabletop",
      "presentation": {
        "id": "incident-tabletop",
        "kind": "Portfolio simulation · Synthetic evidence",
        "summary": "Walk a cloud credential incident through eight injects, model decisions and an evidence-based improvement plan.",
        "image": "projects/incident-tabletop/cover.svg",
        "demo": "projects/incident-tabletop/",
        "study": "projects/incident-tabletop/?view=overview"
      }
    },
    {
      "slug": "internal-audit",
      "name": "Cloud Controls Mock Internal Audit",
      "subtitle": "Ten fixture-based workpapers and a corrective-action follow-up plan",
      "tags": [
        "Internal Audit",
        "Control Testing",
        "Corrective Actions"
      ],
      "category": "assurance",
      "summary": "Inspect ten audit workpapers and see why missing evidence can change an assurance conclusion.",
      "points": [
        "Built ten workpapers with criteria, populations, samples, evidence links, findings and retest requirements.",
        "Derived two passes, five failures and three inconclusive results from synthetic evidence; a paper recovery result does not prove a technical restore.",
        "Created eight proposed corrective actions with root-cause hypotheses, owners, deadlines and explicit evidence-based closure gates."
      ],
      "link": "https://github.com/shassanahmed93-rgb/grc-cloud-assurance-project/tree/main/projects/internal-audit",
      "presentation": {
        "id": "internal-audit",
        "kind": "Portfolio simulation · Synthetic evidence",
        "summary": "Inspect ten audit workpapers and see why missing evidence can change an assurance conclusion.",
        "image": "projects/internal-audit/cover.svg",
        "demo": "projects/internal-audit/",
        "study": "projects/internal-audit/?view=overview"
      }
    },
    {
      "name": "Cloud Assurance Lab",
      "subtitle": "Synthetic cloud SaaS assurance case study with an interactive executive briefing",
      "link": "https://github.com/shassanahmed93-rgb/grc-cloud-assurance-project",
      "tags": [
        "Risk Assessment",
        "Control Testing",
        "Evidence Traceability",
        "JavaScript",
        "CSV"
      ],
      "points": [
        "Connected eight risks to eight controls and test results, with five remediation findings assigned to owners and deadlines.",
        "Distinguished inherent, current residual and target exposure, retaining above-appetite risk until remediation is demonstrated.",
        "Built a filterable risk heat map, searchable register, CSV export and printable executive briefing; documented synthetic evidence and assessment limitations."
      ],
      "presentation": {
        "id": "assurance",
        "kind": "Interactive case study",
        "summary": "Follow eight cloud risks from control testing to executive decisions and remediation.",
        "metric": "8 risks → 5 findings",
        "route": "Risk → Control → Test → Decision",
        "demo": "projects/cloud-assurance/",
        "study": "https://github.com/shassanahmed93-rgb/grc-cloud-assurance-project/blob/main/docs/case-study.md"
      },
      "category": "governance"
    },
    {
      "name": "Cloud GRC OSCAL Platform",
      "subtitle": "Python and Flask dashboard for synthetic cloud findings and structured security documentation",
      "link": "https://github.com/shassanahmed93-rgb/cloud-grc-oscal-platform",
      "tags": [
        "Python",
        "Flask",
        "OSCAL",
        "NIST SP 800-53",
        "Pytest"
      ],
      "points": [
        "Built a searchable findings dashboard with illustrative likelihood × impact scoring, risk bands and control references.",
        "Added CSV export of visible findings and a downloadable example OSCAL System Security Plan in JSON.",
        "Included automated tests for the risk engine, dashboard and SSP export; uses synthetic findings, with no live AWS collection or compliance certification claim."
      ],
      "presentation": {
        "id": "oscal",
        "kind": "Python application · Synthetic findings",
        "summary": "Explore cloud finding prioritization, control references and an example OSCAL security plan.",
        "image": "https://raw.githubusercontent.com/shassanahmed93-rgb/cloud-grc-oscal-platform/main/screenshots/dashboard.png",
        "study": "https://github.com/shassanahmed93-rgb/cloud-grc-oscal-platform#readme"
      },
      "category": "cloud"
    },
    {
      "name": "Enterprise Risk Register and ISO 27001 ISMS Documentation Set",
      "subtitle": "Fictional global food manufacturer (6,200 employees, 14 plants, 9 countries)",
      "link": "https://github.com/shassanahmed93-rgb/grc-portfolio-to-show",
      "tags": [
        "ISO 31000",
        "ISO/IEC 27001:2022",
        "Annex A",
        "SoA",
        "GDPR",
        "KRIs"
      ],
      "points": [
        "Built an ISO 31000-aligned enterprise risk register of 75 risks across 13 categories (56 cyber), with 5x5 inherent and residual scoring, risk appetite checks, treatment plans, owners, and key risk indicators (KRIs).",
        "Wrote a risk assessment summary for leadership: 12 risks outside appetite, ransomware as the top residual risk, 22 risks relying on weak controls, and 4 overdue treatment actions.",
        "Mapped register risks to all 93 ISO/IEC 27001:2022 Annex A controls in a formula-driven workbook (draft Statement of Applicability) and defined the ISMS scope under clauses 4.1 to 4.3.",
        "Drafted Access Control and Incident Response policies tied to Annex A controls and register KRIs, including joiner/mover/leaver rules, privileged access, severity levels, and the 72-hour GDPR notification clock.",
        "Performed a GDPR-based privacy gap assessment across 18 requirements, with a prioritised remediation roadmap."
      ],
      "presentation": {
        "id": "isms",
        "kind": "Documentation case study",
        "summary": "An enterprise risk register and connected ISMS documentation for a fictional manufacturer.",
        "metric": "75 enterprise risks",
        "route": "Scope → Risk register → Controls → Policies",
        "study": "https://github.com/shassanahmed93-rgb/grc-portfolio-to-show/blob/main/risk-assessment-summary.md"
      },
      "category": "governance"
    },
    {
      "name": "Journal API on AWS: Terraform, EKS, CI/CD, OpenTelemetry",
      "subtitle": "FastAPI and PostgreSQL journaling API with AI-powered entry analysis, deployed to AWS",
      "link": "https://github.com/shassanahmed93-rgb/journal-starter",
      "tags": [
        "AWS",
        "Terraform",
        "EKS",
        "GitHub Actions",
        "OIDC",
        "OpenTelemetry"
      ],
      "points": [
        "Deployed the API to AWS with Terraform (infrastructure as code) on Amazon EKS behind an Application Load Balancer with an ACM TLS certificate.",
        "Built an automated GitHub Actions pipeline (test, build, deploy) using OIDC federation to ECR and EKS with no long-lived keys; passed on main with a recorded production deployment. Added OpenTelemetry observability (dashboard, X-Ray traces, alarms).",
        "Secured the environment: RDS in private subnets reachable only from the app tier, secrets in AWS Secrets Manager, an admin token on destructive endpoints, and SSO with a restricted EKS API for administrators.",
        "Verified live: an independent Learn to Cloud verifier confirmed the public HTTPS API (create entry, AI analysis, and /version matching the deployed commit). Resources were deleted afterwards to avoid ongoing cost.",
        "Documented a known limitation (shared bearer tokens) and the fix: Cognito/OIDC with per-user data isolation."
      ],
      "presentation": {
        "id": "journal",
        "kind": "AWS deployment · Resources retired",
        "summary": "Infrastructure automation, identity federation and observability for a cloud API.",
        "metric": "Terraform → AWS",
        "route": "GitHub Actions → ECR → EKS → RDS",
        "study": "https://github.com/shassanahmed93-rgb/journal-starter#readme"
      },
      "category": "cloud"
    },
    {
      "name": "Phishing Incident Response Playbook",
      "subtitle": "Evidence-led BEC response simulation with interactive walkthrough and synthetic artifacts",
      "link": "https://github.com/shassanahmed93-rgb/phishing-incident-response-playbook",
      "tags": [
        "Incident Response",
        "Phishing / BEC",
        "NIST SP 800-61",
        "MITRE ATT&CK",
        "Synthetic Evidence"
      ],
      "category": "assurance",
      "summary": "Walk a fictional phishing incident through triage, containment, recovery, and lessons learned with decision gates and realistic sanitized evidence.",
      "points": [
        "One-page response checklist, end-to-end playbook, severity gates, decision flows, roles/RACI, and communication/evidence templates.",
        "Fictional BEC scenario with UTC timeline and synthetic mail, identity, mailbox, endpoint, and finance evidence plus SHA-256 manifest.",
        "NIST SP 800-61 Rev. 3 and selected MITRE ATT&CK mapping, with confidence, scope, and evidence limitations documented."
      ],
      "presentation": {
        "id": "phishing-ir",
        "kind": "Interactive incident response case study · Synthetic evidence",
        "summary": "Follow a credential phishing and payment-change attempt from report intake through containment and controlled recovery.",
        "metric": "6 response phases",
        "route": "Intake → Triage → Contain → Recover",
        "image": "projects/phishing-ir/cover.svg",
        "demo": "projects/phishing-ir/",
        "study": "https://github.com/shassanahmed93-rgb/phishing-incident-response-playbook"
      }
    },
    {
      "name": "GRC Sentinel",
      "category": "governance",
      "link": null,
      "points": [
        "Compare inherent and residual risk on 5×5 heat maps, apply organization-specific appetite thresholds, and track treatment owners and due dates.",
        "Link versioned, SHA-256-verified evidence to controls, risks, and audit workpapers. Track review and expiry dates.",
        "Manage audit workpapers, evidence requests, findings, and remediation. Record risk acceptances with an approver rationale and expiry.",
        "The source repository is private. The authenticated demo runs in an isolated local test environment. The public walkthrough explains the project with an illustrative example."
      ],
      "presentation": {
        "id": "grc-sentinel",
        "kind": "Application · Private source",
        "summary": "A private GRC application that links organization-level risk scoring, evidence integrity, and audit remediation.",
        "metric": "Risk → evidence → finding → remediation",
        "route": "Score → Verify → Track → Review",
        "study": "/projects/grc-sentinel/"
      },
      "tags": [
        "Risk scoring",
        "Evidence integrity",
        "Audit workflows",
        "Role-based access"
      ]
    },
    {
      "name": "Journal API · CloudFormation Deployment",
      "category": "cloud",
      "link": "https://github.com/shassanahmed93-rgb/journal-api-aws",
      "points": [
        "A second Journal API architecture with API Gateway, EC2, and private PostgreSQL."
      ],
      "presentation": {
        "id": "journal-cloudformation",
        "kind": "Cloud deployment · Resources retired",
        "summary": "A second Journal API architecture with API Gateway, EC2, and private PostgreSQL.",
        "metric": "API Gateway → EC2 → private RDS",
        "route": "Architecture and workflow",
        "study": "https://github.com/shassanahmed93-rgb/journal-api-aws#readme"
      }
    },
    {
      "name": "Linux CTF Practice",
      "category": "practice",
      "link": "https://github.com/shassanahmed93-rgb/linux-ctfs",
      "points": [
        "Linux and cloud practice covering log analysis, permissions, and network services."
      ],
      "presentation": {
        "id": "linux-ctf",
        "kind": "Hands-on learning · Learn to Cloud fork",
        "summary": "Linux and cloud practice covering log analysis, permissions, and network services.",
        "metric": "18 challenges available in the lab",
        "route": "Learning exercise",
        "study": "https://github.com/shassanahmed93-rgb/linux-ctfs#readme"
      }
    },
    {
      "slug": "access-review-pro",
      "name": "AccessReview Pro | Quarterly Access Review Simulation",
      "subtitle": "SOX-oriented ITGC access review workflow · Fictional data",
      "category": "assurance",
      "tags": ["Access Reviews", "ITGC / SOX", "AWS IAM", "GitHub", "Python", "Evidence Integrity"],
      "summary": "Reconcile AWS IAM and GitHub inventories to a fictional HR roster, surface review exceptions, and retain evidence with verifiable hashes.",
      "points": [
        "Designed a repeatable workflow for system inventory, email-based identity reconciliation, exception review, and evidence retention.",
        "The sample bundle contains 15 synthetic inventory records and seven surfaced exceptions across AWS IAM and GitHub.",
        "Produces CSV/JSON evidence and a SHA-256 manifest; reviewer decisions remain open for human validation. This is a portfolio simulation, not a compliance conclusion."
      ],
      "link": "projects/access-review-pro/",
      "presentation": {
        "id": "access-review-pro",
        "kind": "Access review control simulation · Fictional data",
        "summary": "Follow a quarterly access review from population collection and roster reconciliation through exception investigation and evidence retention.",
        "metric": "15 synthetic records · 7 sample exceptions",
        "route": "Collect → Reconcile → Review → Sign off → Retain",
        "study": "https://github.com/shassanahmed93-rgb/access-review-pro"
      }
    },
    {
      "slug": "nexaflow-soc2-readiness",
      "name": "NexaFlow | SOC 2 Readiness & Client Onboarding",
      "subtitle": "End-to-end SOC 2 readiness simulation for a fictional 40-person SaaS company",
      "category": "assurance",
      "tags": [
        "SOC 2",
        "Trust Services Criteria",
        "Type II Readiness",
        "Policy Development",
        "Control Mapping",
        "Evidence Management"
      ],
      "summary": "A practical client-readiness starter kit covering system scoping, category selection, ten core policies, mapped controls, evidence requests, kickoff materials and a 30-day delivery plan.",
      "points": [
        "Defined a proposed system boundary and justified Security, Availability and Confidentiality in scope, with Privacy and Processing Integrity subject to further validation.",
        "Created ten policy drafts, an illustrative control matrix, an evidence request list and a 30-day milestone tracker with accountable owners.",
        "Prepared a client kickoff deck and five-minute narration script. The recording remains outstanding. This is a fictional readiness simulation, not an audit or compliance conclusion."
      ],
      "link": "https://github.com/shassanahmed93-rgb/grc-portfolio-to-show/tree/main/projects/nexaflow-soc2",
      "presentation": {
        "id": "nexaflow-soc2-readiness",
        "kind": "SOC 2 readiness · Fictional SaaS client",
        "summary": "Take a 40-person SaaS company from initial scope decisions to control ownership, evidence planning and a 30-day readiness roadmap.",
        "metric": "10 policies · Control matrix · 30-day plan",
        "route": "Scope → Criteria → Policies → Controls → Evidence → Kickoff",
        "study": "https://github.com/shassanahmed93-rgb/grc-portfolio-to-show/tree/main/projects/nexaflow-soc2"
      }
    },
    {
      "slug": "propertyfin-risk-assessment",
      "name": "PropertyFin Enterprise Risk Assessment",
      "subtitle": "Enterprise risk assessment for a fictional property valuation fintech",
      "category": "assurance",
      "tags": ["Enterprise Risk", "Risk Register", "Control Assessment", "GLBA", "CCPA/CPRA", "GDPR"],
      "summary": "A complete risk assessment workflow covering 18 assets, 10 threat scenarios, a 5×5 scoring model, control effectiveness, treatment planning, and executive risk acceptance.",
      "points": [
        "Inventoried 18 business and technology assets and classified ten categories of data across confidentiality, integrity, and availability needs.",
        "Documented ten threat scenarios with inherent and residual likelihood/impact scores, named risk owners, treatment actions, target dates, and review dates.",
        "Assessed controls across design adequacy, implementation, operating effectiveness, and evidence quality; mapped key risks to GLBA, CCPA/CPRA, and GDPR themes.",
        "Prepared an executive summary and a time-bound, explicitly fictional risk acceptance record with compensating controls and a 31 March 2027 review date."
      ],
      "link": "https://github.com/shassanahmed93-rgb/propertyfin-enterprise-risk-assessment",
      "presentation": {
        "id": "propertyfin-risk-assessment",
        "kind": "Enterprise risk assessment · Fictional fintech",
        "summary": "Follow a property valuation fintech from asset inventory and threat scenarios to control assessment, treatment decisions, and executive reporting.",
        "image": "projects/propertyfin-risk-assessment/cover.svg",
        "demo": "projects/propertyfin-risk-assessment/",
        "study": "https://github.com/shassanahmed93-rgb/propertyfin-enterprise-risk-assessment",
        "metric": "18 assets · 10 risks · 1 accepted risk",
        "route": "Scope → Identify → Score → Assess → Treat → Report"
      }
    },
    {
      "slug": "cyber-insurance-underwriting",
      "name": "Cyber Insurance Underwriting Assessment",
      "subtitle": "Comparative public-disclosure assessment of MGM Resorts International and Caesars Entertainment",
      "category": "assurance",
      "tags": ["Cyber Risk", "Insurance Underwriting", "Risk Scoring", "SEC Filings", "Evidence Analysis"],
      "summary": "Translate public cybersecurity disclosures into underwriting questions, qualitative loss scenarios, and a transparent weighted risk score.",
      "points": [
        "Produced two company-specific underwriting memos covering governance, loss scenarios, CISO questions, recommendations and information required before binding.",
        "Applied a six-category weighted rubric and recorded 61/100 for MGM and 65/100 for Caesars as provisional public-evidence scores, not actual security maturity ratings.",
        "Built structured company-score and evidence-register datasets, a data dictionary, and a browser-based comparison dashboard. Public disclosure gaps are treated as unknowns, not proof of missing controls."
      ],
      "link": "https://github.com/shassanahmed93-rgb/cyber-insurance-underwriting-assessment",
      "presentation": {
        "id": "cyber-insurance-underwriting",
        "kind": "Cyber risk analysis · Public-source underwriting",
        "summary": "Compare two hospitality operators using incident disclosures, governance evidence, risk scenarios and a consistent scoring rubric.",
        "demo": "projects/cyber-insurance-underwriting/",
        "study": "https://github.com/shassanahmed93-rgb/cyber-insurance-underwriting-assessment",
        "metric": "2 companies · 6 categories · 61 vs 65 / 100",
        "route": "Disclosures → Evidence → Scoring → Underwriting questions"
      }
    },
    {
      "slug": "multi-framework-control-engineering",
      "name": "Multi-Framework Control Engineering",
      "subtitle": "Machine-readable security controls · JSON Schema · Python · GitHub Actions",
      "category": "assurance",
      "tags": ["GRC Engineering", "JSON Schema", "Python", "GitHub Actions", "ISO 27001", "SOC 2", "NIST CSF 2.0"],
      "summary": "A control-engineering prototype that defines 25 fictional security controls once, validates them against a schema, and generates a control catalogue and framework coverage matrix.",
      "points": [
        "Modelled 25 controls with stable IDs, statements, accountable owners, test procedures, evidence sources, and illustrative framework references.",
        "Built JSON Schema validation, Python validation and unit tests, generated Markdown documentation, and a read-only FastAPI interface.",
        "Verified both sides of the CI quality gate: the valid baseline passed, while a deliberately malformed owner field was rejected by schema validation in an isolated demonstration pull request."
      ],
      "link": "projects/multi-framework-control-engineering/",
      "presentation": {
        "id": "multi-framework-control-engineering",
        "kind": "GRC engineering · Portfolio prototype",
        "summary": "See how a structured control library can be validated, tested, mapped, and documented through an automated engineering workflow.",
        "image": "projects/multi-framework-control-engineering/cover.svg",
        "demo": "projects/multi-framework-control-engineering/",
        "study": "https://github.com/shassanahmed93-rgb/multi-framework-control-engineering",
        "metric": "25 controls · 3 framework references · CI pass + fail",
        "route": "Define → Validate → Test → Generate → Review"
      }
    },
  ],
  "certifications": [
    {
      "name": "Certified GRC Engineer – Auditor Specialty (CGE-AUD)",
      "issuer": "GRC Engineering Club · Dec 2026",
      "id": "cgeaud-c7a363c4-b451-1db6-2b16-cf1d2bcdbd32",
      "featured": true
    },
    {
      "name": "Certified GRC Engineer – Foundations (CGE-F)",
      "issuer": "GRC Engineering Club · Dec 2026",
      "id": "cgefoundations-30bf729c-2532-a07f-68a7-8ed7469c89e6"
    },
    {
      "name": "IIAS Certificate in AI Security Fundamentals",
      "issuer": "International Initiative for Augmented Security · Nov 2026",
      "id": "IIAS-AISF-U4BV-48R7"
    },
    {
      "name": "Zero Touch API Governance",
      "issuer": "AI Security University · Nov 2026",
      "id": "e5ac9eb5-8dc6-4b33-a1ca-ce24db1f4ecb"
    },
    {
      "name": "Certified PISF Associate",
      "issuer": "National CERT, Government of Pakistan · Nov 2026",
      "id": "PKC-mqiT4Hpjx1"
    },
    {
      "name": "Generative AI for Cybersecurity Professionals",
      "issuer": "Empire Cybersecurity · Nov 2026",
      "id": "M3TK-2E54-6Q6Z-8GQQ"
    },
    {
      "name": "AWS Certified Cloud Practitioner (CLF-C02)",
      "issuer": "Amazon Web Services (AWS)",
      "featured": true
    },
    {
      "name": "Empire Certified GRC Analyst (ECGRC)",
      "issuer": "Empire Cybersecurity",
      "id": "EC-3C0FFC29D619",
      "featured": true
    },
    {
      "name": "Certified GRC Practitioner – GRC Fundamentals",
      "issuer": "CyberExam",
      "id": "CERT-2026-29111",
      "featured": true
    },
    {
      "name": "ISO/IEC 27001:2022 Implementation",
      "issuer": "Empire Cybersecurity",
      "id": "Z9UO-DC50-X2E7-X95Q"
    },
    {
      "name": "ISO/IEC 27701 Lead Auditor (Training Course)",
      "issuer": "Mastermind"
    },
    {
      "name": "SOC 2 Compliance and Readiness",
      "issuer": "Empire Cybersecurity"
    },
    {
      "name": "NIST Cybersecurity Framework (CSF) 2.0",
      "issuer": "Empire Cybersecurity"
    },
    {
      "name": "PCI DSS 4.0.1 Implementation and Validation",
      "issuer": "Empire Cybersecurity"
    },
    {
      "name": "GRC Foundations",
      "issuer": "ISC2"
    },
    {
      "name": "Managing Governance, Risk and Compliance (GRC)",
      "issuer": "Kennesaw State University"
    },
    {
      "name": "GRC Fundamentals",
      "issuer": "Packt"
    },
    {
      "name": "AI Security & Governance Certified",
      "issuer": ""
    },
    {
      "name": "Google Cybersecurity Professional Certificate",
      "issuer": "Google / Coursera"
    },
    {
      "name": "Junior Cybersecurity Analyst Career",
      "issuer": "Cisco"
    },
    {
      "name": "Cybersecurity Analyst Program (Red & Blue Team Operations)",
      "issuer": "Udemy"
    }
  ],
  "skills": [
    {
      "group": "Governance & Risk",
      "items": [
        "Governance, Risk & Compliance (GRC)",
        "Enterprise & IT Risk Management",
        "Risk Assessment & Treatment",
        "Risk Registers",
        "Control Assessment",
        "Third-Party / Vendor Risk Management",
        "Key Risk Indicators (KRIs)",
        "Risk Appetite & Scoring",
        "IT Governance",
        "Security Policies & Standards"
      ]
    },
    {
      "group": "Frameworks & Standards",
      "items": [
        "ISO/IEC 27001:2022",
        "ISO/IEC 27701 (PIMS)",
        "NIST CSF 2.0",
        "NIST RMF",
        "SOC 2",
        "PCI DSS 4.0.1",
        "COBIT",
        "ISO 31000",
        "GDPR",
        "HIPAA"
      ]
    },
    {
      "group": "Compliance & Audit",
      "items": [
        "Policy & Procedure Development",
        "Statement of Applicability (SoA)",
        "Annex A Control Mapping",
        "Gap Assessment",
        "Internal Audit Support",
        "Audit Evidence & Documentation",
        "ISMS/PIMS Auditing",
        "SOC 2 Readiness",
        "Compliance Monitoring",
        "Data Privacy & Protection",
        "Regulatory Compliance",
        "Security Awareness Training",
        "AI Governance"
      ]
    },
    {
      "group": "Cloud Security",
      "items": [
        "AWS Cloud Fundamentals",
        "AWS Shared Responsibility Model",
        "Identity & Access Management (IAM)",
        "Cloud Security & Compliance",
        "Cloud Governance",
        "Cloud Cost Management"
      ]
    },
    {
      "group": "Security Operations",
      "items": [
        "SIEM Monitoring",
        "Vulnerability Assessment",
        "Incident Response Coordination",
        "Network Security Analysis",
        "Penetration Testing Fundamentals",
        "Web Application Security (SQL Injection)",
        "Linux"
      ]
    },
    {
      "group": "Professional",
      "items": [
        "Stakeholder Management",
        "Executive & Regulator Communication",
        "Crisis Management",
        "Technical Writing & Documentation",
        "Team Leadership",
        "Project Management"
      ]
    }
  ],
  "education": [
    {
      "degree": "Master of Arts (MA), Mass Communication / Media Studies",
      "school": "University of Karachi",
      "year": "2016"
    },
    {
      "degree": "Bachelor of Arts (BA), Mass Communication / Media Studies",
      "school": "University of Karachi",
      "year": "2015"
    }
  ]
};
