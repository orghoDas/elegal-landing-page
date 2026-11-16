import { Icon, Logo } from "@/components/Icon";
import { CONTACT_EMAIL, navLinks, reasons } from "@/lib/content";
import { ContactButton } from "@/components/ContactButton";

export function WhyUs() {
  return (
    <section id="why">
      <div className="wrap">
        <div className="section-head center reveal">
          <span className="eyebrow">Why E-Legal wins</span>
          <h2>Built for local legal systems. Ready to go global.</h2>
          <p className="lead">
            E-Legal combines jurisdiction-specific legal knowledge with everyday practice management tools, bringing
            legal research, cases, clients, and operations into one platform.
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

export function Contact() {
  return (
    <section id="contact" style={{ paddingTop: 24 }}>
      <div className="wrap">
        <div className="cta-block reveal">
          <div className="cta-art" aria-hidden="true" />
          <h2>Great legal work deserves greater technology.</h2>
          <p>
            E-Legal brings case management, legal research, client services, billing, and daily operations into one
            intelligent platform.
          </p>
          <p>
            We&apos;re connecting with investors and strategic partners who want to help make better legal technology
            accessible to more practices, across more jurisdictions.
          </p>
          <div className="btns">
            <ContactButton className="btn btn-cream" label="Let's Talk" />
            <a className="btn btn-ghost" href="https://tally.so/r/jebgy6" target="_blank" rel="noopener noreferrer">
              Early Access Signup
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
            <a className="brand" href="#top">
              <Logo />
              E-Legal
            </a>
            <p>The practice platform for lawyers: cases, hearings, clients, fees and source-checked AI research in one app.</p>
          </div>
          <nav className="footer-col" aria-label="Footer">
            <h4>Explore</h4>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="footer-col">
            <h4>Contact</h4>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <ContactButton className="footer-link" />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 E-Legal. All rights reserved.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
