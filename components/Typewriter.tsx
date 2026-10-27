"use client";

import { useEffect, useState } from "react";

type Props = { texts: string[]; speed?: number; delay?: number };

// Same behaviour as the app's components/home/Typewriter.tsx: show the first
// text, then delete and type each one in turn.
export function Typewriter({ texts, speed = 55, delay = 3200 }: Props) {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(texts[0]?.length ?? 0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [paused, setPaused] = useState(false);
  const currentText = texts[textIndex % texts.length] ?? "";

  useEffect(() => {
    setPaused(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || texts.length === 0) return;
    const finishedTyping = !isDeleting && charIndex >= currentText.length;
    const timer = setTimeout(
      () => {
        if (isDeleting) {
          if (charIndex > 0) {
            setCharIndex((index) => index - 1);
          } else {
            setIsDeleting(false);
            setTextIndex((index) => (index + 1) % texts.length);
          }
        } else if (finishedTyping) {
          setIsDeleting(true);
        } else {
          setCharIndex((index) => index + 1);
        }
      },
      finishedTyping ? delay : isDeleting ? speed / 2 : speed,
    );
    return () => clearTimeout(timer);
  }, [charIndex, currentText, delay, isDeleting, paused, speed, texts.length]);

  return <div className="m-type">{currentText.slice(0, charIndex)}</div>;
}
