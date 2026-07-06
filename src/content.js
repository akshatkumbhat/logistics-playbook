// ---------------------------------------------------------------------------
// The Logistics IT Support Playbook — content layer
//
// EVERY fact, example, number, vendor, and URL in this file is drawn strictly
// from the pasted research report ("Logistics IT Operations: The Application
// Support and Continuous Improvement Coordinator Guide"). Nothing is invented.
// Where the report does not supply something a feature needs, it is marked
// with a literal "[gap]" note rather than fabricated.
// ---------------------------------------------------------------------------

// Shared resource links (exact URLs from the report's body / works cited).
export const RESOURCES = {
  peoplecert: {
    label: "ITIL 4 Foundation — PeopleCert (official, ~$690)",
    url: "https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-foundation-2565",
  },
  simplilearn: {
    label: "Free ITIL 4 Foundation Course — Simplilearn",
    url: "https://www.simplilearn.com/free-itil-v-four-course-skillup",
  },
  snDeveloper: {
    label: "ServiceNow Developer Site (free PDI)",
    url: "https://developer.servicenow.com",
  },
  nowLearning: {
    label: '"Welcome to ServiceNow" — Now Learning portal',
    url: "https://nowlearning.servicenow.com",
  },
  rutgers: {
    label: "Supply Chain Logistics — Rutgers (Coursera, free to audit)",
    url: "https://www.coursera.org/learn/supply-chain-logistics",
  },
  mitx: {
    label: "Supply Chain Fundamentals — MITx (edX, free to audit)",
    url: "https://www.edx.org/learn/supply-chain-management",
  },
  leanSixSigma: {
    label: "Lean Six Sigma Yellow Belt — TU Munich (edX, free to audit)",
    url: "https://www.classcentral.com/index.php/course/manufacturing-technische-universitat-munchen-lean-8447",
  },
};

// The four ITIL practices an L2 coordinator lives in (Layer 2 table).
// Used as the source of truth for the Module 3 sorter.
export const ITIL_PRACTICES = [
  {
    id: "incident",
    name: "Incident Management",
    definition:
      "Restoring normal service operation as quickly as possible after an unplanned interruption.",
    example:
      "The outbound conveyor scanner is refusing to read barcodes, halting the shipping lane entirely. The immediate goal is to get the scanner working, even if it requires a temporary reboot.",
    mistake:
      'Treating a recurring, identical incident as a "one-off" rather than logging it for Problem Management analysis.',
  },
  {
    id: "problem",
    name: "Problem Management",
    definition:
      "Identifying the root cause of one or more incidents to prevent recurrences or formulate permanent workarounds.",
    example:
      "Investigating why the scanner failed. Analysis reveals a recent firmware update causes memory leaks after 8 hours of continuous use.",
    mistake:
      "Jumping to solutions and implementing unverified fixes without performing a proper, structured root cause analysis.",
  },
  {
    id: "change",
    name: "Change Enablement",
    definition:
      "Maximizing successful service changes while carefully managing risk to the live production environment.",
    example:
      "Scheduling a controlled, approved rollback of the scanner firmware during the warehouse's scheduled Sunday morning maintenance window.",
    mistake:
      'Making unapproved "quick fixes" directly in the live production environment, causing unexpected downstream outages.',
  },
  {
    id: "request",
    name: "Service Request Management",
    definition:
      "Handling predefined, routine, user-initiated requests for service provisions or information.",
    example:
      "A warehouse supervisor submits a standard ticket requesting base-level ERP access for five newly hired forklift drivers.",
    mistake:
      'Categorizing a routine request for access as an "Incident," which severely skews SLA reporting metrics and misrepresents system stability.',
  },
];

// Scenarios for the interactive sorter (Module 3). Each maps to one practice
// id above. Scenarios are taken from / grounded in the report's examples.
export const SORTER_SCENARIOS = [
  {
    text: "The outbound conveyor scanner refuses to read barcodes, halting the shipping lane entirely. You need it working now — even a temporary reboot.",
    answer: "incident",
    reason:
      "An unplanned interruption is stopping operations; the goal is to restore service as fast as possible. That is Incident Management.",
  },
  {
    text: "You investigate why that scanner keeps failing and discover a recent firmware update causes memory leaks after ~8 hours of continuous use.",
    answer: "problem",
    reason:
      "You are hunting the underlying root cause behind recurring incidents to prevent recurrence — Problem Management.",
  },
  {
    text: "You schedule a controlled, approved rollback of the scanner firmware during the warehouse's Sunday morning maintenance window.",
    answer: "change",
    reason:
      "You are making a managed, approved change to the live environment while controlling risk — Change Enablement.",
  },
  {
    text: "A warehouse supervisor submits a standard ticket requesting base-level ERP access for five newly hired forklift drivers.",
    answer: "request",
    reason:
      "This is a predefined, routine, user-initiated provision of access — Service Request Management. Logging it as an incident would skew SLA metrics.",
  },
  {
    text: "The primary ERP→WMS integration severs and no new orders can drop to the floor. You act immediately to restore the flow.",
    answer: "incident",
    reason:
      "A live, unplanned outage of a core function — restoring service is the priority, so it is an Incident (a P1 one).",
  },
  {
    text: "After repeated TMS-to-ERP failures, you gather payload data and work with the master-data team to add a hard validation rule at the source.",
    answer: "problem",
    reason:
      "Engineering out the recurring root cause rather than firefighting individual failures is Problem Management.",
  },
];

// SLA Priority Matrix (Layer 3 table) — Module 4.
export const SLA_MATRIX = [
  {
    id: "P1",
    level: "P1 — Critical",
    impactUrgency:
      "High Impact / High Urgency (Entire facility or core function is down)",
    response: "10 – 15 minutes",
    resolution: "4 hours",
    scenario:
      "The primary ERP to WMS integration severs; no new orders can drop to the warehouse floor for picking.",
  },
  {
    id: "P2",
    level: "P2 — High",
    impactUrgency: "High Impact / Medium Urgency (Major function degraded, no workaround)",
    response: "30 – 60 minutes",
    resolution: "8 hours",
    scenario:
      "A primary shipping carrier's API is timing out, halting 30% of shipments, though other carriers remain functional.",
  },
  {
    id: "P3",
    level: "P3 — Medium",
    impactUrgency: "Medium Impact / Low Urgency (Single user affected, workaround exists)",
    response: "2 – 4 business hours",
    resolution: "3 business days",
    scenario:
      "A logistics manager cannot generate a specific custom inventory report, but an alternate standard report provides the necessary data.",
  },
  {
    id: "P4",
    level: "P4 — Low",
    impactUrgency: "Low Impact / Low Urgency (Cosmetic issue or scheduled maintenance)",
    response: "1 business day",
    resolution: "5 – 10 business days",
    scenario:
      "A request to change the color layout and font size on the warehouse performance dashboard.",
  },
];

