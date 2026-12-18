"use client";

import { useEffect, useRef, useState } from "react";
import { aiSteps } from "@/lib/content";

type Area = "criminal" | "employment" | "consumer";

const demos: Record<Area, { label: string; question: string; answer: string; cite: string; host: string; act: string }> = {
  criminal: {
    label: "Criminal",
    question: "What is the maximum sentence for bribery?",
    answer:
      "Under section 11 of the Bribery Act 2010, an individual guilty of bribery is liable on conviction on indictment to imprisonment for a term not exceeding 10 years, or to a fine, or to both.",
    cite: "Bribery Act 2010, s. 11",
    host: "legislation.gov.uk",
    act: "Bribery Act 2010",
  },
  employment: {
    label: "Employment",
    question: "How much notice must an employer give to dismiss an employee?",
    answer:
      "Under section 86 of the Employment Rights Act 1996, an employee is entitled to at least one week's notice after one month's continuous employment, one week for each full year of service from two years, and no less than twelve weeks after twelve years.",
    cite: "Employment Rights Act 1996, s. 86",
    host: "legislation.gov.uk",
    act: "Employment Rights Act 1996",
  },
  consumer: {
    label: "Consumer",
    question: "How long does a customer have to reject faulty goods?",
    answer:
      "Under section 22 of the Consumer Rights Act 2015, the short-term right to reject goods that do not conform to the contract must generally be exercised within 30 days, beginning with the first day after ownership has passed, the goods have been delivered and the trader has confirmed any installation it was required to carry out.",
    cite: "Consumer Rights Act 2015, s. 22",
    host: "legislation.gov.uk",
    act: "Consumer Rights Act 2015",
  },
};

// Phases: 1 asked, 2 scope, 3 research, 4 draft, 5 audit, 6 answered.
// Steps 1–5 on the left map to phases 2–6.
const DONE = 6;
const timeline = [
  [1, 0],
  [2, 500],
  [3, 1500],
  [4, 2900],
  [5, 3900],
  [6, 5100],
] as const;

function statusFor(phase: number, area: Area) {
  const { act, host } = demos[area];
  if (phase <= 2) return "Checking the question is in scope…";
  if (phase === 3) return `Downloading ${act} from ${host}…`;
  if (phase === 4) return "Drafting from exact quotes…";
  return "Auditing every claim against its source…";
}

function chipState(phase: number, from: number, to: number) {
  if (phase > to) return "done";
  if (phase >= from) return "active";
  return "";
}

export function ResearchDemo() {
  const [area, setArea] = useState<Area>("criminal");
  const [run, setRun] = useState(0);
  // The finished answer is the server-rendered state, so the card reads fine
  // before hydration, without JS, and with reduced motion.
  const [phase, setPhase] = useState(DONE);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useRef(false);

  // Watches the chat card itself (on phones it sits apart from the step list).
  // Replays each time the demo comes back into view: it starts once a third of
  // it is on screen and resets only after it has left the screen entirely, so
  // small scrolls don't restart it.
  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = rootRef.current;
    if (!root || reducedMotion.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.35) {
          setVisible(true);
        } else if (!entry.isIntersecting) {
          setVisible(false);
          setPhase(0);
        }
      },
      { threshold: [0, 0.35] },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const timers = timeline.map(([p, at]) => setTimeout(() => setPhase(p), at));
    return () => timers.forEach(clearTimeout);
  }, [visible, run]);

  const choose = (next: Area) => {
    setArea(next);
    if (reducedMotion.current) return;
    setPhase(0);
    setRun((r) => r + 1);
  };

  const running = phase < DONE;
  const demo = demos[area];

  return (
    <div className="ai-grid">
      {/* Keep this className static: ScrollReveal adds `in` to `.reveal` elements imperatively. */}
      <div className="steps reveal">
        {aiSteps.map((step, i) => {
          const stepPhase = i + 2;
          const state = !running ? "" : phase === stepPhase ? " active" : phase > stepPhase ? " done" : " upcoming";
          return (
            <div className={`step${state}`} key={step.title}>
              <div className="n" />
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="chat reveal" ref={rootRef} aria-label="Example AI legal research answer">
        <div className="chat-head">
          <b>Legal research</b>
          <div className="langs" role="group" aria-label="Practice area">
            {(Object.keys(demos) as Area[]).map((key) => (
              <button
                key={key}
                type="button"
                className={key === area ? "on" : ""}
                aria-pressed={key === area}
                onClick={() => choose(key)}
              >
                {demos[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="chat-body" key={`${area}-${run}`}>
          {phase >= 1 && <div className="msg user">{demo.question}</div>}
          {phase >= 2 && (
            <div className="progress">
              <span className={chipState(phase, 2, 2)}>Scope</span>
              <span className={chipState(phase, 3, 3)}>Research</span>
              <span className={chipState(phase, 4, 5)}>Evidence checked</span>
            </div>
          )}
          {phase >= 2 && running && (
            <div className="msg bot thinking" aria-live="polite">
              <i />
              <i />
              <i />
              <span key={phase}>{statusFor(phase, area)}</span>
            </div>
          )}
          {phase === DONE && (
            <div className="msg bot answer">
              {demo.answer}
              <sup>[1]</sup>
              <div className="cite">
                <b>[1] {demo.cite}</b>
                <br />
                <code>{demo.host}</code>
              </div>
            </div>
          )}
        </div>
        <p className="chat-hint">Switch practice area to watch it research again.</p>
      </div>
    </div>
  );
}
