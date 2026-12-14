export const site = {
  legalName: "Sovereignty Cybersecurity",
  shortName: "Sovereignty",
  domain: "sovereigntycyber.com",
  email: "info@sovereigntycyber.com",
  tagline:
    "You only appreciate the climb from the summit. A cybersecurity program is no different.",
  positioning: `Fractional cybersecurity leadership for organizations that need a senior counterpart at the table. Not another stack of tools.

The work is the ascent. Done with a partner you trust who has the right equipment. Like a good GPS, it makes it easy to see where you are and what is up ahead.

Every team has a different journey. We stay flexible and work only where you need a trusted partner. That can be governance, assurance, a targeted assessment, incident response, operations oversight, or a complete security program.`,
  description:
    "Fractional cybersecurity leadership for organizations that need seasoned judgment without standing up a full security department. Work with us on the full climb or only on the parts you need.",
} as const;

export const pages = {
  home: {
    path: "/",
    title: "Fractional Cyber Leadership",
    description:
      "Fractional cybersecurity leadership for organizations that need a senior counterpart, not another stack of tools. Work the full climb or only parts you need.",
  },
  why: {
    path: "/why",
    title: "Why Cybersecurity Programs Fail",
    description:
      "Attackers follow the easiest route. Industry figures on breach cost, ransomware, vendors, and AI, and why a program without ownership fails at any size.",
  },
  services: {
    path: "/services",
    title: "Cybersecurity Services",
    description:
      "Fractional cybersecurity leadership, plus assessment, incident response planning, vendor oversight, and security program development when they belong.",
  },
  about: {
    path: "/about",
    title: "Who This Is For",
    description:
      "Built for organizations that need senior judgment rather than another product. Who this relationship is for, and what changes when someone owns the program.",
  },
  contact: {
    path: "/contact",
    title: "Request a Conversation",
    description:
      "Request a conversation about fractional cybersecurity leadership. Tell us what you are trying to protect. A short note is enough to start the conversation.",
  },
} as const;

export const nav = [
  { href: pages.why.path, label: "Why it matters" },
  { href: pages.services.path, label: "Services" },
  { href: pages.about.path, label: "About" },
  { href: pages.contact.path, label: "Contact" },
] as const;

export const sitemapEntries = [
  { path: pages.home.path, changeFrequency: "monthly" as const, priority: 1 },
  { path: pages.why.path, changeFrequency: "monthly" as const, priority: 0.8 },
  {
    path: pages.services.path,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  },
  { path: pages.about.path, changeFrequency: "monthly" as const, priority: 0.7 },
  {
    path: pages.contact.path,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  },
] as const;

// Stable QR / business-card URL. Do not rename this path when copy changes.
export const overviewPath = "/overview";

