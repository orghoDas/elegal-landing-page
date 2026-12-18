import { CONTACT_EMAIL } from "@/lib/content";

// Facts the legal pages need that the codebase can't supply. Fill these in before
// publishing; until then each one renders as a highlighted placeholder, so a
// missing detail is obvious on the page rather than silently wrong.
export const LEGAL = {
  company: "VOIDSTUDIOUK LTD (trading as Void Studio)", // from voidstudiotech.co.uk/privacy
  companyNumber: "17030211", // Companies House number
  address: "111 High Street, Merthyr Tudful, CF47 8AP, United Kingdom", // registered office
  icoNumber: "", // ICO registration number; not published yet, so the pages omit the claim
  host: "", // who hosts this website, e.g. "Vercel Inc."
  email: CONTACT_EMAIL,
  updated: "18 December 2026",
};

export const legalPages = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms and conditions" },
  { href: "/data-security", label: "Data security" },
];
