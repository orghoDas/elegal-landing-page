import { Icon } from "@/components/Icon";
import { features, type Feature } from "@/lib/content";

function FeatureCard({ feature }: { feature: Feature }) {
  const intro = (
    <>
      <div className="ic">
        <Icon name={feature.icon} />
      </div>
      <h3>{feature.title}</h3>
      <p>{feature.body}</p>
    </>
  );
  const points = (
    <ul>
      {feature.points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  );

  return (
    <article className={`feature reveal${feature.wide ? " wide" : ""}`}>
      {feature.wide ? <div>{intro}</div> : intro}
      {points}
    </article>
  );
}

export function Features() {
  return (
    <section id="product">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">The product</span>
          <h2>Everything a practising lawyer needs, built around the case.</h2>
          <p className="lead">
            Every case in E-Legal holds its hearings, documents, client, fees, tasks and an AI brief, so the whole
            practice is organised by the case.
          </p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
