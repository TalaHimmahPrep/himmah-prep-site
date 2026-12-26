"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** Himmah Prep WhatsApp Business number (same as the floating button). */
const WHATSAPP_NUMBER = "447417353967";
const MESSAGE = "Hi Himmah Prep, I have a question about admissions help for my child.";
const STORAGE_KEY = "hp-wa-popup-dismissed";
const SCROLL_TRIGGER = 0.25; // of one viewport height
const SHOW_DELAY_MS = 500;

// The apply pages have their own form; private enrolment and intake pages have their own flow.
const HIDDEN_PREFIXES = ["/apply", "/enroll/", "/review/intake"];

/**
 * Every page except the apply, enrolment and intake pages. A small card above the floating WhatsApp button that
 * appears once the visitor has scrolled a bit. Closing it keeps it
 * closed for the rest of the browser session.
 */
export function WhatsAppPopup() {
  const pathname = usePathname();
  const hidden = HIDDEN_PREFIXES.some((p) => pathname.startsWith(p));
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (hidden) return;
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      /* storage blocked: still show it */
    }
    let timer = 0;
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * SCROLL_TRIGGER) return;
      window.removeEventListener("scroll", onScroll);
      timer = window.setTimeout(() => setOpen(true), SHOW_DELAY_MS);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timer) window.clearTimeout(timer);
    };
  }, [hidden]);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MESSAGE)}`;

  const onClick = () => {
    const fbq = typeof window !== "undefined" && typeof window.fbq === "function" ? window.fbq : null;
    if (fbq) fbq("track", "Contact", { content_name: "whatsapp-popup" });
    close();
  };

  if (hidden || !open) return null;

  return (
    <div className="wa-pop" role="dialog" aria-label="Message Himmah Prep on WhatsApp">
      <button type="button" className="wa-pop-close" onClick={close} aria-label="Close">
        ×
      </button>
      <p className="wa-pop-kicker">Himmah Prep</p>
      <p className="wa-pop-text">
        Have a question about your child&apos;s applications? A senior counselor answers on WhatsApp as soon as possible.
      </p>
      <a className="wa-pop-btn" href={href} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        <svg viewBox="0 0 32 32" width="20" height="20" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M16 3C8.8 3 3 8.7 3 15.8c0 2.6.8 5.1 2.2 7.2L3 29l6.2-2.1c2 1.1 4.4 1.7 6.8 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.2 0-4.3-.6-6.1-1.7l-.4-.3-3.7 1.2 1.2-3.5-.3-.4A10.5 10.5 0 0 1 5.3 15.8C5.3 10 10.1 5.3 16 5.3s10.7 4.7 10.7 10.5S21.9 26.4 16 26.4zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.8-2.1-.2-.3 0-.5.1-.6l.5-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.5 5.6 4.9.8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"
          />
        </svg>
        Message us on WhatsApp
      </a>
    </div>
  );
}
