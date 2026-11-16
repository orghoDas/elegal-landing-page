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
        <div className="section-head center reveal">
          <span className="eyebrow">The problem</span>
          <h2>Legal work is complex enough. Managing it shouldn&apos;t be.</h2>
          <p className="lead">
            From hearing schedules and client payments to case documents and legal research, important information is
            often scattered across different tools and records.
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
