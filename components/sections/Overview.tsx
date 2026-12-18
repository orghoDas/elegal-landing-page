import { Icon } from "@/components/Icon";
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

// Heading on the left, the three problems on the right; each names the part of
// eLegal that answers it, so the section isn't a list of complaints left hanging.
export function Problem() {
  return (
    <section id="problem">
      <div className="wrap problem-layout">
        <div className="problem-head reveal">
          <h2>Legal work is complex enough. Managing it shouldn&apos;t be.</h2>
          <p className="lead">
            Hearing dates, time records, matter files and legal research are often scattered across different tools and
            records.
          </p>
        </div>
        <ul className="problem-list">
          {problems.map((problem) => (
            <li className="problem reveal" key={problem.title}>
              <h3>{problem.title}</h3>
              <p>{problem.body}</p>
              <a href={problem.href}>
                {/* The last word and the arrow wrap together, so the arrow never sits alone. */}
                {problem.answer.split(" ").slice(0, -1).join(" ")}{" "}
                <span className="nowrap">
                  {problem.answer.split(" ").at(-1)}
                  <Icon name="arrow" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
