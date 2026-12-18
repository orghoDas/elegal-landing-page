import type { Metadata } from "next";
import { Fill, LegalPage, type LegalSection } from "@/components/LegalPage";
import { EmailLink } from "@/components/EmailLink";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy notice · eLegal UK",
  description: "How eLegal UK collects, uses and protects personal data under the UK GDPR and the Data Protection Act 2018.",
};

const mail = <EmailLink email={LEGAL.email} />;

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          This website is run by <Fill value={LEGAL.company} label="Company legal name" />, a company registered in
          England and Wales (company number <Fill value={LEGAL.companyNumber} label="Company number" />), whose
          registered office is at <Fill value={LEGAL.address} label="Registered office address" />. In this notice,
          &ldquo;eLegal UK&rdquo;, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean that company.
        </p>
        <p>
          For the personal data described here, we are the <strong>controller</strong>: we decide why and how it is
          used.
          {/* Only claim ICO registration once there is a number to show. */}
          {LEGAL.icoNumber && (
            <>
              {" "}
              We are registered with the Information Commissioner&apos;s Office (ICO) under registration number{" "}
              {LEGAL.icoNumber}.
            </>
          )}
        </p>
        <p>You can contact us about anything in this notice at {mail}.</p>
      </>
    ),
  },
  {
    id: "scope",
    title: "What this notice covers",
    body: (
      <>
        <p>
          This notice covers this website and the conversations that start from it: enquiries, demo requests,
          pricing requests and early access sign-ups.
        </p>
        <p>
          It does not cover data that law firms put into the eLegal software about their own clients and matters. For
          that data the law firm is the controller and we act as its <strong>processor</strong>, under the data
          processing terms in our agreement with the firm. If you are a client of a firm that uses eLegal, please
          contact the firm about your data.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect and why",
    body: (
      <>
        <p>We only collect personal data when you choose to give it to us, plus the basic records any website keeps.</p>
        <h3>When you email us</h3>
        <p>
          The &ldquo;Contact us&rdquo; buttons open your own email service addressed to us. We receive what you send:
          usually your name, email address, your firm and role, and your message. We use it to reply, arrange a demo,
          prepare a quote, and keep a record of our conversation.
        </p>
        <h3>When you sign up for early access</h3>
        <p>
          The early access form is hosted by Tally, a form service. We receive the details you enter, such as your
          name, email address and firm, and use them to contact you about early access to eLegal.
        </p>
        <h3>When you visit the website</h3>
        <p>
          {/* Names the host once LEGAL.host is set; until then, describes it generically. */}
          {LEGAL.host ? `Our hosting provider, ${LEGAL.host},` : "The company that hosts this website"} automatically
          records technical data for each request, such as IP address, browser type and the time of the visit. This is used to deliver
          the site and keep it secure.
        </p>
        <p>
          We do not use analytics, advertising or tracking tools on this website, and we do not sell personal data or
          use it for automated decision-making or profiling.
        </p>
      </>
    ),
  },
  {
    id: "lawful-bases",
    title: "Our lawful bases",
    body: (
      <>
        <p>The UK GDPR requires a lawful basis for each use of personal data. Ours are:</p>
        <ul>
          <li>
            <strong>Steps before a contract</strong> (Article 6(1)(b)), when you ask for a demo or a quote for your
            firm.
          </li>
          <li>
            <strong>Legitimate interests</strong> (Article 6(1)(f)), when we reply to general enquiries, keep records
            of our correspondence, and keep the website secure. We have balanced these interests against your rights,
            and we only use the data in ways you would reasonably expect.
          </li>
          <li>
            <strong>Consent</strong> (Article 6(1)(a)), when you sign up for early access updates. You can withdraw
            consent at any time by emailing us, and we will stop.
          </li>
        </ul>
        <p>
          Giving us your details is optional, but we cannot reply to an enquiry or arrange a demo without a way to
          contact you.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>
          We share personal data only with service providers who process it on our behalf and under our instructions,
          with contracts that require them to protect it:
        </p>
        <ul>
          <li>our email provider, which holds the messages you send us;</li>
          <li>Tally, which runs the early access form;</li>
          <li>{LEGAL.host ? `${LEGAL.host}, which hosts this website.` : "the company that hosts this website."}</li>
        </ul>
        <p>
          We may also disclose data where the law requires it, for example to a regulator or court, or to protect our
          legal rights.
        </p>
      </>
    ),
  },
  {
    id: "transfers",
    title: "International transfers",
    body: (
      <p>
        Some of our providers may store data outside the UK. Where they do, we make sure the transfer is protected as
        the UK GDPR requires: either the destination is covered by UK adequacy regulations (as the European Economic
        Area is), or the transfer is covered by the ICO&apos;s International Data Transfer Agreement or the UK
        Addendum to the EU standard contractual clauses. You can ask us for details of the safeguards we rely on.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <>
        <ul>
          <li>
            <strong>Enquiries and demo or pricing requests:</strong> up to 24 months after our last contact, unless
            your firm becomes a customer, in which case our customer records take over.
          </li>
          <li>
            <strong>Early access sign-ups:</strong> until eLegal launches to you or you ask us to remove you, whichever
            comes first.
          </li>
          <li>
            <strong>Website request logs:</strong> for the short period our hosting provider keeps them for security
            and troubleshooting.
          </li>
        </ul>
        <p>When data is no longer needed we delete it or make it anonymous.</p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the UK GDPR you have the right to:</p>
        <ul>
          <li>ask for a copy of the personal data we hold about you;</li>
          <li>ask us to correct data that is wrong or incomplete;</li>
          <li>ask us to delete your data;</li>
          <li>ask us to restrict how we use it;</li>
          <li>object to our use of it where we rely on legitimate interests;</li>
          <li>receive data you gave us in a portable format, where we rely on consent or a contract;</li>
          <li>withdraw your consent at any time, where we rely on consent.</li>
        </ul>
        <p>
          To use any of these rights, email {mail}. It is free, and we will respond within one month. We may need to
          confirm your identity first.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <p>
        This website does not set cookies or use similar technologies, so we do not show a cookie banner. Our fonts are
        served from our own site, so loading a page does not send your details to a font provider. If you follow a link
        to another site, such as the early access form, that site&apos;s own cookie and privacy policies apply.
      </p>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <p>
        We limit access to personal data to the people who need it, and use providers with appropriate security
        measures. Read our <a href="/data-security">data security</a> page for how the eLegal software protects firm
        data.
      </p>
    ),
  },
  {
    id: "complaints",
    title: "Complaints",
    body: (
      <p>
        If you are unhappy with how we have used your data, please contact us first at {mail} so we can put it right.
        You also have the right to complain to the Information Commissioner&apos;s Office at{" "}
        <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
          ico.org.uk/make-a-complaint
        </a>{" "}
        or on 0303 123 1113.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this notice",
    body: (
      <p>
        We will update this notice when our practices change, and change the date at the top. If a change affects how
        we use data you have already given us, we will tell you before it takes effect.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy notice"
      intro={
        <p>
          How we collect, use and protect personal data when you visit this website or contact us, in line with the UK
          General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.
        </p>
      }
      sections={sections}
    />
  );
}
