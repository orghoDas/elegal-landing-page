"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { CONTACT_EMAIL, CONTACT_LABEL, contactOptions } from "@/lib/content";

// Every contact action on the site ("Book a demo") opens this small panel: the
// address, webmail compose links, the default mail app and a copy button.
export function ContactButton({ className, label = CONTACT_LABEL }: { className: string; label?: string }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  // mailto silently does nothing when no mail app is set up, so after it is
  // tried the panel stays open with a hint instead of closing.
  const [mailTried, setMailTried] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); select the address so it can be copied by hand.
      const address = rootRef.current?.querySelector(".contact-address");
      if (address) window.getSelection()?.selectAllChildren(address);
    }
  };

  return (
    <div className="contact" ref={rootRef}>
      <button
        type="button"
        className={className}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          setOpen((value) => !value);
          setMailTried(false);
        }}
      >
        {label} <Icon name="arrow" size={18} />
      </button>
      {open && (
        <div className="contact-panel" id={panelId} aria-label="Book a demo by email">
          <span className="contact-label">Email us to book a demo</span>
          <span className="contact-address">{CONTACT_EMAIL}</span>
          <div className="contact-options">
            {contactOptions.map((option) => (
              <a
                key={option.label}
                href={option.href}
                {...(option.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                onClick={() => (option.external ? setOpen(false) : setMailTried(true))}
              >
                {option.label}
                {option.external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            ))}
            <button type="button" onClick={copy}>
              {copied ? "Copied!" : "Copy address"}
            </button>
          </div>
          {mailTried && (
            <p className="contact-hint" role="status">
              Nothing opened? Copy the address above, or use Gmail or Outlook.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
