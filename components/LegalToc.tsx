"use client";

import { useEffect, useRef } from "react";

// The legal pages' contents list. Server-rendered open, so it works without JS;
// on phones it then collapses to a single "On this page" row, and picking an
// item closes it again.
export function LegalToc({ sections }: { sections: { id: string; title: string }[] }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (ref.current && window.matchMedia("(max-width: 900px)").matches) ref.current.open = false;
  }, []);

  const closeOnPhone = () => {
    if (ref.current && window.matchMedia("(max-width: 900px)").matches) ref.current.open = false;
  };

  return (
    <details className="legal-toc" ref={ref} open>
      <summary>On this page</summary>
      <ol>
        {sections.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} onClick={closeOnPhone}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {s.title}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
