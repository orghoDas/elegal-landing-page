import { Icon } from "@/components/Icon";
import { BrandReel } from "@/components/BrandReel";
import { ContactButton } from "@/components/ContactButton";

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-top">
          <div className="hero-copy reveal">
            <span className="pill">
              <b>Software</b> Built for UK law firms
            </span>
            <h1>
              Manage your entire law firm <em>from one workspace.</em>
            </h1>
            <p className="lead">
              Matters, billing and compliance in one place, with an AI that reads the law first. Every answer is drafted
              from official legislation, checked by a second AI, and shown only when each claim matches a cited section.
            </p>
            <div className="cta">
              <ContactButton className="btn btn-primary" />
              <a className="btn btn-ghost" href="#product">
                See the product
              </a>
            </div>
            <div className="hero-facts">
              <span>
                <Icon name="globe" />
                Covers law across all four UK nations
              </span>
              <span>
                <Icon name="briefcase" />
                Matters, hearings, billing and tasks in one place
              </span>
              <span>
                <Icon name="fileText" />
                Every AI answer cited to the Act and section
              </span>
            </div>
          </div>

          <BrandReel />
        </div>
      </div>
    </section>
  );
}