// Supply-chain systems for the Module 6 flow diagram. Order reflects the
// report's end-to-end flow: ERP → WMS → TMS/YMS → carrier.
export const SUPPLY_CHAIN_NODES = [
  {
    id: "erp",
    name: "ERP",
    full: "Enterprise Resource Planning",
    vendors: ["SAP", "Oracle"],
    does: "The ultimate financial and operational system of record — accounting, broad procurement, and master data governance. The order is recorded here as the financial truth, then transmitted onward.",
    breaks:
      "In SAP, exchanges rely on IDocs. A Status 51 error = a data failure (the IDoc arrived but business logic rejected it, e.g. billing a customer on credit hold). A Status 29 = a configuration failure (Partner Profile missing/mis-mapped). A subtler danger is the \"silent failure\": a dropped VPN tunnel lets an order fall into an unmonitored dead-letter queue, surfacing only weeks later at reconciliation.",
  },
  {
    id: "wms",
    name: "WMS",
    full: "Warehouse Management System",
    vendors: ["Manhattan Associates", "Blue Yonder"],
    does: "Directs the physical movement of inventory inside the four walls — receiving, put-away, slotting, picking, and packing. Receives pick/pack instructions from the ERP and confirms shipment back to it.",
    breaks:
      "Usually breaks on bad master data from the ERP: wrong product dimensions make the cartonization logic force a huge item into a tiny box, halting the packing line. Hardware-software handshakes also fail — handheld RF scanners lose the WMS server over Wi-Fi dead zones or access-point interference, generating urgent \"system freezing\" tickets.",
  },
  {
    id: "tms",
    name: "TMS",
    full: "Transportation Management System",
    vendors: ["Descartes", "Oracle TM", "3Gtms"],
    does: "Plans, routes, and optimizes freight moving outside the warehouse — selects the cheapest/fastest carrier, consolidates loads, and manages freight audits.",
    breaks:
      "Rating-engine failures: the system can't calculate a cost and halts routing if a carrier contract has expired in the database or a real-time pricing API times out. EDI 214 failures also occur — if en-route tracking updates don't parse due to mapping errors, customer service is blind to high-value freight.",
  },
  {
    id: "yms",
    name: "YMS",
    full: "Yard Management System",
    vendors: ["[gap] — the report does not name specific YMS vendors"],
    does: "Bridges WMS and TMS by managing vehicles and trailers in the physical yard — which trailer backs into which dock door, empty vs. loaded status, and gate congestion.",
    breaks:
      "If the YMS fails to flip a dock door from \"Occupied\" to \"Available,\" inbound trucks queue indefinitely at the gate, racking up detention fees. Coordinators often manually override trailer statuses when RFID yard scanners can't read a mud-covered tag.",
  },
  {
    id: "fleet",
    name: "Fleet / Telematics",
    full: "Fleet Maintenance & Telematics Systems",
    vendors: ["Samsara", "Trimble"],
    does: "For private fleets: tracks GPS, decodes engine fault codes, and manages Hours of Service (HOS) for drivers via Electronic Logging Devices (ELD).",
    breaks:
      "Telematics sync issues: if ELD hardware loses cellular signal in a remote area, HOS logs never reach the cloud, putting the driver at risk of failing a DOT roadside inspection. If DVIRs aren't submitted (app crashes), the back-office preventive-maintenance logic won't generate mechanic work orders.",
  },
];

// EDI transactions ride the arrows between systems (Module 6).
export const EDI_TRANSACTIONS = [
  {
    code: "EDI 850",
    name: "Purchase Order",
    desc: "The initial, inbound order transmitted from a retail customer to the supplier's ERP.",
  },
  {
    code: "EDI 940",
    name: "Warehouse Shipping Order",
    desc: "The ERP instructs the WMS to execute the physical picking and packing of the order.",
  },
  {
    code: "EDI 945",
    name: "Warehouse Shipping Advice",
    desc: "The WMS informs the ERP that goods have shipped, triggering inventory reduction and financial invoicing.",
  },
  {
    code: "EDI 856",
    name: "Advance Ship Notice (ASN)",
    desc: "The ERP alerts the end customer that the truck is en route, detailing the exact contents of the shipment. Failing to send it in retail often triggers automatic chargebacks from partners like Walmart or Target.",
  },
  {
    code: "EDI 204",
    name: "Motor Carrier Load Tender",
    desc: "The TMS formally requests a trucking company to accept and transport the load.",
  },
  {
    code: "EDI 214",
    name: "Shipment Status Message",
    desc: "The trucking company provides continuous, en-route GPS tracking updates back to the TMS.",
  },
];

// ServiceNow PDI hands-on checklist (Layer 4) — Module 5.
export const SERVICENOW_CHECKLIST = [
  {
    id: "sn-setup",
    title: "Get and configure a free PDI",
    detail:
      'Go to the ServiceNow Developer Site and click "Sign Up and Start Building." Verify your account by email, log in, and click "Request Instance" — pick the latest release (e.g. Washington DC or Yokohama). Log in with the default "admin" credentials, and make sure your portal role is "Admin," not the restricted "App Engine Studio Creator." Warning: PDIs are reclaimed after 10 consecutive days of inactivity; logging in resets the timer.',
  },
  {
    id: "sn-users",
    title: "Exercise 1 — User and Group Management",
    detail:
      'Under User Administration > Users, create three profiles: an L1 service desk agent, an L2 application support coordinator with the itil role, and a standard end-user (warehouse floor worker). Under User Administration > Groups, create a group "Application Support L2," assign the itil role to the group, and add the L2 user to it. This builds the foundational access-control model.',
  },
  {
    id: "sn-incident",
    title: "Exercise 2 — Simulate the Incident Lifecycle",
    detail:
      'Impersonate the end-user and submit an incident about a broken WMS scanner. Impersonate the L1 agent, triage it, and assign it to "Application Support L2." Impersonate the L2 coordinator: add a private Work Note with technical diagnostic steps, add an Additional Comment to update the end-user, and mark the incident "Resolved."',
  },
  {
    id: "sn-rule",
    title: "Exercise 3 — Configure a Business Rule",
    detail:
      'Under System Definition > Business Rules, create a rule that eliminates manual triage: if the Incident Category is "Network," automatically set the Assignment Group to "Network Support." This turns abstract ITIL into a verifiable platform skill.',
  },
];

