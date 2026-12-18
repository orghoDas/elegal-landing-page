import type { IconName } from "@/components/Icon";

export const CONTACT_EMAIL = "contact@voidstudiotech.co.uk";
const CONTACT_SUBJECT = encodeURIComponent("eLegal UK demo request");

// A mailto link alone does nothing when no default mail app is set, so the
// contact menu also offers webmail compose links.
export const contactOptions = [
  { label: "Gmail", href: `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}&su=${CONTACT_SUBJECT}`, external: true },
  { label: "Outlook", href: `https://outlook.live.com/mail/0/deeplink/compose?to=${CONTACT_EMAIL}&subject=${CONTACT_SUBJECT}`, external: true },
  { label: "Mail app", href: `mailto:${CONTACT_EMAIL}?subject=${CONTACT_SUBJECT}`, external: false },
];

export const navLinks = [
  { href: "/#product", label: "Product" },
  { href: "/#ai", label: "AI research" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#why", label: "Why eLegal" },
];

// The one label for every contact action, and the early access form (eLegal UK is
// in early access: a limited number of firms are being onboarded).
export const CONTACT_LABEL = "Book a demo";
export const EARLY_ACCESS_URL = "https://tally.so/r/jebgy6";

// Product facts, not traction figures.
export const facts = [
  { value: "4 nations", label: "Law for England, Wales, Scotland and Northern Ireland" },
  { value: "Official sources", label: "AI answers drawn from official sources and cited, so every claim can be checked." },
  { value: "5-step check", label: "on every AI legal answer before it is shown" },
  { value: "1 workspace", label: "for matters, clients, billing, tasks and research" },
];

// Each problem names the feature that answers it (shown in the Problem section).
export const problems = [
  {
    title: "Missed dates are costly",
    body: "Hearings, limitation dates and matter updates spread across diaries and inboxes are easy to miss, and a missed limitation date can end a claim.",
    answer: "Hearing calendar and limitation alerts",
    href: "/#product",
  },
  {
    title: "Unbilled time slips away",
    body: "When time is recorded in different places, work in progress goes unbilled and client and office balances are hard to reconcile.",
    answer: "Time recording, WIP and invoices in one place",
    href: "/#product",
  },
  {
    title: "AI doesn't always get the law right",
    body: "General-purpose AI can produce inaccurate legal information, overlook relevant legislation, or cite sources that don't support its answers.",
    answer: "Answers drafted from official legislation and cited",
    href: "/#ai",
  },
];

export type Feature = { icon: IconName; title: string; body: string };

export const features: Feature[] = [
  {
    icon: "briefcase",
    title: "Matter management",
    body: "Keep every matter in one place: clients, court details, hearing dates, progress and documents.",
  },
  {
    icon: "calendar",
    title: "Hearing calendar",
    body: "Keep track of upcoming hearings, important dates, and notes from previous proceedings.",
  },
  {
    icon: "spark",
    title: "AI matter briefs",
    body: "Ask for a summary of any matter: key dates, stage and next steps, drawn from its record.",
  },
  {
    icon: "chat",
    title: "AI legal research",
    body: "Ask legal questions and receive answers supported by citations from relevant legislation.",
  },
  {
    icon: "wallet",
    title: "Time & billing",
    body: "Record time, see work in progress, and raise invoices, with client and office balances alongside.",
  },
  {
    icon: "list",
    title: "Tasks & reminders",
    body: "To-dos linked to your matters, with reminders before they fall due.",
  },
];

export const aiSteps = [
  {
    title: "Understand the question",
    body: "Sorts the question as legal, off-topic or unsafe. Asks at most two targeted follow-ups, such as the court or a date, only when they matter.",
  },
  {
    title: "Find the actual law",
    body: "Identifies the relevant Acts and sections, then downloads the statute itself from legislation.gov.uk. Search snippets are never used as evidence.",
  },
  {
    title: "Draft from exact quotes",
    body: "Every paragraph is backed by exact passages from the downloaded law. Invented sections, numbers or links are rejected.",
  },
  {
    title: "Audit independently",
    body: "A second AI checks relevance, safety and whether each claim really follows from its quote. Only answers that pass the checks are shown.",
  },
  {
    title: "Cite and release",
    body: "Only then does the server add numbered citations naming the Act and section. Repealed and secondary sources are labelled.",
  },
];

export const sources = [
  { name: "legislation.gov.uk", detail: "The official home of UK legislation, always searched first" },
  { name: "Find Case Law", detail: "Court and tribunal judgments from The National Archives" },
  { name: "The Gazette", detail: "The UK's official public record" },
  { name: "Labelled commentary", detail: "Secondary sources, used only after official ones and marked as such" },
];

// Pricing is quoted per firm; both routes lead to the contact menu.
export const pricingRoutes: { title: string; body: string; icon: IconName }[] = [
  {
    icon: "dashboard",
    title: "Book a demo",
    body: "A walkthrough of matters, billing and Ask AI, set up around your practice areas.",
  },
  {
    icon: "users",
    title: "Enterprise pricing",
    body: "A quote for your whole firm, from fee earners to the accounts team.",
  },
];

// Only areas the web app (elegal-web) actually has.
export const firmIncludes = [
  "Matters, clients and the hearing calendar",
  "Billing & time, invoices and accounts",
  "AML / KYC checks",
  "Ask AI, with legal research cited to the Act",
  "A client portal",
  "Roles, permissions and audit history",
];

// Each point describes behaviour implemented in the eLegal backend
// (elegal-uk-fastapi, docs/SECURITY.md). Don't add hosting, AI-provider or
// certification claims here until they are confirmed.
export const securityPoints = [
  {
    title: "Your firm's data stays separate",
    body: "Every request is limited to your own firm's workspace, and cross-firm access is refused.",
  },
  {
    title: "Access by role",
    body: "Permissions are checked on every request and can be limited to the matters a person is assigned to.",
  },
  {
    title: "No stored passwords",
    body: "Only an Argon2id hash is kept, and a password reset signs the account out everywhere.",
  },
  {
    title: "AI inside your permissions",
    body: "The assistant answers only from records the signed-in person can already see.",
  },
];

export const reasons = [
  {
    title: "Built for UK law",
    body: "Covers legislation across England, Wales, Scotland and Northern Ireland, in the court names and terms UK firms work with.",
  },
  {
    title: "Grounded in statute",
    body: "Answers are built from official legislation, not from a model's memory of it.",
  },
  {
    title: "Workflow, not a chatbot",
    body: "AI sits inside the tools your team already uses every day: matters, hearings, billing and tasks."
  },
  {
    title: "Built for the whole firm",
    body: "Roles and permissions, a client portal and audit history keep every fee earner in one shared, controlled workspace.",
  },
];
