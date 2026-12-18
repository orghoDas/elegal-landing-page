"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ContactButton } from "@/components/ContactButton";
import { Icon, Logo } from "@/components/Icon";
import { navLinks } from "@/lib/content";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The phone menu closes on Escape (returning focus to its button), on a tap
  // outside the header, and if the window grows past the phone layout.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 901px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled || open ? " scrolled" : ""}${open ? " open" : ""}`} ref={headerRef}>
      <div className="wrap">
        <a className="brand" href="/" aria-label="eLegal UK home">
          <Logo />
          <span className="brand-name">
            eLegal<small>UK</small>
          </span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <div className="nav-cta">
            <ContactButton className="btn btn-primary" />
          </div>
          <button
            type="button"
            className="nav-toggle"
            ref={toggleRef}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </div>

      {/* Phone menu: hidden (and out of the tab order) until opened. */}
      <nav className="nav-menu" id={menuId} aria-label="Menu" hidden={!open}>
        <div className="wrap">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <div className="nav-menu-cta">
            <ContactButton className="btn btn-primary" />
          </div>
        </div>
      </nav>
    </header>
  );
}