// Interview bank (Layer 8) — Module 9.
export const INTERVIEW_BANK = [
  {
    category: "Scenario-Based",
    q: "Walk me through exactly how you would handle a P1 Critical incident where the WMS has completely stopped communicating with the ERP, halting all warehouse picking.",
    weak: 'Immediately claiming you would "fix the software code."',
    strong:
      'First, acknowledge the ticket within the 10–15 minute P1 SLA so the business knows IT is engaged. Second, tell the warehouse floor managers to start their manual, paper-based fallback so trucks don\'t idle at the docks. Third, investigate the integration-layer logs for stalled EDI 940s/945s to tell a Status 51 data error from a network timeout. If the logs point to a SaaS-side API failure, open a critical-severity vendor ticket with exact payload snapshots and timestamps to prevent pushback. Finally, once service is restored, open a Problem Management ticket to find the root cause and prevent recurrence.',
  },
  {
    category: "Technical / ITIL Knowledge",
    q: "Can you explain the practical difference between Incident Management, Problem Management, and Change Enablement in a logistics context?",
    weak: "Reciting textbook definitions with no operational analogy.",
    strong:
      "Use a firefighting analogy. An Incident is the active fire — a broken barcode scanner I replace immediately with a spare to restore work. Problem Management is the fire investigator — analyzing data to find why scanners keep breaking in aisle 4, e.g. a firmware memory leak. Change Enablement is writing the new fire code — following governance and CAB approval to roll out a permanent firmware patch to all 500 scanners in a Sunday maintenance window, without disrupting live production traffic.",
  },
  {
    category: "Continuous Improvement",
    q: "If you noticed our support team was drowning in 50 tickets a week solely for users locked out of the TMS, how would you address it?",
    weak: "Just answering the tickets faster.",
    strong:
      "Frame it with Lean IT: it's 'Waiting' waste for users and 'Skills' waste for L2. My immediate Kaizen would be a self-service password-reset portal — a 'Shift-Left' move that eliminates the ticket volume and drops MTTR to zero. If self-service isn't feasible in that TMS, I'd write a detailed Knowledge Base article so L1 resolves lockouts at first touch, keeping noise out of the L2 queue. Long-term, I'd run a Kepner-Tregoe IS/IS-NOT analysis to find why the lockouts happen — perhaps a misconfigured automated API script hammering the auth server and locking out humans.",
  },
  {
    category: "Systems Knowledge",
    q: "Explain the purpose of an EDI 856 and detail the business impact if it fails to transmit correctly.",
    weak: "Defining it without connecting failure to financial consequences.",
    strong:
      "An EDI 856 is an Advance Ship Notice (ASN), generated after the WMS confirms shipment via an EDI 945. The ERP transmits the 856 to the customer/retail partner so they know exactly what inventory is on the truck and when it arrives. If it fails due to a mapping error, the customer's receiving dock is blind to incoming freight — and in retail, a missing ASN often triggers severe automatic chargebacks and compliance fines from partners like Walmart or Target, hitting the bottom line directly.",
  },
];

// Month 1–4 roadmap (Layer 8) — the "Your Roadmap" view.
export const ROADMAP = [
  {
    month: "Month 1",
    title: "ITSM, ITIL & ServiceNow Foundations",
    focus: "Master the vocabulary and platforms of IT operations.",
    steps: [
      "Complete Simplilearn's free ITIL 4 Foundation course — understand the SVS, the Four Dimensions, and the Incident/Problem/Change distinctions.",
      "Register for a free ServiceNow Personal Developer Instance (PDI).",
      'Enroll in the free "Welcome to ServiceNow" course and spend real time in the PDI: create dummy users, configure assignment groups, and practice end-to-end incident logging and resolution.',
    ],
    links: [RESOURCES.simplilearn, RESOURCES.snDeveloper, RESOURCES.nowLearning],
  },
  {
    month: "Month 2",
    title: "Supply Chain Operations & Integration Basics",
    focus: "Master the business context of logistics.",
    steps: [
      'Audit Rutgers\' "Supply Chain Logistics" (Coursera), focusing on how warehousing and transportation interact.',
      'Audit MITx\'s "Supply Chain Fundamentals" (edX) for the math behind inventory and routing.',
      "Learn the EDI lifecycle by memory: 850 → 940 → 945 → 856 → 204 → 214, and how data flows across ERP, WMS, and TMS.",
    ],
    links: [RESOURCES.rutgers, RESOURCES.mitx],
  },
  {
    month: "Month 3",
    title: "Continuous Improvement & Analytical Troubleshooting",
    focus: "Shift from a reactive to a proactive, engineering mindset.",
    steps: [
      "Audit TU Munich's Lean Six Sigma Yellow Belt (edX); focus on the 8 wastes (TIMWOODS) and root cause analysis.",
      "Study the Kepner-Tregoe IS/IS-NOT matrix and practice applying it to complex hypothetical outages to build structured-deduction muscle memory.",
    ],
    links: [RESOURCES.leanSixSigma],
  },
  {
    month: "Month 4",
    title: "Resume Translation & Interview Preparation",
    focus: "Turn knowledge into industry-standard terminology and interview confidence.",
    steps: [
      "Translate your learning onto a functional resume — highlight hands-on ServiceNow PDI configuration, EDI document-lifecycle knowledge, and ITIL fluency.",
      "Rehearse the interview bank: scenario, technical/ITIL, continuous-improvement, and systems questions with strong-answer structure.",
    ],
    links: [],
  },
];

