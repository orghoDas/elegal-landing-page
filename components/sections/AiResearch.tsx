import { ResearchDemo } from "@/components/ResearchDemo";
import { sources } from "@/lib/content";

export function AiResearch() {
  return (
    <section id="ai">
      <div className="wrap">
        <div className="section-head center reveal">
          <span className="eyebrow">Our edge</span>
          <h2>Legal AI that shows its work.</h2>
          <p className="lead">
            Most legal chatbots answer from memory. E-Legal reads the law first. Each answer is drafted from official
            text, checked by a second AI, and shown only once every claim matches a cited section.
          </p>
        </div>

        <ResearchDemo />

        <div className="sources">
          {sources.map((source) => (
            <div className="source reveal" key={source.name}>
              <b>{source.name}</b>
              <span>{source.detail}</span>
            </div>
          ))}
        </div>
        <p className="ai-note reveal">
          When the evidence isn&apos;t there, E-Legal says so instead of guessing. Answers come only from a fixed list
          of approved sources, and unsafe or off-topic requests are declined.
        </p>
      </div>
    </section>
  );
}
