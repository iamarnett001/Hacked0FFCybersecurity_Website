export const site = {
  legalName: "Sovereignty Cybersecurity",
  shortName: "Sovereignty",
  domain: "sovereigntycyber.com",
  email: "info@sovereigntycyber.com",
  tagline:
    "You only appreciate the climb from the summit. A cybersecurity program is no different.",
  positioning: `Fractional cybersecurity leadership for organizations that need a senior counterpart at the table — not another stack of tools.

The work is the ascent: clear-eyed judgment, a route that fits your terrain, and a program you can actually run when you reach the top.

Assessments, incident response planning, vendor oversight, and security program development can stand on their own, or travel with that relationship.`,
  description:
    "Fractional cybersecurity leadership for organizations that need seasoned judgment without standing up a full security department. Assessments, incident response planning, vendor oversight, and program development — independently or as part of the relationship.",
} as const;

export const nav = [
  { href: "/#why", label: "Why it matters" },
  { href: "/#services", label: "Services" },
  { href: "/#outcomes", label: "Outcomes" },
  { href: "/#contact", label: "Request a conversation" },
] as const;

// Stable QR / business-card URL. Do not rename this path when copy changes.
export const overviewPath = "/overview";

export const overview = {
  title: "Cybersecurity Overview",
  eyebrow: "A right-sized first look",
  lead: "A personalized cybersecurity program overview — not a one-size-fits-all package.",
  positioning:
    "This overview is designed to answer the questions leaders actually ask before they spend more, or live with too little protection.",
  closing:
    "Cybersecurity is not one-size-fits-all. Let us show you what a right-sized program would look like from the summit of your own terrain.",
  // Starting SKU for a single small site — not a statement of who we serve.
  pricing:
    "The Cybersecurity Overview starts at $199 for a single site with less than 10 employees.",
  questions: [
    "What cyber risks do I need to protect against that are relevant to my business?",
    "How well is my current business prepared and protected from a cyber event?",
    "Am I paying too much for what I have?",
    "Do I have too little cyber protection in place?",
  ],
  delivers: [
    {
      title: "Threat exposure",
      body: "A summary of the cyber threat exposure that actually applies to your business — not a generic scare list.",
    },
    {
      title: "Gaps in the current program",
      body: "Where your current protections are thin, overlapping, or missing, in language you can act on.",
    },
    {
      title: "What you need, and what you don't",
      body: "A clear view of what belongs in a right-sized program for you, and what you can stop paying for.",
    },
    {
      title: "Where clarity is missing",
      body: "The questions, documentation, and decisions that still need to be resolved before you can be confident.",
    },
    {
      title: "Cost versus value",
      body: "Whether the current spend is aligned with the protection and support you are actually receiving.",
    },
  ],
} as const;

export const stats = [
  {
    value: "$4.99M",
    label: "global average cost of a data breach — up 12% in a year, regardless of headline size.",
    source: "IBM Cost of a Data Breach Report, 2026",
    href: "https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled%2C-costing-companies-6-million-on-average?lnk=hpln1id",
  },
  {
    value: "48%",
    label: "of all breaches involved ransomware, up from 44% the year before.",
    source: "Verizon, 2026 Data Breach Investigations Report",
    href: "https://www.verizon.com/business/resources/reports/dbir/",
  },
  {
    value: "60%",
    label: "year-over-year increase in breaches with third-party involvement.",
    source: "Verizon, 2026 Data Breach Investigations Report",
    href: "https://www.verizon.com/business/resources/reports/dbir/",
  },
  {
    value: "56%",
    label: "increase in AI-enabled malicious breaches; one in four malicious breaches now use AI.",
    source: "IBM Cost of a Data Breach Report, 2026",
    href: "https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled%2C-costing-companies-6-million-on-average?lnk=hpln1id",
  },
] as const;

export const supportingFacts: {
  title: string;
  body: string;
  source?: string;
}[] = [
  {
    title: "Attackers follow the easiest route.",
    body: "They look for valuable data and thin programs, not a particular company size. Payroll, banking access, customer records, and intellectual property sit on the same ridgeline — and often without a senior owner of the whole.",
  },
  {
    title: "Antivirus is not a security program.",
    body: "79% of detections CrowdStrike observed were malware-free, using stolen credentials and built-in tools that legacy antivirus never sees. A firewall and a password policy are base camp, not the summit.",
    source: "CrowdStrike Global Threat Report, 2025",
  },
  {
    title: "The cost is more than the invoice.",
    body: "Detection, disruption, and lost business now make up most of a breach's price. Recovery is a climb of its own — reputation, operations, and trust — and it is harder without a route already mapped.",
    source: "IBM Cost of a Data Breach Report, 2026",
  },
];

