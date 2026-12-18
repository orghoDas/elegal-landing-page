"use client";

import { useEffect, useRef, useState } from "react";

// The pricing panel's sweeping band of light. It repaints the whole panel, so it
// only runs while the panel is on screen.
export function PriceSheen() {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <span className={`price-sheen${visible ? " on" : ""}`} ref={ref} aria-hidden="true" />;
}
