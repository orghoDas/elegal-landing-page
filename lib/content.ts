import type { IconName } from "@/components/Icon";

// TODO: replace with the real contact address before sharing.
export const CONTACT_EMAIL = "CONTACT_EMAIL";
export const contactHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("E-Legal investor enquiry")}`;

export const navLinks = [
  { href: "#product", label: "Product" },
  { href: "#ai", label: "AI research" },
  { href: "#pricing", label: "Business model" },
  { href: "#why", label: "Why E-Legal" },
];

// Product facts, not traction figures.
export const facts = [
  { value: "3 languages", label: "English, Bangla and romanised Bangla" },
  { value: "2 jurisdictions", label: "Bangladesh law, plus UK legislation" },
  { value: "5-step check", label: "on every AI legal answer before it is shown" },
  { value: "1 app", label: "for cases, clients, fees, tasks and research" },
];

export const problems = [
  {
    title: "Missed dates are costly",
    body: "One adjourned hearing that goes unrecorded can derail a case. Hand-written diaries can't remind anyone, and they can't be searched.",
  },
  {
    title: "Fees go untracked",
    body: "Client payments are agreed in instalments across dozens of matters, and tracked from memory or a notebook. Money is left uncollected.",
  },
  {
    title: "Generic AI makes up law",
    body: "General chatbots invent sections and penalties, rarely know Bangladeshi statutes, and can't show where an answer came from.",
  },
];

export type Feature = { icon: IconName; title: string; body: string; points: string[]; wide?: boolean };

export const features: Feature[] = [
  {
    icon: "briefcase",
    title: "Case management",
    body: "Every matter with its court, stage, parties and full hearing history.",
    points: [
      "Today's, Active and All views",
      "Search and filter by court, stage, status or hearing date",
      "Bulk import from CSV to move an existing practice in",
    ],
  },
  {
    icon: "calendar",
    title: "Hearing calendar",
    body: "A calendar of every upcoming date, with each hearing's notes kept on the case.",
    points: ["Day view of the cause list", "Hearing notes build the case timeline", "Activity feed of every change"],
  },
  {
    icon: "upload",
    title: "Evidence & documents",
    body: "Photos, scans, PDFs and Word files attached to the right case and hearing.",
    points: ["Upload from camera, gallery or files", "Stored in the cloud, available on any device", "Limits are set by plan"],
  },
  {
    icon: "spark",
    title: "AI case briefs",
    body: "One tap turns a case's details and up to 100 hearing notes into a structured brief, in English or Bangla. It suits a quick refresh before court, a handover to a junior, or a client update.",
    points: [
      "Saved to the case, so reopening it costs nothing",
      "Marked out of date when the case changes",
      "Client contact details and attachments are never sent to the AI",
      "Requests opt out of AI-provider data collection",
    ],
    wide: true,
  },
  {
    icon: "chat",
    title: "AI legal research",
    body: "Ask about Bangladeshi or UK law in plain language and get an answer that cites the statute, section by section.",
    points: ["Understands Bangla, English and Banglish", "Asks a follow-up when key facts are missing"],
  },
  {
    icon: "wallet",
    title: "Client fee ledger",
    body: "Agree a fee per case, log each instalment and see what's outstanding at a glance.",
    points: ["Due dates with a 9 am reminder", "Running balance per client"],
  },
  {
    icon: "list",
    title: "Tasks & reminders",
    body: "To-dos linked to a case, with reminders on the phone even when the app is closed.",
    points: ["Filing deadlines, client calls, drafting", "Shortcut from any case"],
  },
  {
    icon: "lock",
    title: "Fast, secure sign-in",
    body: "Lawyers sign in once and come back with a fingerprint, face or passkey.",
    points: ["Passkeys and biometrics", "Email codes that expire, with attempt limits"],
  },
];

export const aiSteps = [
  {
    title: "Understand the question",
    body: "Sorts the question as legal, off-topic or unsafe. Asks at most two targeted follow-ups, such as the court or a date, only when they matter.",
  },
  {
    title: "Find the actual law",
    body: "Resolves law names in any of three languages, then downloads the statute itself from official sources. Search snippets are never used as evidence.",
  },
  {
    title: "Draft from exact quotes",
    body: "Every paragraph must rest on word-for-word passages from the downloaded law. Invented sections, numbers or links are rejected.",
  },
  {
    title: "Audit independently",
    body: "A second AI checks relevance, safety and whether each claim really follows from its quote. If the audit fails, nothing is released.",
  },
  {
    title: "Cite and release",
    body: "Only then does the server add numbered citations naming the Act and section. Repealed and secondary sources are labelled.",
  },
];

export const sources = [
  { name: "Bangladesh Laws", detail: "Ministry of Law's official statute database, searched first" },
  { name: "Supreme Court of Bangladesh", detail: "Official court publications" },
  { name: "Bangladesh Gazette", detail: "Approved government sources" },
  { name: "legislation.gov.uk", detail: "UK primary legislation, section by section" },
];

export type Plan = { name: string; price: string; period: string; features: string[]; featured?: boolean };

// Plan set 2 from e-lgal-hono migration 0036; prices are still placeholders there.
export const plans: Plan[] = [
  { name: "Free", price: "৳0", period: "· no expiry", features: ["10 cases", "50 files", "20 AI case briefs", "5 AI legal questions"] },
  {
    name: "Plus",
    price: "৳500",
    period: "/ 30 days",
    features: ["100 cases", "1,000 files", "20 AI case briefs a day", "Unlimited AI legal questions"],
    featured: true,
  },
  {
    name: "Pro",
    price: "৳1,800",
    period: "/ 30 days",
    features: ["250 cases", "Unlimited files", "50 AI case briefs a day", "Unlimited AI legal questions"],
  },
];

export const revenuePoints = [
  {
    title: "Local and global payment",
    body: "bKash mobile money alongside Stripe card checkout. Card payments activate the plan automatically.",
  },
  {
    title: "Fair upgrades",
    body: "Moving up a plan credits unused paid days on the current plan, at a price the server calculates.",
  },
  {
    title: "Limits that hold",
    body: "Plan limits are enforced in the database itself, so they can't be exceeded, even under simultaneous requests.",
  },
];

export const reasons = [
  {
    title: "Bangla-first",
    body: "Reads and answers in Bangla, English and the Banglish lawyers actually type, including Bangla section numbers.",
  },
  {
    title: "Grounded in statute",
    body: "Answers are built from official Bangladeshi legal text, not from a model's memory of it.",
  },
  {
    title: "Workflow, not a chatbot",
    body: "AI sits inside the daily tools lawyers rely on: cases, hearings, fees and tasks. That habit keeps them coming back.",
  },
  {
    title: "Monetisation ready",
    body: "Plans, bKash and card payments, upgrade credit and usage metering are already built into the product.",
  },
];
