"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Status = "idle" | "submitting" | "error";

// The form is gated: a parent makes the booking. Students who click
// "I'm the student" see a note instead of the form and cannot submit.
type Who = null | "parent" | "student";
// Plan answers that do not fire the Lead pixel event (see MetaPixel.tsx).
const UNQUALIFIED = new Set(["Exploring"]);

export function LeadForm() {
  const router = useRouter();
  const [who, setWho] = useState<Who>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting" || who !== "parent") return;
    setStatus("submitting");
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      parentName: String(data.get("parentName") ?? ""),
      studentName: String(data.get("studentName") ?? ""),
      gradeLevel: String(data.get("gradeLevel") ?? ""),
      parentEmail: String(data.get("parentEmail") ?? ""),
      parentPhone: `${String(data.get("parentPhoneCode") ?? "")} ${String(
        data.get("parentPhone") ?? ""
      )}`.trim(),
      lookingFor: String(data.get("lookingFor") ?? ""),
      plan: String(data.get("plan") ?? ""),
      referredBy: String(data.get("referredBy") ?? ""),
      website: String(data.get("website") ?? ""),
      // Ad attribution: /apply?source=fb-<concept> is forwarded to /api/lead
      source:
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("source") ?? "main-form"
          : "main-form",
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setStatus("error");
        setError(json.error ?? "Something went wrong. Please email us instead.");
        return;
      }
      // Pass the plan answer through so the pixel can fire Lead only for
      // qualified requests (see components/MetaPixel.tsx).
      const plan = String(data.get("plan") ?? "");
      const q = plan && !UNQUALIFIED.has(plan) ? "1" : "0";
      form.reset();
      router.push(`/apply/thank-you?plan=${encodeURIComponent(plan)}&q=${q}`);
    } catch {
      setStatus("error");
      setError("Couldn't reach the server. Please try again.");
    }
  }

  return (
    <>
      <div className="who-gate" role="group" aria-label="Who is booking?">
        <p className="who-gate-q">Who is booking the consultation?</p>
        <div className="who-gate-opts">
          <button type="button" className="who-opt" aria-pressed={who === "parent"} onClick={() => setWho("parent")}>
            <span className="ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7.5" r="3.5"/><path d="M5 20.5a7 7 0 0 1 14 0"/></svg>
            </span>
            <b>I&apos;m a parent</b>
            <small>Booking for my child</small>
          </button>
          <button type="button" className="who-opt" aria-pressed={who === "student"} onClick={() => setWho("student")}>
            <span className="ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9l10-4 10 4-10 4-10-4Z"/><path d="M6 11v4c0 1.5 3 3 6 3s6-1.5 6-3v-4"/><path d="M22 9v6"/></svg>
            </span>
            <b>I&apos;m the student</b>
            <small>Booking for myself</small>
          </button>
        </div>
        {who === null && (
          <p className="who-gate-hint">Takes two minutes. A senior advisor will reach out to you on WhatsApp.</p>
        )}
        {who === "student" && (
          <p className="who-gate-note">
            Our plans are built around each family&apos;s budget and agreed with the parents, so a
            parent makes the booking. Share this page with them and they can request the
            consultation in two minutes.
          </p>
        )}
      </div>

      {who === "parent" && (
    <form className="cta-form" onSubmit={onSubmit} noValidate>
      <label>
        <span>Your name</span>
        <input
          type="text"
          name="parentName"
          required
          placeholder="e.g. Noura Al-Hassan"
          autoComplete="name"
        />
      </label>
      <label>
        <span>Student&apos;s name</span>
        <input
          type="text"
          name="studentName"
          required
          placeholder="e.g. Layla Al-Hassan"
          autoComplete="off"
        />
      </label>
      <label>
        <span>Grade level</span>
        <select name="gradeLevel" required defaultValue="">
          <option value="" disabled>
            Select…
          </option>
          <option>Grade 9</option>
          <option>Grade 10</option>
          <option>Grade 11</option>
          <option>Grade 12</option>
          <option>Gap year</option>
        </select>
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
      <label className="full">
        <span>What are you looking for?</span>
        <select name="lookingFor" required defaultValue="">
          <option value="" disabled>
            Select…
          </option>
          <option>Full college counseling (strategy, activities, essays)</option>
          <option>Essay support only</option>
          <option>SAT / ACT tutoring only</option>
          <option>Not sure yet — want advice</option>
        </select>
      </label>
      <label className="full">
        <span>Our counseling plans are annual. Which are you considering?</span>
        <select name="plan" required defaultValue="">
          <option value="" disabled>
            Select…
          </option>
          <option value="Foundation">Foundation — one private session a month</option>
          <option value="Signature">Signature — two sessions a month, essays reviewed every two weeks</option>
          <option value="Elite">Elite — weekly sessions, unlimited essay reviews</option>
          <option value="Essays or SAT only">Essay support or SAT tutoring only</option>
          <option value="Exploring">Not sure yet — just exploring</option>
        </select>
        <small className="field-note">Plans are built around each family&apos;s budget, starting at $2,000 USD a year. Pricing is confirmed on the call.</small>
      </label>
      <label className="full">
        <span>Referred by a Himmah Prep family? (optional)</span>
        <input
          type="text"
          name="referredBy"
          placeholder="Name of the family or student who referred you"
          autoComplete="off"
        />
      </label>

      {/* Honeypot — visually hidden, ignored by humans, filled by bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="honeypot"
      />

      <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Request consultation"}
      </button>

      {error && <p className="cta-error">{error}</p>}
    </form>
      )}
    </>
  );
}
