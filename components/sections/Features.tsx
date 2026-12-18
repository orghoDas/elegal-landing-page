"use client";

import { useCallback, useState, type CSSProperties } from "react";
import { AppPreview } from "@/components/AppPreview";
import { Icon } from "@/components/Icon";
import { features } from "@/lib/content";

// Which side of the preview each feature's card hovers on, and how far down,
// chosen to sit beside the part of the app that scene is showing.
const popPlacement: { side: "left" | "right"; top: string }[] = [
  { side: "right", top: "30%" }, // Matter management: the matters table
  { side: "left", top: "38%" }, // Hearing calendar: the month grid
  { side: "left", top: "24%" }, // AI matter briefs: the Ask AI sheet opens on the right
  { side: "left", top: "52%" }, // AI legal research
  { side: "right", top: "22%" }, // Time & billing: the billing figures
  { side: "right", top: "40%" }, // Tasks & reminders: beside the dashboard's tasks
];

export function Features() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [jump, setJump] = useState<{ feature: number; nonce: number }>();
  const onFeature = useCallback((feature: number) => setActive(feature), []);
  const show = (feature: number) => {
    setActive(feature);
    setJump((previous) => ({ feature, nonce: (previous?.nonce ?? 0) + 1 }));
  };

  return (
    <section id="product">
      <div className="wrap">
        <div className="section-head center reveal">
          <h2>Manage your matters, clients and daily legal work in one place.</h2>
          <p className="lead">
            From tracking hearings and recording time to organising matter files and researching the law, eLegal helps
            your team handle daily work without switching between tools.
          </p>
        </div>

        {/* The preview plays one scene per feature; that feature's card hovers beside it. */}
        <div className="browser-stage">
          <div className="browser" aria-hidden="true">
            <AppPreview onFeature={onFeature} paused={paused} jump={jump} />
          </div>
          {/* Swaps every few seconds, so hidden from assistive tech; the list below carries the text. */}
          <div className="pops" aria-hidden="true">
            {features.map((feature, i) => (
              <div
                className={`pop pop-${popPlacement[i].side}${i === active ? " on" : ""}`}
                style={{ "--top": popPlacement[i].top } as CSSProperties}
                key={feature.title}
              >
                <div className="ic">
                  <Icon name={feature.icon} />
                </div>
                <b>{feature.title}</b>
                <span>{feature.body}</span>
              </div>
            ))}
          </div>
        </div>

        {/* All six features at a glance; each jumps the preview to its scene. The
            pause button stops the loop (WCAG 2.2.2: moving content can be paused). */}
        <div className="feature-chips">
          <button
            type="button"
            className="chip-pause"
            aria-pressed={paused}
            aria-label={paused ? "Play the product preview" : "Pause the product preview"}
            onClick={() => setPaused((value) => !value)}
          >
            <Icon name={paused ? "play" : "pause"} />
          </button>
          {features.map((feature, i) => (
            <button
              type="button"
              className="chip"
              aria-pressed={i === active}
              onClick={() => show(i)}
              key={feature.title}
            >
              <Icon name={feature.icon} />
              {feature.title}
            </button>
          ))}
        </div>

        <ul className="sr-only">
          {features.map((feature) => (
            <li key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
