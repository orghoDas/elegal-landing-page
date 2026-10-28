"use client";

import { useEffect, useRef, useState } from "react";
import { aiSteps } from "@/lib/content";

type Lang = "en" | "bn" | "uk";

const demos: Record<Lang, { label: string; question: string; answer: string; cite: string; host: string; act: string }> = {
  en: {
    label: "EN",
    question: "What is the punishment for theft?",
    answer:
      "Under section 379 of the Penal Code, theft is punishable with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
    cite: "The Penal Code, 1860 (Act No. XLV of 1860), s. 379",
    host: "bdlaws.minlaw.gov.bd",
    act: "The Penal Code, 1860",
  },
  bn: {
    label: "বাংলা",
    question: "চুরির শাস্তি কী?",
    answer:
      "দণ্ডবিধির ৩৭৯ ধারা অনুযায়ী, চুরির শাস্তি যেকোনো বর্ণনার কারাদণ্ড, যার মেয়াদ তিন বছর পর্যন্ত হতে পারে, অথবা অর্থদণ্ড, অথবা উভয় দণ্ড।",
    cite: "দণ্ডবিধি, ১৮৬০ (১৮৬০ সনের ৪৫ নং আইন), ধারা ৩৭৯",
    host: "bdlaws.minlaw.gov.bd",
    act: "দণ্ডবিধি, ১৮৬০",
  },
  uk: {
    label: "UK",
    question: "What is the maximum sentence for theft?",
    answer:
      "Under section 7 of the Theft Act 1968, a person guilty of theft is liable on conviction on indictment to imprisonment for a term not exceeding seven years.",
    cite: "Theft Act 1968, s. 7",
    host: "legislation.gov.uk",
    act: "Theft Act 1968",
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

function statusFor(phase: number, lang: Lang) {
  const { act, host } = demos[lang];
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
  const [lang, setLang] = useState<Lang>("en");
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

  const choose = (next: Lang) => {
    setLang(next);
    if (reducedMotion.current) return;
    setPhase(0);
    setRun((r) => r + 1);
  };

  const running = phase < DONE;
  const demo = demos[lang];
  const bn = lang === "bn" ? " bn" : "";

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
          <div className="langs" role="group" aria-label="Language and jurisdiction">
            {(Object.keys(demos) as Lang[]).map((key) => (
              <button
                key={key}
                type="button"
                className={`${key === lang ? "on" : ""}${key === "bn" ? " bn" : ""}`}
                aria-pressed={key === lang}
                onClick={() => choose(key)}
              >
                {demos[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="chat-body" key={`${lang}-${run}`}>
          {phase >= 1 && <div className={`msg user${bn}`}>{demo.question}</div>}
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
              <span key={phase}>{statusFor(phase, lang)}</span>
            </div>
          )}
          {phase === DONE && (
            <div className={`msg bot answer${bn}`}>
              {demo.answer}
              <sup>[1]</sup>
              <div className="cite">
                <b className={bn.trim()}>[1] {demo.cite}</b>
                <br />
                <code>{demo.host}</code>
              </div>
            </div>
          )}
        </div>
        <p className="chat-hint">Switch language or jurisdiction to watch it research again.</p>
      </div>
    </div>
  );
}