export const overview = {
  title: "Cybersecurity Overview",
  eyebrow: "A first look sized to you",
  lead: "A personalized cybersecurity program overview. Not the same package for everyone.",
  positioning:
    "This overview answers the questions that should be asked before organizations spend more, or live with too little protection.",
  closing:
    "Cybersecurity is not the same for everyone. Let us show you what a program sized to you would look like from the summit of your own terrain.",
  questions: [
    "What cyber risks do I need to protect against that are relevant to my business?",
    "How well is my current business prepared and protected from a cyber event?",
    "Am I paying too much for what I have?",
    "Do I have too little cyber protection in place?",
  ],
  delivers: [
    {
      title: "Threat exposure",
      body: "A summary of the cyber threat exposure that actually applies to your business. Not a generic scare list.",
    },
    {
      title: "Gaps in the current program",
      body: "Where your current protections are thin, overlapping, or missing, in language you can act on.",
    },
    {
      title: "What you need, and what you don't",
      body: "A clear view of what belongs in a program sized to you. And what you can stop paying for.",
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
    label: "global average cost of a data breach. Up 12% in a year for organizations of every size.",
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
    label: "rise in one year in breaches that involved an outside party.",
    source: "Verizon, 2026 Data Breach Investigations Report",
    href: "https://www.verizon.com/business/resources/reports/dbir/",
  },
  {
    value: "56%",
    label: "increase in malicious breaches that used AI. One in four malicious breaches now use AI.",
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
    body: "They look for valuable data and thin programs, not a particular company size. Payroll, banking access, customer records, and intellectual property sit on the same ridgeline. Often without a senior owner of the whole.",
  },
  {
    title: "Antivirus is not a security program.",
    body: "79% of detections CrowdStrike observed used no malware. They used stolen credentials and tools already on the system that legacy antivirus never sees. A firewall and a password policy are base camp, not the summit.",
    source: "CrowdStrike Global Threat Report, 2025",
  },
  {
    title: "The cost is more than the invoice.",
    body: "Detection, disruption, and lost business now make up most of a breach's price. Recovery is a climb of its own. Reputation, operations, and trust are all on the line. It is harder without a route already mapped.",
    source: "IBM Cost of a Data Breach Report, 2026",
  },
];

export const audiences = [
  {
    title: "Owners and executives",
    body: "Leaders who live the P&L and need a counterpart they can call. Not a ticket queue. Not a 200 page enterprise proposal.",
  },
  {
    title: "Organizations without a dedicated CISO",
    body: "Growing, midsize, and established companies that need senior cybersecurity leadership without standing up a department.",
  },
  {
    title: "Programs that have tools, not ownership",
    body: "Where vendors, audits, and controls already exist, but no one owns the ridgeline. Risk. Spend. And what happens when something fails.",
  },
] as const;

export const leadership = {
  title: "Fractional cybersecurity leadership",
  offer: "A senior cybersecurity counterpart. Retained. Accountable. Already familiar with this terrain.",
  promise:
    "You are not buying a catalog of services. You are retaining judgment. Someone who has sat in the chair. Someone who can see the whole range and will tell you which slopes are worth the effort.",
  outcomes: [
    "A named leader who sets direction and answers when it counts",
    "A program sized to your operations. Not a borrowed enterprise template",
    "Assessments, vendors, response, and program work pulled in only when they belong",
  ],
} as const;

export const services = [
  {
    number: "01",
    title: "Assessment",
    offer: "A clear picture of exposure, controls, and what is worth doing first",
    promise:
      "Map the terrain before you spend. What you have. Where risk actually sits. A route sized to how you operate.",
    outcomes: [
      "A documented baseline of systems, users, vendors, and data",
      "A plain language view of real exposure. Not a scare deck",
      "A prioritized roadmap you can take on its own or fold into a leadership engagement",
    ],
  },
  {
    number: "02",
    title: "Incident response planning",
    offer: "Readiness, playbooks, and coordination before you need them",
    promise:
      "When something goes wrong, you already know who to call. You know what to do. You know how to keep operations moving.",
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
      "Most programs leak through someone else's door. We help you see which vendors matter. What they actually protect. Where the contract does not match the risk.",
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
      "Policies, cadence, and controls that fit your organization. Enough structure to hold. Not so much that the climb becomes the product.",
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
    body: "You get the function of a trusted cybersecurity lead. No need to hire, manage, or keep a dedicated bench.",
  },
  {
    title: "Calm when it counts",
    body: "Incidents are coordinated. Insurers and specialists are already identified. You are not improvising at 2 a.m.",
  },
  {
    title: "A counterpart who answers to you",
    body: "Advice is tailored to how you actually operate. No upsell theater. Not the same stack for everyone.",
  },
] as const;

export const interests = [
  { value: "leadership", label: "Fractional cybersecurity leadership" },
  { value: "assessment", label: "Assessment" },
  { value: "response", label: "Incident response planning" },
  { value: "vendors", label: "Vendor oversight" },
  { value: "program", label: "Security program development" },
  { value: "overview", label: "Request an Overview" },
  { value: "unsure", label: "Not sure. Start with a conversation" },
] as const;
