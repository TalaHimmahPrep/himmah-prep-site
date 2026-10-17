"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BOOKING_URL } from "@/lib/booking";

const STORAGE_KEY = "himmah_consult_popup";
// Open once the visitor has scrolled past the hero (about one screen), or a
// third of a short page, whichever comes first.
const TRIGGER_PIXELS = 900;
const TRIGGER_PERCENT = 33;

// Pages where the popup is suppressed (apply has the form already; legal pages
// are not lead-funnel pages).
const EXCLUDED_PATHS = new Set(["/apply", "/terms-and-conditions", "/enroll/alsubaie", "/enroll/alsubaie/welcome", "/enroll/ansari", "/enroll/ansari/welcome", "/enroll/sherma", "/enroll/sherma/welcome", "/enroll/alnuwairan", "/enroll/alnuwairan/welcome", "/enroll/welcome", "/review", "/review/intake"]);

type Status = "idle" | "submitting" | "ok" | "error";

export function ConsultPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  // Watch scroll, open at threshold, respect prior dismissal
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (EXCLUDED_PATHS.has(pathname)) return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    let triggered = false;
    const onScroll = () => {
      if (triggered) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const pct = (window.scrollY / max) * 100;
      if (window.scrollY >= TRIGGER_PIXELS || pct >= TRIGGER_PERCENT) {
        triggered = true;
        setOpen(true);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Lock body scroll while open + listen for Esc
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function dismiss() {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setOpen(false);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      studentName: String(data.get("studentName") ?? ""),
      parentEmail: String(data.get("parentEmail") ?? ""),
      parentPhone: `${String(data.get("parentPhoneCode") ?? "")} ${String(
        data.get("parentPhone") ?? ""
      )}`.trim(),
      website: String(data.get("website") ?? ""),
      source: "scroll-popup",
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setStatus("error");
        setError(json.error ?? "Something went wrong. Please email us instead.");
        return;
      }
      setStatus("ok");
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      setStatus("error");
      setError("Couldn't reach the server. Please try again.");
    }
  }

  if (!open) return null;

  return (
    <div
      className="popup-overlay"
      onClick={dismiss}
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-heading"
    >
      <div className="popup-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="popup-close"
          onClick={dismiss}
          aria-label="Close"
        >
          ×
        </button>

        {status === "ok" ? (
          <div className="popup-success">
            <p className="eyebrow">One more step</p>
            <h3 id="popup-heading" className="serif">
              Pick a time <em>for your call.</em>
            </h3>
            <p className="muted">
              Choose a 15-minute slot and we&apos;ll call you on WhatsApp.
            </p>
            <p style={{ marginTop: 16 }}>
              <a className="btn btn-primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Choose a time &rarr;
              </a>
            </p>
          </div>
        ) : (
          <>
            <p className="eyebrow">Free consultation</p>
            <h3 id="popup-heading" className="serif">
              Tell us about <em>the student.</em>
            </h3>
            <p className="popup-sub muted">
              A free 15-minute call with one of our senior advisors — no obligation, just an
              honest read on what&apos;s possible.
            </p>
            <form className="popup-form" onSubmit={onSubmit} noValidate>
              <label>
                <span>Student&apos;s name</span>
                <input
                  type="text"
                  name="studentName"
                  required
                  placeholder="e.g. Layla Al-Hassan"
                  autoComplete="name"
                />
              </label>
              <label>
                <span>Parent email</span>
                <input
                  type="email"
                  name="parentEmail"
                  required
                  placeholder="parent@example.com"
                  autoComplete="email"
                />
              </label>
              <label>
                <span>Parent WhatsApp number</span>
                <div className="phone-input">
                  <select name="parentPhoneCode" defaultValue="+966" className="phone-code" aria-label="Country code">
                    <option value="+966">🇸🇦 +966</option>
                    <option value="+971">🇦🇪 +971</option>
                    <option value="+974">🇶🇦 +974</option>
                    <option value="+965">🇰🇼 +965</option>
                    <option value="+973">🇧🇭 +973</option>
                    <option value="+968">🇴🇲 +968</option>
                    <option value="+962">🇯🇴 +962</option>
                    <option value="+961">🇱🇧 +961</option>
                    <option value="+20">🇪🇬 +20</option>
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+44">🇬🇧 +44</option>
                  </select>
                  <input
                    type="tel"
                    name="parentPhone"
                    required
                    inputMode="tel"
                    placeholder="5X XXX XXXX"
                    autoComplete="tel-national"
                  />
                </div>
              </label>
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="honeypot"
              />
              <button
                type="submit"
                className="btn btn-primary"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? "Sending…" : "Request consultation"}
              </button>
              {error && <p className="cta-error">{error}</p>}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
