import { aiSteps, sources } from "@/lib/content";

export function AiResearch() {
  return (
    <section id="ai">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Our edge</span>
          <h2>Legal AI that shows its work.</h2>
          <p className="lead">
            Most legal chatbots answer from memory. E-Legal reads the law first. Each answer is drafted from official
            text, checked by a second AI, and shown only once every claim matches a cited section.
          </p>
        </div>

        <div className="ai-grid">
          <div className="steps reveal">
            {aiSteps.map((step) => (
              <div className="step" key={step.title}>
                <div className="n" />
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="chat reveal" aria-label="Example AI legal research answer">
            <div className="chat-head">
              <b>Legal research</b>
              <div className="langs">
                <span className="on">EN</span>
                <span className="bn">বাংলা</span>
                <span>UK</span>
              </div>
            </div>
            <div className="msg user">What is the punishment for theft in Bangladesh?</div>
            <div className="progress">
              <span>Scope</span>
              <span>Research</span>
              <span>Evidence checked</span>
            </div>
            <div className="msg bot">
              Under section 379 of the Penal Code, theft is punishable with imprisonment of either description for a
              term which may extend to three years, or with fine, or with both.<sup>[1]</sup>
              <div className="cite">
                <b>[1] The Penal Code, 1860 (Act No. XLV of 1860), s. 379</b>
                <br />
                <code>bdlaws.minlaw.gov.bd</code>
              </div>
            </div>
          </div>
        </div>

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
