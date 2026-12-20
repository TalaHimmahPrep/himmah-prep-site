"use client";
// Version A — grade, parent name, student's first name, WhatsApp number, optional email.
// Three looks: "card" (white card + chips), "letter" (a sentence you fill in, on paper), "panel" (on maroon).
import { useState } from "react";
import { useRouter } from "next/navigation";
import { COUNTRIES, GRADES, submitLead } from "./shared";

/** `live` = the production /apply form: source "main-form", thank-you at /apply/thank-you. */
export function LeadFormA({ look = "card", live = false }: { look?: "card" | "letter" | "panel"; live?: boolean }) {
  const router = useRouter();
  const [who, setWho] = useState<null | "parent" | "student">(look === "card" ? null : "parent");
  const [grade, setGrade] = useState<string>("");
  const [code, setCode] = useState("+966");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    if (!grade) return setError("Pick the student's grade.");
    const studentName = String(f.get("studentName") ?? "").trim();
    const phone = String(f.get("phone") ?? "").trim();
    if (!studentName || !phone) return setError("We need the student's name and a WhatsApp number.");
    setBusy(true); setError(null);
    try {
      const parentName = String(f.get("parentName") ?? "").trim();
      const email = String(f.get("email") ?? "").trim();
      const opts = live ? { source: "main-form", thankYou: "/apply/thank-you" } : {};
      router.push(await submitLead({ grade, studentName, parentName, phoneCode: code, phone, email }, `a-${look}`, String(f.get("website") ?? ""), opts));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setBusy(false);
    }
  }

  const honeypot = <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="honeypot" />;
  const codeSelect = (
    <select value={code} onChange={(e) => setCode(e.target.value)} aria-label="Country code">
      {COUNTRIES.map((c) => <option key={c.code + c.name} value={c.code}>{c.flag} {c.code}</option>)}
    </select>
  );

  if (look === "letter") {
    return (
      <form className="lab lab-letter" onSubmit={onSubmit} noValidate>
        <p className="lab-letter-k">Request a consultation</p>
        <p className="lab-sentence">
          My child is in{" "}
          <span className="lab-blank sel">
            <select value={grade} onChange={(e) => setGrade(e.target.value)} aria-label="Grade" className={grade ? "" : "empty"}>
              <option value="" disabled>grade…</option>
              {GRADES.map((g) => <option key={g} value={g}>{g.replace("Grade ", "Grade ")}</option>)}
            </select>
          </span>
          {" "}and their name is{" "}
          <span className="lab-blank"><input name="studentName" placeholder="first name" autoComplete="off" required size={10} /></span>.
          {" "}You can reach me on WhatsApp at{" "}
          <span className="lab-blank sel code">{codeSelect}</span>
          <span className="lab-blank"><input name="phone" type="tel" inputMode="tel" placeholder="5X XXX XXXX" autoComplete="tel-national" required size={12} /></span>.
        </p>
        {honeypot}
        <div className="lab-letter-foot">
          <button type="submit" className="lab-submit" disabled={busy}>{busy ? "Sending…" : "Send"}</button>
          <p className="lab-fine">A senior counselor messages you within one working day to fix a 15-minute call. No email, no account.</p>
        </div>
        {error && <p className="lab-error">{error}</p>}
      </form>
    );
  }

  const gate = look === "card" && (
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
      {who === null && <p className="who-gate-hint">Under a minute. A senior counselor will reach out to you on WhatsApp.</p>}
      {who === "student" && (
        <p className="who-gate-note">
          Our plans are agreed with parents, so a parent makes the booking. Share this page with them and they can request the consultation in under a minute.
        </p>
      )}
    </div>
  );

  if (look === "card" && who !== "parent") return <>{gate}</>;

  return (
    <>
    {gate}
    <form className={"lab lab-a" + (look === "panel" ? " on-panel" : "") + (look === "card" ? " after-gate" : "")} onSubmit={onSubmit} noValidate>
      <p className="lab-q">Which grade is the student in?</p>
      <div className="lab-chips" role="radiogroup" aria-label="Grade">
        {GRADES.map((g) => (
          <button key={g} type="button" role="radio" aria-checked={grade === g} className="lab-chip" onClick={() => setGrade(g)}>{g}</button>
        ))}
      </div>
      <div className="lab-grid">
        <label className="lab-field"><span>Your name</span><input name="parentName" required placeholder="Noura Al-Hassan" autoComplete="name" /></label>
        <label className="lab-field"><span>Student&apos;s first name</span><input name="studentName" required placeholder="Layla" autoComplete="off" /></label>
      </div>
      <div className="lab-grid">
        <label className="lab-field">
          <span>Your WhatsApp number</span>
          <div className="lab-phone">{codeSelect}<input name="phone" type="tel" inputMode="tel" required placeholder="5X XXX XXXX" autoComplete="tel-national" /></div>
        </label>
        <label className="lab-field"><span>Your email <em>optional</em></span><input name="email" type="email" inputMode="email" placeholder="you@example.com" autoComplete="email" /></label>
      </div>
      {honeypot}
      <button type="submit" className="lab-submit" disabled={busy}>{busy ? "Sending…" : "Request a call"}</button>
      <p className="lab-fine">A senior counselor messages you on WhatsApp within one working day to fix a time. No email, no account.</p>
      {error && <p className="lab-error">{error}</p>}
    </form>
    </>
  );
}