// Searchable glossary — every key term the report leans on.
export const GLOSSARY = [
  { term: "L1 / Service Desk", def: "The frontline: basic triage, account unlocks, password resets, simple procedural questions; follows scripts and routes complex issues upward." },
  { term: "L2 (Application Support)", def: "Subject-matter experts for specific enterprise apps. Investigate app logs, trace EDI payloads, manage vendors, maintain runbooks, and do root cause analysis. This is where the coordinator sits." },
  { term: "L3", def: "Software engineers, DBAs, and network architects. L2 escalates here only when a structural code change or deep infrastructure modification is required." },
  { term: "ITIL 4", def: "The current iteration of the IT Infrastructure Library — the global framework for IT Service Management, centered on the Service Value System and value co-creation." },
  { term: "ITSM", def: "IT Service Management — the discipline (and the platform category, e.g. ServiceNow) for logging incidents, enforcing SLAs, and managing changes." },
  { term: "Service Value System (SVS)", def: "ITIL's model of how all components of an organization work together to facilitate value creation." },
  { term: "Four Dimensions", def: "ITIL's lenses on a service: Organizations & People; Information & Technology; Partners & Suppliers; Value Streams & Processes." },
  { term: "Order-to-Cash", def: "An end-to-end value stream spanning multiple systems, departments, and external partners — a Value Streams & Processes example." },
  { term: "Incident Management", def: "Restoring normal service operation as quickly as possible after an unplanned interruption." },
  { term: "Problem Management", def: "Identifying the root cause of one or more incidents to prevent recurrences or formulate permanent workarounds." },
  { term: "Change Enablement", def: "Maximizing successful service changes while carefully managing risk to the live production environment." },
  { term: "Service Request Management", def: "Handling predefined, routine, user-initiated requests for service provisions or information." },
  { term: "CAB", def: "Change Advisory Board — the governance/approval step referenced when rolling out a permanent patch across production." },
  { term: "SLA", def: "Service-Level Agreement — a documented commitment on service reliability and responsiveness, governing Response Time and Resolution Time clocks." },
  { term: "Response Time", def: "Duration from when a user submits a ticket until a technician acknowledges it and begins initial diagnostic work." },
  { term: "Resolution Time", def: "Total elapsed time to implement a permanent fix or viable workaround that restores normal business operations." },
  { term: "Priority Matrix", def: "Calculates a ticket's priority (P1–P4) from Impact (how much of the business is bleeding) and Urgency (how fast it must be stopped)." },
  { term: "MTTA", def: "Mean Time to Acknowledge — average speed of the initial response; keeps users feeling heard and prevents duplicate tickets." },
  { term: "MTTR", def: "Mean Time to Resolve — average time to fully fix an issue; CI coordinators obsessively track its trends." },
  { term: "FCR", def: "First-Contact Resolution — percentage of tickets resolved during the user's first interaction; relies on good knowledge management." },
  { term: "CMDB", def: "Configuration Management Database — maps all Configuration Items (CIs) and their interdependencies, so you can instantly see an outage's blast radius." },
  { term: "Runbook", def: "A highly technical, step-by-step SOP for resolving a known error, e.g. the exact commands to restart a stalled EDI translation service." },
  { term: "Knowledge Article", def: "A user-facing doc empowering L1 or end-users to fix simple issues, e.g. how to clear the cache and recalibrate a handheld scanner." },
  { term: "Regression Testing", def: "Running a predefined suite of tests before a major update goes live to ensure new code doesn't break existing critical workflows." },
  { term: "Risk-Based Testing (RBT)", def: "Focusing test effort on high-impact, revenue-generating workflows rather than exhaustively testing cosmetic features." },
  { term: "ServiceNow", def: "The dominant enterprise ITSM platform — the central nervous system where incidents are logged, SLAs enforced, changes scrutinized, and the CMDB lives." },
  { term: "PDI", def: "Personal Developer Instance — a free, fully functional ServiceNow sandbox; reclaimed after 10 consecutive days of inactivity." },
  { term: "itil role", def: "The ServiceNow role that grants L2-level ITSM capabilities; assigned to the L2 user and the 'Application Support L2' group in practice exercises." },
  { term: "Business Rule", def: "ServiceNow automation, e.g. auto-setting the Assignment Group to 'Network Support' when Incident Category is 'Network.'" },
  { term: "ERP", def: "Enterprise Resource Planning — the financial/operational system of record (SAP, Oracle) managing accounting, procurement, and master data." },
  { term: "WMS", def: "Warehouse Management System (Manhattan Associates, Blue Yonder) — directs receiving, put-away, slotting, picking, and packing inside the warehouse." },
  { term: "TMS", def: "Transportation Management System (Descartes, Oracle TM, 3Gtms) — plans, routes, and optimizes freight outside the warehouse." },
  { term: "YMS", def: "Yard Management System — manages trailers and dock-door assignments in the yard, bridging WMS and TMS." },
  { term: "Telematics / ELD", def: "Fleet systems (Samsara, Trimble) tracking GPS, engine fault codes, and Hours of Service via Electronic Logging Devices." },
  { term: "HOS", def: "Hours of Service — regulated driver-time logs uploaded from the ELD; a sync failure risks a failed DOT roadside inspection." },
  { term: "DVIR", def: "Driver Vehicle Inspection Report — if not submitted electronically, preventive-maintenance logic won't generate mechanic work orders." },
  { term: "EDI", def: "Electronic Data Interchange — the standardized transactions (850, 940, 945, 856, 204, 214) that move data between supply-chain systems." },
  { term: "IDoc", def: "Intermediate Document — SAP's data-exchange container. Status 51 = data failure (business logic rejected it); Status 29 = config failure (Partner Profile missing/mis-mapped)." },
  { term: "ASN (EDI 856)", def: "Advance Ship Notice — tells the customer exactly what's on the truck and when it arrives; a failure can trigger retail chargebacks." },
  { term: "SCAC", def: "Standard Carrier Alpha Code — a carrier identifier; missing SCACs cause repeated TMS-to-ERP integration failures until a validation rule is added." },
  { term: "Cartonization", def: "WMS logic that picks the shipping box; bad product dimensions from the ERP make it force a huge item into a tiny box, halting packing." },
  { term: "Dead-letter queue", def: "An unmonitored queue where a 'silent failure' order can be swallowed when a VPN tunnel drops — discovered only weeks later at reconciliation." },
  { term: "Lean / Kaizen", def: "Lean is the waste-elimination methodology; Kaizen is continuous, incremental improvement — the backbone of the CI layer." },
  { term: "Muda", def: "The Japanese term for waste that Lean ruthlessly identifies and eliminates." },
  { term: "TIMWOODS", def: "The eight wastes of Lean: Transportation, Inventory, Motion, Waiting, Overproduction, Overprocessing, Defects, Skills (underutilized talent)." },
  { term: "Pareto Analysis", def: "The 80/20 rule applied to ticket data — typically ~80% of downtime and volume traces to ~20% of root causes." },
  { term: "Shift-Left", def: "Pushing resolution capability toward the user/L1 (e.g. self-service reset), eliminating ticket volume and reducing MTTR." },
  { term: "CompTIA 6-Step", def: "Troubleshooting method: Identify → Establish theory → Test theory → Plan & implement → Verify functionality → Document." },
  { term: "Occam's Razor", def: "In step 2 of troubleshooting: the simplest explanation is usually correct (a dead scanner battery, not a total WMS server failure)." },
  { term: "Kepner-Tregoe (IS / IS-NOT)", def: "An analytical method that defines not just what IS broken but what IS NOT, creating logical boundaries that eliminate false causes fast." },
  { term: "PII", def: "Personally Identifiable Information — must be redacted from screenshots/logs sent to vendors to prevent breaches and stay compliant." },
];

