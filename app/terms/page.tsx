import type { Metadata } from "next";
import { Fill, LegalPage, type LegalSection } from "@/components/LegalPage";
import { EmailLink } from "@/components/EmailLink";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms and conditions · eLegal UK",
  description: "The terms that apply when you use the eLegal UK website.",
};

const mail = <EmailLink email={LEGAL.email} />;

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <>
        <p>
          These terms apply to your use of this website. It is run by{" "}
          <Fill value={LEGAL.company} label="Company legal name" />, a company registered in England and Wales (company
          number <Fill value={LEGAL.companyNumber} label="Company number" />), registered office{" "}
          <Fill value={LEGAL.address} label="Registered office address" /> (&ldquo;eLegal UK&rdquo;, &ldquo;we&rdquo;,
          &ldquo;us&rdquo;).
        </p>
        <p>By using the website you accept these terms. If you do not accept them, please do not use it.</p>
      </>
    ),
  },
  {
    id: "the-service",
    title: "The eLegal software",
    body: (
      <p>
        This website describes eLegal; it is not the service itself. A firm&apos;s use of the eLegal software is
        governed by a separate written agreement between that firm and us, including data processing terms. If that
        agreement and these terms conflict, the agreement applies.
      </p>
    ),
  },
  {
    id: "not-legal-advice",
    title: "Not legal advice",
    body: (
      <>
        <p>
          Nothing on this website is legal advice. The example questions and answers, including those in the AI
          research demonstration, are illustrations of how eLegal works. They are simplified, may not reflect the law
          as it applies to a particular situation, and must not be relied on.
        </p>
        <p>
          Within the eLegal software, AI answers are drafted from official legislation and cited, but they support a
          qualified professional&apos;s judgement; they do not replace it. Always check important details against the
          cited source.
        </p>
      </>
    ),
  },
  {
    id: "using-the-site",
    title: "Using the website",
    body: (
      <>
        <p>You may view and share pages of this website for your own information. You must not:</p>
        <ul>
          <li>use it in any way that breaks the law or these terms;</li>
          <li>try to gain unauthorised access to it, or to any system or data connected to it;</li>
          <li>introduce viruses or other harmful material, or attack it, for example with a denial-of-service attack;</li>
          <li>copy large parts of it, or use automated tools to scrape it.</li>
        </ul>
        <p>
          We may change, suspend or withdraw any part of the website without notice. We aim to keep it available but
          do not guarantee that it will always be.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    body: (
      <p>
        We own, or are licensed to use, the content of this website, including its text, design, logo, and the eLegal
        and eLegal UK names. Except as these terms allow, you may not reproduce or use them without our written
        permission. Legislation quoted on the site is Crown copyright, reproduced under the Open Government Licence.
      </p>
    ),
  },
  {
    id: "accuracy",
    title: "Information on the website",
    body: (
      <p>
        We work to keep the website accurate and current, but its content is provided for general information only.
        Product details, features and availability may change, and the firm names, people and figures shown in
        product previews are fictional examples.
      </p>
    ),
  },
  {
    id: "third-party-links",
    title: "Links to other websites",
    body: (
      <p>
        The website links to other sites, such as legislation.gov.uk and the form we use for early access sign-ups. We
        do not control those sites and are not responsible for their content or how they handle your data. Their own
        terms and privacy policies apply.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Our liability",
    body: (
      <>
        <p>
          Nothing in these terms limits or excludes our liability for death or personal injury caused by our
          negligence, for fraud or fraudulent misrepresentation, or for anything else that cannot be limited or
          excluded under the law of England and Wales.
        </p>
        <p>
          Subject to that, we are not liable for any loss arising from your use of, or reliance on, this website or its
          content, including any loss of profit, business, revenue or data, or any indirect or consequential loss.
          This website is provided free of charge and for information only.
        </p>
      </>
    ),
  },
  {
    id: "privacy",
    title: "Your personal data",
    body: (
      <p>
        Our <a href="/privacy">privacy notice</a> explains how we use any personal data you give us through this
        website.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms from time to time. The version on this page, with the date at the top, is the one
        that applies when you use the website.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the law of England and Wales, and the courts of England and Wales have exclusive
        jurisdiction over any dispute about them. If you live in Scotland or Northern Ireland, you may also bring
        proceedings in your local courts.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: <p>Questions about these terms can be sent to {mail}.</p>,
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and conditions"
      intro={<p>The terms that apply when you use the eLegal UK website. Please read them before using the site.</p>}
      sections={sections}
    />
  );
}
