import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Closing";
import { LEGAL } from "@/lib/legal";
import { LegalToc } from "@/components/LegalToc";

export type LegalSection = { id: string; title: string; body: ReactNode };

// A value from lib/legal.ts, or a highlighted placeholder naming what's missing.
export function Fill({ value, label }: { value: string; label: string }) {
  return value ? <>{value}</> : <mark className="legal-todo">[{label}]</mark>;
}

// Shared layout for the privacy, terms and data security pages: a title band,
// then the text with a contents list beside it on wide screens.
export function LegalPage({ title, intro, sections }: { title: string; intro: ReactNode; sections: LegalSection[] }) {
  return (
    <>
      <Nav />
      <main id="top" className="legal">
        <header className="legal-head">
          <div className="wrap">
            <p className="legal-updated">Last updated {LEGAL.updated}</p>
            <h1>{title}</h1>
            <div className="legal-intro">{intro}</div>
          </div>
        </header>
        <div className="wrap legal-body">
          <nav aria-label="On this page">
            <LegalToc sections={sections} />
          </nav>
          <article className="legal-text">
            {sections.map((s, i) => (
              <section id={s.id} key={s.id}>
                <h2>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                {s.body}
              </section>
            ))}
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
