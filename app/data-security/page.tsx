import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { EmailLink } from "@/components/EmailLink";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Data security · eLegal UK",
  description: "How the eLegal software protects law firm and client data, and how responsibilities are shared under the UK GDPR.",
};

const mail = <EmailLink email={LEGAL.email} />;

// Every measure below describes behaviour implemented in the eLegal backend
// (elegal-uk-fastapi, docs/SECURITY.md). Do not add claims here that the code
// does not support, such as certifications or encryption details.
const sections: LegalSection[] = [
  {
    id: "roles",
    title: "Who is responsible for what",
    body: (
      <>
        <p>
          Law firms hold some of the most sensitive data there is. Under the UK GDPR, a firm using eLegal is the{" "}
          <strong>controller</strong> of the client and matter data it puts into the app: it decides what is recorded
          and why. We are the firm&apos;s <strong>processor</strong>: we handle that data only to provide eLegal, on
          the firm&apos;s documented instructions.
        </p>
        <p>
          Our agreement with each firm includes data processing terms that meet Article 28 of the UK GDPR, covering
          confidentiality, security, sub-processors, help with data subject requests, breach notification, and the
          return or deletion of data when the agreement ends.
        </p>
      </>
    ),
  },
  {
    id: "separation",
    title: "Every firm's data is kept separate",
    body: (
      <p>
        Each firm has its own workspace. The firm a request belongs to is taken from the signed-in user&apos;s verified
        session, never from anything the browser sends, and every query is limited to that firm. Attempts to reach
        another firm&apos;s records are refused, and this separation is covered by automated tests that run against a
        real database.
      </p>
    ),
  },
  {
    id: "access",
    title: "Access is controlled by role",
    body: (
      <>
        <p>
          Firm administrators decide who can do what. Roles and permissions are checked on every request against the
          firm&apos;s current settings, not a copy stored in the browser, so a change takes effect immediately.
          Access can be limited to the matters a person is assigned to.
        </p>
        <p>
          Clients who use the client portal see only what the firm has chosen to share with them. Sharing a document
          requires permission, and archiving it withdraws access.
        </p>
      </>
    ),
  },
  {
    id: "accounts",
    title: "Accounts and sign-in",
    body: (
      <ul>
        <li>
          Passwords are never stored. We keep only a one-way hash, made with Argon2id, a modern hashing algorithm
          designed to resist cracking.
        </li>
        <li>Links for invitations, email verification and password resets are single-use, and only a hash of each is stored.</li>
        <li>
          When a firm suspends or removes a member of staff, that person&apos;s sessions end. A password reset signs
          the account out everywhere.
        </li>
        <li>Password recovery and other account actions have cooldowns, to deter abuse.</li>
      </ul>
    ),
  },
  {
    id: "audit",
    title: "An audit trail",
    body: (
      <p>
        Important administrative actions are recorded, including changes to roles and permissions, staff membership
        changes, invitations, and account recovery, along with refused attempts. Firm administrators can review their
        firm&apos;s history. These records hold who did what and when, not the content of client files.
      </p>
    ),
  },
  {
    // Not "ai": the home page styles #ai as its dark AI section.
    id: "assistant",
    title: "AI that stays inside your permissions",
    body: (
      <>
        <p>
          The eLegal assistant answers from the records the signed-in person is already allowed to see. It cannot
          reach another firm&apos;s data, or matters outside that person&apos;s access.
        </p>
        <p>
          Legal research answers are drafted from official legislation and cited to the Act and section, so they can
          be checked against the source.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Supporting your GDPR duties",
    body: (
      <p>
        If one of your clients makes a request about their data, such as for access, correction or deletion, we will
        help you respond within the legal deadlines. We can also provide details of where firm data is hosted and the
        sub-processors we use, and we will tell you without undue delay if we become aware of a personal data breach
        affecting your firm&apos;s data.
      </p>
    ),
  },
  {
    id: "reporting",
    title: "Reporting a security issue",
    body: (
      <p>
        If you think you have found a security vulnerability in eLegal, please email {mail} with the details. Please
        do not access or change data that is not yours while investigating, and give us a reasonable chance to fix the
        issue before sharing it publicly. We will acknowledge your report and keep you updated.
      </p>
    ),
  },
];

export default function DataSecurityPage() {
  return (
    <LegalPage
      title="Data security"
      intro={
        <p>
          How the eLegal software protects law firm and client data, and how responsibility for that data is shared
          between your firm and us under the UK GDPR.
        </p>
      }
      sections={sections}
    />
  );
}
