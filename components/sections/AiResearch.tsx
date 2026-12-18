import { ResearchDemo } from "@/components/ResearchDemo";
import { sources } from "@/lib/content";

export function AiResearch() {
  return (
    <section id="ai">
      <div className="wrap">
        <div className="section-head center reveal">
          <h2>Legal AI that shows its work.</h2>
          <p className="lead">
            eLegal finds the statute, quotes it, and has a second AI audit every claim before an answer reaches you,
            with a citation you can check. Here&apos;s how each answer is made.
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
          When the evidence isn&apos;t there, eLegal says so instead of guessing. Answers come only from a fixed list
          of approved sources, and unsafe or off-topic requests are declined.
        </p>
      </div>
    </section>
  );
}