export const audiences = [
  {
    title: "Owners and executives",
    body: "Leaders who live the P&L and need a counterpart they can call — not a ticket queue or a 200-page enterprise proposal.",
  },
  {
    title: "Organizations without a full-time CISO",
    body: "Growing, mid-market, and established companies that need senior cybersecurity leadership without standing up a department.",
  },
  {
    title: "Programs that have tools, not ownership",
    body: "Where vendors, audits, and controls already exist, but no one owns the ridgeline: risk, spend, and what happens when something fails.",
  },
] as const;

export const leadership = {
  title: "Fractional cybersecurity leadership",
  offer: "A senior cybersecurity counterpart — retained, accountable, and already familiar with this terrain.",
  promise:
    "You are not buying a catalog of services. You are retaining judgment: someone who has sat in the chair, can see the whole range, and will tell you which slopes are worth the effort.",
  outcomes: [
    "A named leader who sets direction and answers when it counts",
    "A program sized to your operations — not a borrowed enterprise template",
    "Assessments, vendors, response, and build-out pulled in only when they belong",
  ],
} as const;

export const services = [
  {
    number: "01",
    title: "Assessment",
    offer: "A clear picture of exposure, controls, and what is worth doing first",
    promise:
      "Map the terrain before you spend. What you have, where risk actually sits, and a route sized to how you operate.",
    outcomes: [
      "A documented baseline of systems, users, vendors, and data",
      "A plain-language view of real exposure — not a scare deck",
      "A prioritized roadmap you can take independently or fold into a leadership engagement",
    ],
  },
  {
    number: "02",
    title: "Incident response planning",
    offer: "Readiness, playbooks, and coordination before you need them",
    promise:
      "When something goes wrong, you already know who to call, what to do, and how to keep operations moving.",
    outcomes: [
      "A response plan leadership can actually use",
      "A coordinator function, not a binder on a shelf",
      "Legal, insurance, and specialist resources lined up in advance",
    ],
  },
  {
    number: "03",
    title: "Vendor oversight",
    offer: "Accountability for the third parties already on your ridgeline",
    promise:
      "Most programs leak through someone else's door. We help you see which vendors matter, what they actually protect, and where the contract does not match the risk.",
    outcomes: [
      "A ranked view of vendor exposure, not a spreadsheet museum",
      "Questions and evidence requirements your team can reuse",
      "Clear ownership of who watches what after the ink is dry",
    ],
  },
  {
    number: "04",
    title: "Security program development",
    offer: "Build the program you will still want to run a year from now",
    promise:
      "Policies, cadence, and controls that fit your organization — enough structure to hold, not so much that the climb becomes the product.",
    outcomes: [
      "A written program matched to your operations and risk",
      "A practical operating cadence for leadership and the team",
      "A path from today's gaps to a program you can explain to a board, a bank, or an insurer",
    ],
  },
] as const;

export const outcomes = [
  {
    title: "Clarity instead of guesswork",
    body: "You know what is in your environment, who has access, and which risks are worth money this quarter.",
  },
  {
    title: "Leadership without a department",
    body: "You get the function of a trusted cybersecurity lead — without hiring, managing, or retaining a full-time bench.",
  },
  {
    title: "Calm when it counts",
    body: "Incidents are coordinated, insurers and specialists are already identified, and you are not improvising at 2 a.m.",
  },
  {
    title: "A counterpart who answers to you",
    body: "Advice is tailored to how you actually operate. No upsell theater. No one-size-fits-all stack.",
  },
] as const;

export const interests = [
  { value: "leadership", label: "Fractional cybersecurity leadership" },
  { value: "assessment", label: "Assessment" },
  { value: "response", label: "Incident response planning" },
  { value: "vendors", label: "Vendor oversight" },
  { value: "program", label: "Security program development" },
  { value: "unsure", label: "Not sure — start with a conversation" },
] as const;
