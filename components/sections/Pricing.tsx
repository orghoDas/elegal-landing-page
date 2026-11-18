import { Icon } from "@/components/Icon";
import { plans, revenuePoints } from "@/lib/content";

export function Pricing() {
  return (
    <section id="pricing">
      <div className="wrap">
        <div className="section-head center reveal">
          <span className="eyebrow">Business model</span>
          <h2>Freemium subscriptions, with local and global payments.</h2>
          <p className="lead">
            Lawyers start free with no time limit. They upgrade when their caseload or AI use grows, paying monthly by
            bKash or card.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <div className={`plan reveal${plan.highlight ? ` ${plan.highlight}` : ""}`} key={plan.name}>
              {plan.badge && <span className="badge">{plan.badge}</span>}
              <h3>
                {plan.icon && <Icon name={plan.icon} />}
                {plan.name}
              </h3>
              <div className={`price${plan.period ? "" : " tba"}`}>
                {plan.price} {plan.period && <small>{plan.period}</small>}
              </div>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Icon name="check" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="rev">
          {revenuePoints.map((point) => (
            <div className="reveal" key={point.title}>
              <b>{point.title}</b>
              <em>{point.tagline}</em>
              <span>{point.body}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