// The nine modules, in report order. `body` fields are digestible one-idea
// cards; `quiz` answers are 0-indexed into `options`.
export const MODULES = [
  {
    id: "the-job",
    num: 1,
    title: "What This Job Really Is",
    subtitle: "Day in the life, and the L1/L2/L3 tiers",
    why: "Before any tool or framework, you need to know what the role actually protects: revenue, trucks leaving the dock, and the digital flow of inventory. In a 24/7 facility, software downtime becomes physical bottlenecks and financial penalties immediately.",
    cards: [
      { title: "It's operational, not desktop IT", body: "This is not resetting Wi-Fi routers or fixing office printers. It's protecting revenue streams and keeping trucks moving. Downtime translates directly into idling trucks and penalties." },
      { title: "The morning queue", body: "At 7:30 AM you triage overnight issues in the ITSM platform: a WMS handheld-scanner login failure, a batch of failed EDI transactions from a retail partner, a telematics sync failure blocking a driver's HOS logging." },
      { title: "Prioritize by business impact", body: "A single forklift driver's password reset is handled swiftly; an integration failure stopping an entire DC from printing shipping labels demands immediate escalation and vendor coordination." },
      { title: "Reactive → proactive by midday", body: "You chase SaaS vendors on open defects, join release-management meetings to assess how a TMS patch will affect workflows, and test fixes in a sandbox. Late afternoon is continuous improvement — mining ticket data for recurring problems." },
      { title: "L1 / L2 / L3", body: "L1 (Service Desk) is the frontline — triage, unlocks, resets, scripts. L2 (you) is the app subject-matter expert — logs, EDI payloads, vendor management, runbooks, RCA. L3 is engineers/DBAs/network architects, reached only for structural code or deep infra changes." },
      { title: "You fix the operation, not the code", body: "On enterprise SaaS (Manhattan, SAP, Oracle, Samsara), the vendor owns the code. You diagnose the failure, prove the defect with exact replication steps and payload snapshots, and run temporary workarounds until the vendor patches it. You translate between the warehouse floor and the vendor's engineers." },
    ],
    terms: ["L1 / Service Desk", "L2 (Application Support)", "L3", "ITSM", "HOS"],
    resources: [],
    quiz: [
      { q: "A single distribution center can no longer print shipping labels because of an integration failure. What's the right move?", options: ["Handle it swiftly like a routine password reset", "Escalate immediately and coordinate with the vendor", "Log it as a low-priority cosmetic issue", "Rewrite the vendor's application code"], answer: 1, explain: "A whole DC unable to ship is high business impact — it demands immediate escalation and vendor coordination, not routine handling." },
      { q: "Which tier does the Application Support Coordinator primarily operate at?", options: ["L1 — Service Desk", "L2 — Application subject-matter expert", "L3 — Software engineering", "None; the vendor does everything"], answer: 1, explain: "The coordinator is an L2 professional: the app expert who traces logs and payloads and manages vendors, escalating to L3 only for structural changes." },
      { q: "On an enterprise SaaS WMS, how does the coordinator 'fix' a software defect?", options: ["By editing the vendor's source code", "By proving the defect to the vendor with replication steps and payloads, and running a workaround", "By ignoring it until it resolves itself", "By escalating straight to L1"], answer: 1, explain: "The vendor owns the code. You fix the operation: diagnose, prove the defect with exact evidence, and run a temporary workaround until the vendor patches it." },
      { q: "What best describes the true nature of the role?", options: ["General desktop IT and printer support", "The bridge between physical supply-chain operations and the enterprise software that runs them", "Purely writing new applications", "Managing office Wi-Fi routers"], answer: 1, explain: "The role is the critical bridge between physical operations and the enterprise software behind them — highly specialized and operational." },
    ],
  },
  {
    id: "itil",
    num: 2,
    title: "ITIL & ITSM Foundations, Applied",
    subtitle: "SVS, the four dimensions, the seven guiding principles",
    why: "ITIL 4 is the shared vocabulary HR filters for and interviewers probe. But it only matters if you can apply it to trucks and warehouses, not recite it.",
    cards: [
      { title: "Value, defined for logistics", body: "The Service Value System describes how all parts of an organization co-create value. In logistics that value is concrete: raw materials arriving on time, production running uninterrupted, finished goods moving efficiently to the consumer." },
      { title: "The four dimensions", body: "Organizations & People (warehouse staff, IT team, tech-adoption culture); Information & Technology (WMS, ERP, scanners, data payloads); Partners & Suppliers (the SaaS vendors hosting critical apps); Value Streams & Processes (end-to-end flows like Order-to-Cash)." },
      { title: "Guiding principles, applied (1/2)", body: "Focus on value: if security policy slows truck loading excessively, it destroys value. Start where you are: audit existing data mappings before proposing a full software replacement. Progress iteratively with feedback: roll out a fleet module at one terminal first." },
      { title: "Guiding principles, applied (2/2)", body: "Collaborate & promote visibility: keep warehouse managers informed during an outage so they can prep manual fallbacks. Think holistically: one ERP field change ripples into WMS and TMS. Keep it simple: no bureaucratic approval chain for a password reset. Optimize & automate: once a manual fix is understood, script it away." },
      { title: "The four practices you live in", body: "Incident, Problem, Change Enablement, and Service Request Management. The distinction between them must be unmistakable — that's the whole of Module 3." },
      { title: "The certification reality", body: "ITIL 4 Foundation: 40 multiple-choice questions, 60 minutes, 65% to pass. The official PeopleCert kit + voucher is ~$690; third-party boot camps can exceed $2,000. The honest path: study free (e.g. Simplilearn), interview fluently, and negotiate employer sponsorship for the exam." },
    ],
    terms: ["ITIL 4", "Service Value System (SVS)", "Four Dimensions", "Order-to-Cash", "ITSM"],
    resources: [RESOURCES.simplilearn, RESOURCES.peoplecert],
    quiz: [
      { q: "How is 'value' defined in a logistics ITIL context?", options: ["Closing the most tickets per hour", "Materials arriving on time, uninterrupted production, and goods moving efficiently to the consumer", "Buying the newest software", "Maximizing IT headcount"], answer: 1, explain: "Value in logistics is concrete and operational: on-time materials, uninterrupted production, and efficient goods movement — the SVS exists to co-create it." },
      { q: "A proposed IT security policy noticeably slows truck loading. Which guiding principle flags this?", options: ["Keep it simple and practical", "Focus on value", "Start where you are", "Optimize and automate"], answer: 1, explain: "Focusing on value means if a policy destroys business value (slowing the docks), it must be re-evaluated." },
      { q: "Changing one seemingly isolated field in the ERP affects the WMS and TMS downstream. Which principle applies?", options: ["Think and work holistically", "Keep it simple", "Progress iteratively", "Collaborate and promote visibility"], answer: 0, explain: "Thinking holistically means recognizing that an isolated ERP change inevitably has downstream effects across connected systems." },
      { q: "What are the exam parameters for ITIL 4 Foundation?", options: ["100 questions, 3 hours, 90% to pass", "40 multiple-choice questions, 60 minutes, 65% to pass", "No exam — attendance only", "20 essay questions, 45 minutes"], answer: 1, explain: "ITIL 4 Foundation is 40 multiple-choice questions in 60 minutes, requiring 65% to pass." },
    ],
  },
  {
    id: "practices",
    num: 3,
    title: "Incident vs Problem vs Change vs Request",
    subtitle: "The core distinction — with an interactive sorter",
    why: "Miscategorizing tickets skews SLA metrics and misrepresents system stability. Getting this distinction unmistakably right is the single most tested idea in an interview.",
    cards: [
      { title: "Incident Management", body: "Restore normal service as fast as possible after an unplanned interruption. Example: the outbound conveyor scanner won't read barcodes and the shipping lane is halted — get it working, even via a temporary reboot. Mistake: treating a recurring identical incident as a one-off instead of logging it for Problem Management." },
      { title: "Problem Management", body: "Find the root cause of one or more incidents to prevent recurrence or form a permanent workaround. Example: analysis shows a recent firmware update leaks memory after ~8 hours. Mistake: jumping to unverified fixes without structured RCA." },
      { title: "Change Enablement", body: "Maximize successful changes while managing risk to production. Example: a controlled, approved firmware rollback during the Sunday maintenance window. Mistake: unapproved 'quick fixes' in live production that cause downstream outages." },
      { title: "Service Request Management", body: "Handle predefined, routine, user-initiated requests. Example: a supervisor requests base ERP access for five new forklift drivers. Mistake: logging a routine access request as an 'Incident,' which skews SLA reporting." },
      { title: "Try the sorter", body: "Below the cards, the interactive sorter presents real scenarios from the report — decide which practice each one is and get instant reasoning. This is the muscle memory interviewers test." },
    ],
    terms: ["Incident Management", "Problem Management", "Change Enablement", "Service Request Management", "CAB"],
    resources: [],
    interactive: "sorter",
    quiz: [
      { q: "A recurring, identical incident keeps appearing. What's the beginner mistake?", options: ["Logging it for Problem Management", "Treating it as a one-off instead of logging it for Problem Management", "Escalating to L3 immediately", "Opening a Change ticket"], answer: 1, explain: "Recurring incidents should be logged for Problem Management analysis; treating them as one-offs hides the root cause." },
      { q: "Scheduling an approved firmware rollback during the Sunday maintenance window is which practice?", options: ["Incident Management", "Problem Management", "Change Enablement", "Service Request Management"], answer: 2, explain: "A controlled, approved change to production with managed risk is Change Enablement." },
      { q: "Why is categorizing a routine access request as an 'Incident' harmful?", options: ["It's faster to close", "It severely skews SLA reporting metrics and misrepresents system stability", "It automatically notifies the vendor", "It has no effect"], answer: 1, explain: "Misclassifying a routine request as an incident distorts SLA metrics and makes the system look less stable than it is." },
      { q: "Discovering that a firmware update causes memory leaks after 8 hours is the work of which practice?", options: ["Problem Management", "Service Request Management", "Change Enablement", "Incident Management"], answer: 0, explain: "Identifying the underlying root cause behind incidents is Problem Management." },
    ],
  },
  {
    id: "metrics",
    num: 4,
    title: "Metrics & Mechanics",
    subtitle: "SLA priority matrix, MTTR/MTTA/FCR, CMDB, runbooks, regression testing",
    why: "Support in an optimized facility is governed by mathematics: how fast systems are restored and how efficiently workflows are maintained. This is how your performance is measured.",
    cards: [
      { title: "The two SLA clocks", body: "Response Time = from ticket submission to a technician acknowledging and starting diagnosis. Resolution Time = total elapsed time to a permanent fix or viable workaround that restores operations." },
      { title: "Impact × Urgency = Priority", body: "The Priority Matrix sets P1–P4 from Impact (how much of the business is bleeding) and Urgency (how fast the bleeding must stop). Explore the interactive matrix below for each level's targets and logistics scenario." },
      { title: "MTTA, MTTR, FCR", body: "MTTA (Mean Time to Acknowledge) tracks initial-response speed and prevents duplicate tickets. MTTR (Mean Time to Resolve) is obsessively tracked — if TMS routing MTTR jumps from 2h to 8h, investigate vendor quality or missing documentation. FCR (First-Contact Resolution) depends on knowledge management." },
      { title: "The CMDB and blast radius", body: "The Configuration Management Database maps all Configuration Items and their interdependencies. If a core network switch fails, the CMDB instantly shows which scanners and label printers drop offline — letting you assess the blast radius immediately." },
      { title: "Runbooks vs Knowledge Articles", body: "A runbook is a technical, step-by-step SOP for a known error (e.g. exact commands to restart a stalled EDI translation service). A knowledge article is user-facing, empowering L1 or end-users to fix simple things (e.g. clearing cache and recalibrating a scanner)." },
      { title: "Regression & risk-based testing", body: "Before a major WMS update goes live, you run regression testing — a predefined suite ensuring new code doesn't break critical workflows. Best practice is Risk-Based Testing: concentrate effort on high-impact, revenue-generating workflows, not cosmetic features." },
    ],
    terms: ["SLA", "Response Time", "Resolution Time", "Priority Matrix", "MTTA", "MTTR", "FCR", "CMDB", "Runbook", "Knowledge Article", "Regression Testing", "Risk-Based Testing (RBT)"],
    resources: [],
    interactive: "sla",
    quiz: [
      { q: "The primary ERP→WMS integration severs and no orders can drop to the floor. What priority and resolution target?", options: ["P3, 3 business days", "P1, 4 hours", "P4, 5–10 business days", "P2, 8 hours"], answer: 1, explain: "An entire core function down is P1 — Critical: 10–15 minute response, 4-hour resolution target." },
      { q: "What does MTTR measure?", options: ["The average speed of the initial acknowledgement", "The average time required to fully resolve an issue", "The percentage of tickets fixed on first contact", "The number of open tickets"], answer: 1, explain: "MTTR is Mean Time to Resolve — the average time to fully fix an issue. (MTTA is acknowledgement; FCR is first-contact resolution.)" },
      { q: "A core network switch fails. What lets you instantly see which scanners and printers will drop offline?", options: ["The SLA matrix", "The CMDB and its mapped Configuration Items", "A knowledge article", "The EDI 214 feed"], answer: 1, explain: "The CMDB maps CIs and their interdependencies, so you can assess the outage's blast radius immediately." },
      { q: "What is the point of Risk-Based Testing before a WMS update?", options: ["Exhaustively test every cosmetic feature", "Focus test effort on high-impact, revenue-generating workflows", "Skip testing to ship faster", "Only test the user interface colors"], answer: 1, explain: "RBT concentrates regression effort on high-impact, revenue-generating workflows rather than exhaustive testing of cosmetic features." },
    ],
  },
  {
    id: "servicenow",
    num: 5,
    title: "ServiceNow, Hands-On",
    subtitle: "What it is + the free PDI step-by-step practice plan",
    why: "ServiceNow is the dominant ITSM platform in enterprise logistics. You cannot credibly claim to be interview-ready without tangible, hands-on navigation of it — and it's free to practice.",
    cards: [
      { title: "The central nervous system", body: "ServiceNow is where incidents are logged, SLAs enforced, changes scrutinized, and the CMDB resides. It's the operational hub the whole role runs on." },
      { title: "The free PDI", body: "A Personal Developer Instance is a fully functional, self-contained sandbox to build apps, configure workflows, and simulate support scenarios without risking production. Warning: it's reclaimed after 10 consecutive days of inactivity — logging in resets the timer." },
      { title: "Practice, don't just log in", body: "Interview confidence comes from executing structured exercises that mirror daily logistics support. Use the interactive checklist below to work through setup and the three core exercises, each with expandable step detail." },
      { title: "Then take the free course", body: 'Solidify navigation with the free "Welcome to ServiceNow" on-demand course on the Now Learning portal.' },
    ],
    terms: ["ServiceNow", "PDI", "itil role", "Business Rule", "CMDB"],
    resources: [RESOURCES.snDeveloper, RESOURCES.nowLearning],
    interactive: "checklist",
    quiz: [
      { q: "What happens to a ServiceNow PDI left unused?", options: ["Nothing — it lasts forever", "It's reclaimed after 10 consecutive days of inactivity", "It converts to a paid instance", "It emails your manager"], answer: 1, explain: "PDIs are monitored for inactivity and reclaimed after 10 consecutive days; logging in resets the hibernation timer." },
      { q: "In the practice exercises, which role do you assign to the L2 coordinator and the 'Application Support L2' group?", options: ["admin", "the itil role", "App Engine Studio Creator", "network_admin"], answer: 1, explain: "The L2 user and the group are given the itil role, establishing the enterprise access-control model." },
      { q: "What does the sample Business Rule do?", options: ["Deletes resolved incidents nightly", "If Incident Category is 'Network,' automatically set Assignment Group to 'Network Support'", "Emails every user on ticket creation", "Blocks all P1 tickets"], answer: 1, explain: "The rule eliminates manual triage: category 'Network' auto-routes to the 'Network Support' assignment group." },
      { q: "During the incident-lifecycle exercise, how does the L2 coordinator record technical diagnostic steps privately?", options: ["An Additional Comment visible to the end-user", "A private Work Note", "By emailing the vendor", "In the Business Rule"], answer: 1, explain: "A private Work Note holds internal diagnostic detail; an Additional Comment is the customer-facing update." },
    ],
  },
  {
    id: "systems",
    num: 6,
    title: "The Supply-Chain Systems",
    subtitle: "ERP, WMS, TMS, YMS, Fleet — the EDI lifecycle & what breaks",
    why: "Incidents rarely occur inside a single application; they happen in the integration spaces between systems. You need the architecture in your head to know where to look.",
    cards: [
      { title: "The end-to-end flow", body: "A customer order is recorded as financial truth in the ERP → the ERP tells the WMS to pick and pack → the WMS sends dimensions and destination to the TMS to procure a carrier and print a label → the TMS schedules the carrier pickup while the YMS moves the empty trailer to the dock → on dispatch, the WMS confirms departure back to the ERP, triggering invoicing and inventory updates." },
      { title: "Integration is where it breaks", body: "The digital spaces between systems run on EDI and APIs. Example: if a product's weight or SKU is updated in ERP master data but doesn't sync to the WMS, the EDI 940 fails on arrival because the WMS doesn't recognize the item — a stalled order needing L2 to map data manually." },
      { title: "Explore the flow diagram", body: "Below, click each system node (ERP → WMS → TMS/YMS → carrier) to see what it does, its vendors, and what commonly breaks — and click each EDI arrow (850, 940, 945, 856, 204, 214) to see what that transaction carries." },
      { title: "The EDI lifecycle to memorize", body: "850 (Purchase Order) → 940 (Warehouse Shipping Order) → 945 (Warehouse Shipping Advice) → 856 (Advance Ship Notice) → 204 (Motor Carrier Load Tender) → 214 (Shipment Status Message). Reciting this by memory is non-negotiable for the role." },
    ],
    terms: ["ERP", "WMS", "TMS", "YMS", "Telematics / ELD", "EDI", "IDoc", "ASN (EDI 856)", "SCAC", "Cartonization", "Dead-letter queue", "DVIR"],
    resources: [RESOURCES.rutgers, RESOURCES.mitx],
    interactive: "flow",
    quiz: [
      { q: "An SAP IDoc arrives safely but is rejected because the customer is on a credit hold. What status is this?", options: ["Status 29 — configuration failure", "Status 51 — data failure", "Status 200 — success", "Status 214 — tracking"], answer: 1, explain: "Status 51 is a data failure: the IDoc arrived but business logic rejected it (e.g. billing a customer on credit hold). Status 29 is a configuration/Partner-Profile failure." },
      { q: "The WMS forces workers to cram a large item into a tiny box, halting packing. What's the likely cause?", options: ["Expired carrier contract", "Bad product dimensions in master data driving cartonization logic", "EDI 214 mapping error", "A dead-letter queue"], answer: 1, explain: "Inaccurate product dimensions from the ERP make the WMS's cartonization logic pick the wrong box, halting the packing line." },
      { q: "Which EDI transaction is the Advance Ship Notice whose failure can trigger retail chargebacks?", options: ["EDI 850", "EDI 940", "EDI 856", "EDI 204"], answer: 2, explain: "EDI 856 is the ASN; a mapping failure leaves the customer's dock blind and, in retail, can cause automatic chargebacks from partners like Walmart or Target." },
      { q: "A TMS suddenly can't calculate a shipping cost and halts routing. Which is a described cause?", options: ["An expired carrier contract or a timed-out pricing API", "A mud-covered RFID tag", "A driver's HOS log", "A cartonization error"], answer: 0, explain: "TMS rating-engine failures happen when a carrier contract has expired in the database or a real-time pricing API times out." },
    ],
  },
  {
    id: "ci",
    num: 7,
    title: "Continuous Improvement",
    subtitle: "Lean/Kaizen, TIMWOODS, Pareto, Shift-Left",
    why: "This is what separates a reactive ticket-closer from a valuable coordinator: moving the organization from firefighting to fire prevention. Nobody wants to pay IT to reset passwords forever.",
    cards: [
      { title: "Lean and Kaizen", body: "Continuous improvement borrows from Lean and Kaizen (continuous, incremental improvement). Lean focuses ruthlessly on identifying and eliminating Muda — waste." },
      { title: "TIMWOODS — the 8 wastes", body: "Transportation, Inventory, Motion, Waiting, Overproduction, Overprocessing, Defects, Skills (underutilized human talent). In ITSM, waste shows up most as Waiting (operators idle while L2 reprocesses a broken EDI payload), Defects (repeated Status 51 IDoc errors from poor master data), and wasted Skills (highly-paid L2 doing repetitive simple fixes)." },
      { title: "Pareto Analysis (80/20)", body: "Export a month of ServiceNow incident data and apply the 80/20 rule. It almost universally shows ~80% of downtime and ticket volume comes from ~20% of root causes." },
      { title: "The 300-lockout story", body: "If Pareto shows 300 'WMS account lockout' tickets last month, the fix isn't answering them faster — it's a secure self-service password-reset portal. This 'Shift-Left' pushes resolution to the end-user, eliminating the volume entirely and driving MTTR toward zero." },
      { title: "The SCAC validation story", body: "If TMS-to-ERP integration fails 40 times a week from missing carrier SCAC codes, don't keep manually fixing loads. Open a formal Problem Management ticket, gather the payload data, and work with master-data governance to add a hard validation rule preventing a vendor record from saving without a valid SCAC — killing the defect at the source." },
      { title: "Build the credential (free)", body: "Pursue a Lean Six Sigma Yellow Belt. TU Munich offers a highly regarded, free-to-audit program on edX covering Kaizen, bottleneck analysis, and process optimization." },
    ],
    terms: ["Lean / Kaizen", "Muda", "TIMWOODS", "Pareto Analysis", "Shift-Left", "SCAC", "MTTR"],
    resources: [RESOURCES.leanSixSigma],
    quiz: [
      { q: "What does the 'S' in TIMWOODS stand for?", options: ["Storage", "Skills (underutilized human talent)", "Shipping", "Safety"], answer: 1, explain: "TIMWOODS: Transportation, Inventory, Motion, Waiting, Overproduction, Overprocessing, Defects, Skills — underutilized human talent." },
      { q: "Pareto analysis of a month of tickets typically reveals what?", options: ["Every root cause contributes equally", "~80% of downtime and volume comes from ~20% of root causes", "Tickets are random and unanalyzable", "Only vendors cause outages"], answer: 1, explain: "The 80/20 rule almost universally shows ~80% of downtime and ticket volume traces to ~20% of root causes." },
      { q: "300 monthly 'WMS account lockout' tickets. What's the CI (Shift-Left) solution?", options: ["Hire more L2 staff to close them faster", "Implement a secure self-service password-reset portal", "Ignore the lockouts", "Escalate each one to the vendor"], answer: 1, explain: "Shift-Left pushes resolution to the end-user via self-service, eliminating the ticket volume entirely and reducing MTTR toward zero." },
      { q: "TMS-to-ERP fails 40×/week from missing SCAC codes. What's the root-cause fix?", options: ["Keep manually fixing the failed loads", "Add a hard validation rule preventing a vendor record from saving without a valid SCAC", "Turn off the integration", "Reclassify the failures as requests"], answer: 1, explain: "Open a Problem Management ticket and work with master-data governance to enforce a validation rule, killing the defect at its source." },
    ],
  },
  {
    id: "skills",
    num: 8,
    title: "Troubleshooting & Human Skills",
    subtitle: "CompTIA 6-step, Kepner-Tregoe IS/IS-NOT, vendor escalation, InfoSec",
    why: "Technical knowledge is useless without a repeatable method for diagnosing failures under pressure — and the communication skills to manage the human chaos of an outage.",
    cards: [
      { title: "The CompTIA 6-step method", body: "1) Identify the problem (interview the user, gather logs, ask 'was a patch applied last night?'). 2) Establish a theory (Occam's Razor — the dead battery, not a total server failure). 3) Test the theory (change only one thing at a time). 4) Plan & implement (assess risk, respect Change Management). 5) Verify full functionality (confirm with the user, check for new downstream issues). 6) Document findings (into the knowledge base/runbook)." },
      { title: "Kepner-Tregoe IS / IS-NOT", body: "For ambiguous problems, KT demands you define not just what IS broken but explicitly what IS NOT — creating rigid logical boundaries that eliminate false causes and save hours." },
      { title: "The forklift-EMI example", body: "Scanners drop offline at 4:00 PM. IS: scanners on the far left at 4:00 PM. IS NOT: right-side scanners, hardwired left-side PCs, and the morning shift are all fine. Distinction: what's unique about the left side at 4:00 PM? Root cause: heavy metal forklifts park and recharge there at 4:00, and their mass causes electromagnetic interference blocking the Wi-Fi access point the scanners use — leaving hardwired PCs unaffected." },
      { title: "Translate tech into business impact", body: "A VP doesn't care that 'the external API endpoint returned an HTTP 504.' Say: 'The system that talks to our trucking carriers is down. Automated shipping is delayed, but we've started manual bill-of-lading printing as a temporary workaround to keep the dock moving.'" },
      { title: "Master vendor escalation", body: "Because the vendor owns the code, a defect ticket (e.g. Manhattan's support hub, Samsara's incident center) can't just say 'the system is broken.' Provide exact replication steps, network payload logs, specific error codes, and precise timestamps — or L1 bounces it back for more info, delaying resolution." },
      { title: "InfoSec basics", body: "When capturing ERP/WMS screenshots or logs for a vendor, meticulously redact PII, sensitive financial pricing, and proprietary customer data to prevent breaches and maintain compliance." },
    ],
    terms: ["CompTIA 6-Step", "Occam's Razor", "Kepner-Tregoe (IS / IS-NOT)", "PII", "Runbook"],
    resources: [],
    quiz: [
      { q: "In the CompTIA method, what is the golden rule when testing a theory?", options: ["Change several settings at once to save time", "Change only one thing at a time", "Skip testing and implement immediately", "Always replace the hardware first"], answer: 1, explain: "Change only one thing at a time — altering multiple configs makes it impossible to know which action resolved the issue." },
      { q: "What is the core strength of the Kepner-Tregoe method?", options: ["It defines what IS broken and explicitly what IS NOT, eliminating false causes", "It always blames the vendor", "It skips documentation", "It requires changing everything at once"], answer: 0, explain: "KT's IS/IS-NOT matrix draws rigid logical boundaries by specifying what is not affected, ruling out false causes fast." },
      { q: "In the forklift example, what was the actual root cause of the 4:00 PM scanner dropouts?", options: ["A WMS server crash", "Electromagnetic interference from recharging metal forklifts blocking the scanners' Wi-Fi access point", "An expired carrier contract", "A firmware memory leak"], answer: 1, explain: "Heavy metal forklifts recharging on the left at 4:00 PM caused EMI that blocked the specific Wi-Fi access point the wireless scanners used — hardwired PCs were unaffected." },
      { q: "What must a defect ticket to a SaaS vendor include to avoid being bounced back?", options: ["Just 'the system is broken'", "Exact replication steps, payload logs, specific error codes, and precise timestamps", "The VP's phone number", "A request to rewrite the code"], answer: 1, explain: "Vendors need exact replication steps, network payloads, error codes, and timestamps; without them L1 returns the ticket, delaying resolution." },
    ],
  },
  {
    id: "interview",
    num: 9,
    title: "Interview Prep",
    subtitle: "Scenario, technical, CI & systems questions — with strong-answer breakdowns",
    why: "This is where all eight layers converge. Each question below expands to show what a weak answer does and what a strong answer contains, using the report's model answers.",
    cards: [
      { title: "How to use this module", body: "Open each question in the bank below. Read the 'weak answer' trap first, then the 'strong answer' structure. Notice the pattern: acknowledge SLAs, protect operations with fallbacks, diagnose with evidence, escalate to vendors with proof, and follow up with Problem Management." },
      { title: "The meta-lesson", body: "Across every answer, the strongest candidates never say 'I'd fix the code.' They demonstrate process adherence, operational empathy for the warehouse floor, and an understanding that IT failures have direct financial consequences." },
    ],
    terms: ["SLA", "ASN (EDI 856)", "Shift-Left", "Kepner-Tregoe (IS / IS-NOT)", "Problem Management"],
    resources: [],
    interactive: "interview",
    quiz: [
      { q: "In the P1 WMS↔ERP outage answer, what is the very first step?", options: ["Fix the vendor's code", "Acknowledge the ticket within the 10–15 minute P1 SLA", "Wait for the vendor to call", "Reboot every server"], answer: 1, explain: "A strong answer opens by acknowledging within the P1 SLA to assure the business IT is engaged — then protects the floor with manual fallbacks." },
      { q: "What's the common weak answer to the P1 scenario question?", options: ["Following ITIL process", "Immediately claiming you'd 'fix the software code'", "Starting manual fallback procedures", "Opening a Problem ticket afterward"], answer: 1, explain: "The beginner's mistake is jumping to 'fix the code' — a strong answer shows process and operational empathy instead." },
      { q: "In the TMS-lockout CI answer, what type(s) of Lean waste are identified?", options: ["Transportation and Inventory", "'Waiting' for users and 'Skills' for L2 technicians", "Overproduction only", "None — it's not a waste problem"], answer: 1, explain: "The strong answer frames lockouts as 'Waiting' waste for users and 'Skills' waste for L2, then proposes a Shift-Left self-service fix." },
      { q: "Per the EDI 856 answer, what real-world consequence follows a failed ASN in retail?", options: ["Nothing significant", "Severe automatic chargebacks and compliance fines from partners like Walmart or Target", "The truck is impounded", "The ERP deletes the order"], answer: 1, explain: "A failed ASN leaves the customer's dock blind and, in retail, triggers automatic chargebacks/fines from major partners — a direct hit to the bottom line." },
    ],
  },
];
