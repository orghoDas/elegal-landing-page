import type { IconName } from "@/components/Icon";

export const CONTACT_EMAIL = "contact@voidstudio.tech";
const CONTACT_SUBJECT = encodeURIComponent("E-Legal enquiry");

// A mailto link alone does nothing when no default mail app is set, so the
// contact menu also offers webmail compose links.
export const contactOptions = [
  { label: "Gmail", href: `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}&su=${CONTACT_SUBJECT}`, external: true },
  { label: "Outlook", href: `https://outlook.live.com/mail/0/deeplink/compose?to=${CONTACT_EMAIL}&subject=${CONTACT_SUBJECT}`, external: true },
  { label: "Mail app", href: `mailto:${CONTACT_EMAIL}?subject=${CONTACT_SUBJECT}`, external: false },
];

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
    body: "Keeping track of hearings, deadlines, and case updates across multiple records can lead to missed information and unnecessary delays.",
  },
  {
    title: "Fees go untracked",
    body: "Managing client payments and instalments manually makes it harder to monitor outstanding balances and follow up on unpaid fees.",
  },
  {
    title: "AI doesn't always get the law right",
    body: "General-purpose AI can produce inaccurate legal information, overlook relevant legislation, or provide citations that don't support its answers.",
  },
];

export type Feature = { icon: IconName; title: string; body: string };

export const features: Feature[] = [
  {
    icon: "briefcase",
    title: "Case management",
    body: "Keep track of every case, including court details, hearing dates, progress, and important documents.",
  },
  {
    icon: "calendar",
    title: "Hearing calendar",
    body: "Keep track of upcoming hearings, important dates, and notes from previous proceedings.",
  },
  {
    icon: "spark",
    title: "AI case briefs",
    body: "Turn hearing histories into clear, organised case summaries in English or Bangla.",
  },
  {
    icon: "chat",
    title: "AI legal research",
    body: "Ask legal questions and receive answers supported by citations from relevant legislation.",
  },
  {
    icon: "wallet",
    title: "Client fees",
    body: "Track client payments, instalments, and outstanding balances in one place.",
  },
  {
    icon: "list",
    title: "Tasks & reminders",
    body: "To-dos linked to your cases, with reminders on your phone.",
  },
];

export const aiSteps = [
  {
    title: "Understand the question",
    body: "Sorts the question as legal, off-topic or unsafe. Asks at most two targeted follow-ups, such as the court or a date, only when they matter.",
  },
  {
    title: "Find the actual law",
    body: "Identifies laws in three languages, then downloads the statute itself from official sources. Search snippets are never used as evidence.",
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
  { name: "Official statute databases", detail: "Government law portals, always searched first" },
  { name: "Supreme Court publications", detail: "Official court sources" },
  { name: "Government gazettes", detail: "Approved government notices and Acts" },
  { name: "Labelled commentary", detail: "Secondary sources, used only after official ones and marked as such" },
];

// `premium` is the plan we lead with; `featured` is the secondary highlight.
export type Plan = {
  name: string;
  price: string;
  period: string;
  features: string[];
  highlight?: "featured" | "premium";
  badge?: string;
  icon?: IconName;
};

// Plan set 2 from e-lgal-hono migration 0036; prices are still placeholders there.
export const plans: Plan[] = [
  { name: "Free", price: "৳0", period: "· no expiry", features: ["10 cases", "50 files", "20 AI case briefs", "5 AI legal questions"] },
  {
    name: "Plus",
    price: "৳500",
    period: "/ 30 days",
    features: ["100 cases", "1,000 files", "20 AI case briefs a day", "Unlimited AI legal questions"],
    highlight: "featured",
  },
  {
    name: "Pro",
    price: "৳1,800",
    period: "/ 30 days",
    features: ["250 cases", "Unlimited files", "50 AI case briefs a day", "Unlimited AI legal questions"],
    highlight: "premium",
    badge: "Recommended",
    icon: "crown",
  },
];

export const revenuePoints = [
  {
    title: "Local and global payments",
    tagline: "Easy payments, wherever you are.",
    body: "Pay conveniently through bKash or Stripe, with automatic subscription activation for card payments.",
  },
  {
    title: "Fair upgrades",
    tagline: "Upgrade without losing what you've paid for.",
    body: "Switch to a higher plan anytime and receive credit for the unused days of your current subscription.",
  },
  {
    title: "Subscription limits",
    tagline: "Clear plans. Reliable access.",
    body: "Every subscription comes with defined usage limits, managed automatically for a consistent and reliable experience.",
  },
];

export const reasons = [
  {
    title: "Bangla-first",
    body: "Reads and answers in Bangla, English and the Banglish lawyers actually type, including Bangla section numbers.",
  },
  {
    title: "Grounded in statute",
    body: "Answers are built from official legislation, not from a model's memory of it.",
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
