import { facts, problems } from "@/lib/content";

export function FactBand() {
  return (
    <div className="band">
      <div className="wrap">
        {facts.map((fact) => (
          <div className="reveal" key={fact.value}>
            <strong>{fact.value}</strong>
            <span>{fact.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Problem() {
  return (
    <section id="problem">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">The problem</span>
          <h2>Lawyers in Bangladesh still run their practice on paper.</h2>
          <p className="lead">
            Hearing dates live in a diary, fees in a notebook, documents in a phone gallery. When they reach for AI,
            they get confident answers with no source to check.
          </p>
        </div>
        <div className="problem-grid">
          {problems.map((problem, i) => (
            <div className="problem reveal" key={problem.title}>
              <div className="num">{String(i + 1).padStart(2, "0")}</div>
              <h3>{problem.title}</h3>
              <p>{problem.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
