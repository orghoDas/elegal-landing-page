"use client";

import { useEffect, useState } from "react";
import { CONTACT_EMAIL } from "@/lib/content";

// An email address as a link. mailto does nothing when no mail app is set up
// (common with webmail), so a click also copies the address and says so: the
// click always gives the visitor something they can use.
export function EmailLink({ email = CONTACT_EMAIL }: { email?: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 4000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = () => {
    navigator.clipboard?.writeText(email).then(
      () => setCopied(true),
      () => {},
    );
  };

  return (
    <span className="email-link">
      <a href={`mailto:${email}`} onClick={copy}>
        {email}
      </a>
      <span className="email-copied" role="status">
        {copied ? "Address copied. If no mail app opened, paste it into a new email." : ""}
      </span>
    </span>
  );
}
