import { Icon } from "@/components/Icon";
import { features } from "@/lib/content";

export function Features() {
  return (
    <section id="product">
      <div className="wrap">
        <div className="section-head center reveal">
          <span className="eyebrow">The product</span>
          <h2>Manage your cases, clients, and daily legal work in one place.</h2>
          <p className="lead">
            From tracking hearings and managing client payments to organising case files and researching the law, E-Legal
            helps you handle your daily work without switching between different tools.
          </p>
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
