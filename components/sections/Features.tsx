import { Icon } from "@/components/Icon";
import { features } from "@/lib/content";

export function Features() {
  return (
    <section id="product">
      <div className="wrap">
        <div className="section-head center reveal">
          <span className="eyebrow">The product</span>
          <h2>Everything a lawyer needs, in one app.</h2>
          <p className="lead">Cases, hearings, clients, fees, tasks and AI, organised around each case.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature reveal" key={feature.title}>
              <div className="ic">
                <Icon name={feature.icon} />
              </div>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
