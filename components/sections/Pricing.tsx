import { ContactButton } from "@/components/ContactButton";
import { Icon } from "@/components/Icon";
import { PriceSheen } from "@/components/PriceSheen";
import { firmIncludes, pricingRoutes, securityPoints } from "@/lib/content";

// eLegal is quoted per firm: no public plans. Both routes in (a demo, or an
// enterprise quote) go through the same contact menu.
export function Pricing() {
  return (
    <section id="pricing">
      <div className="wrap">
        <div className="price-panel reveal">
          <span className="price-art" aria-hidden="true" />
          <PriceSheen />
          <div className="price-pitch">
            <p className="price-status">Early access</p>
            <h2>Priced for your firm, not off a plan.</h2>
            <p className="lead">
              Every firm runs differently, so eLegal is quoted to fit your team, practice areas and caseload. See it
              working first, or ask us for enterprise pricing.
            </p>
            <dl className="price-routes">
              {pricingRoutes.map((route) => (
                <div key={route.title}>
                  <i>
                    <Icon name={route.icon} />
                  </i>
                  <dt>{route.title}</dt>
                  <dd>{route.body}</dd>
                </div>
              ))}
            </dl>
            <ContactButton className="btn btn-cream" />
          </div>

          <div className="price-includes">
            <h3>Every firm gets</h3>
            <ul>
              {firmIncludes.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* The questions a firm asks before handing over client data, answered with
            what the eLegal backend actually does (see /data-security). */}
        <div className="security reveal">
          <div className="security-head">
            <h3>Security &amp; your data</h3>
            <p>Client data is the most sensitive thing a firm holds. Here is how eLegal treats it.</p>
            <a href="/data-security">
              How we protect firm data <Icon name="arrow" />
            </a>
          </div>
          <ul>
            {securityPoints.map((point) => (
              <li key={point.title}>
                <Icon name="shield" />
                <div>
                  <b>{point.title}</b>
                  <span>{point.body}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
