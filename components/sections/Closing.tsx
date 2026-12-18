import { Icon, Logo } from "@/components/Icon";
import { EARLY_ACCESS_URL, navLinks, reasons } from "@/lib/content";
import { legalPages } from "@/lib/legal";
import { ContactButton } from "@/components/ContactButton";
import { EmailLink } from "@/components/EmailLink";

export function WhyUs() {
  return (
    <section id="why">
      <div className="wrap why-layout">
        <div className="why-head reveal">
          <h2>Why firms choose eLegal.</h2>
          <p className="lead">
            UK legal knowledge and everyday practice management in one platform: legal research, matters, clients and
            operations together.
          </p>
        </div>
        <div className="why-grid">
          {reasons.map((reason) => (
            <div className="why reveal" key={reason.title}>
              <h3>{reason.title}</h3>
              <p>{reason.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// The page's last word is for firms: what stage eLegal is at, and the two ways in.
export function Contact() {
  return (
    <section id="contact" style={{ paddingTop: 24 }}>
      <div className="wrap">
        <div className="cta-block reveal">
          <div className="cta-art" aria-hidden="true" />
          <h2>See eLegal UK on your own matters.</h2>
          <p>
            eLegal is in early access, and we&apos;re onboarding a limited number of UK firms. Book a demo and we&apos;ll
            walk you through matters, billing and Ask AI, set up around your practice areas.
          </p>
          <div className="btns">
            <ContactButton className="btn btn-cream" />
            <a className="btn btn-ghost" href={EARLY_ACCESS_URL} target="_blank" rel="noopener noreferrer">
              Join early access <Icon name="arrowUpRight" size={18} />
              <span className="sr-only"> (opens a form in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="brand" href="/">
              <Logo />
              <span className="brand-name">
                eLegal<small>UK</small>
              </span>
            </a>
            <p>The practice platform for UK law firms: matters, hearings, clients, billing and source-checked AI research in one workspace.</p>
          </div>
          <nav className="footer-col" aria-label="Footer">
            <h4>Explore</h4>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <nav className="footer-col" aria-label="Legal">
            <h4>Legal</h4>
            {legalPages.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="footer-col">
            <h4>Contact</h4>
            <EmailLink />
            <ContactButton className="footer-link" />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 eLegal UK. All rights reserved.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
