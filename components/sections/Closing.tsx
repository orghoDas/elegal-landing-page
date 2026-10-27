import { Icon, Logo } from "@/components/Icon";
import { contactHref, reasons } from "@/lib/content";

export function WhyUs() {
  return (
    <section id="why">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Why E-Legal wins</span>
          <h2>Local depth that global tools don&apos;t have.</h2>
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
          <h2>Help us bring every courtroom in Bangladesh online.</h2>
          <p>
            We&apos;re raising to grow adoption across the bar, deepen the legal library and expand to new
            jurisdictions. We&apos;d love to show you the product.
          </p>
          <div className="btns">
            <a className="btn btn-cream" href={contactHref}>
              Request the investor deck <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn-ghost" href="#product">
              Revisit the product
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <a className="brand" href="#top">
          <Logo />
          E-Legal
        </a>
        <span>© 2026 Void Studio. AI answers support legal work and are not legal advice.</span>
      </div>
    </footer>
  );
}
