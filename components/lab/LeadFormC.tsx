"use client";
// Version C — one page, four short sections of chips, a live summary sentence, then name + WhatsApp.
import { useState } from "react";
import { useRouter } from "next/navigation";
import { AIMS, COUNTRIES, CURRICULA, GRADES, HELP, LeadAnswers, submitLead } from "./shared";

export function LeadFormC() {
  const router = useRouter();
  const [a, setA] = useState<LeadAnswers>({});
  const [code, setCode] = useState("+966");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = <K extends keyof LeadAnswers>(k: K, v: LeadAnswers[K]) => setA((p) => ({ ...p, [k]: p[k] === v ? undefined : v }));

  const summary = (() => {
    if (!a.grade && !a.curriculum && !a.aim && !a.help) return null;
    const who = a.grade ? `A ${a.grade} student` : "A student";
    const cur = a.curriculum ? ` on the ${a.curriculum} curriculum` : "";
    const aim = a.aim && a.aim !== "Not sure yet" ? `, aiming at the ${a.aim === "Both" ? "US and UK" : a.aim}` : "";
    const help = a.help ? (a.help === "Not sure yet" ? ". You'd like advice on where to start." : `. What would help most: ${a.help.toLowerCase()}.`) : ".";
    return who + cur + aim + help;
  })();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    if (!a.grade) return setError("Pick the student's grade.");
    const answers: LeadAnswers = { ...a, parentName: String(f.get("parentName") ?? ""), studentName: String(f.get("studentName") ?? ""), phoneCode: code, phone: String(f.get("phone") ?? ""), email: String(f.get("email") ?? "") };
    if (!answers.studentName || !answers.phone) return setError("We need the student's name and a WhatsApp number.");
    setBusy(true); setError(null);
    try { router.push(await submitLead(answers, "c", String(f.get("website") ?? ""))); }
    catch (err) { setError(err instanceof Error ? err.message : "Something went wrong."); setBusy(false); }
  }

  const Chips = ({ k, items }: { k: keyof LeadAnswers; items: string[] }) => (
    <div className="lab-chips">
      {items.map((x) => (
        <button key={x} type="button" className="lab-chip" aria-pressed={a[k] === x} onClick={() => set(k, x)}>{x}</button>
      ))}
    </div>
  );

  return (
    <form className="lab lab-c" onSubmit={onSubmit} noValidate>
      <section className="lab-sec"><p className="lab-q"><i>1</i>The student&apos;s grade</p><Chips k="grade" items={GRADES} /></section>
      <section className="lab-sec"><p className="lab-q"><i>2</i>Curriculum</p><Chips k="curriculum" items={CURRICULA} /></section>
      <section className="lab-sec"><p className="lab-q"><i>3</i>Where they are aiming</p><Chips k="aim" items={AIMS} /></section>
      <section className="lab-sec"><p className="lab-q"><i>4</i>What would help most</p><Chips k="help" items={HELP.map((h) => h.v)} /></section>

      <p className={"lab-summary" + (summary ? " show" : "")} aria-live="polite">{summary ?? "Your answers will appear here."}</p>

      <section className="lab-sec contact">
        <p className="lab-q"><i>5</i>How to reach you</p>
        <div className="lab-grid">
          <label className="lab-field"><span>Your name</span><input name="parentName" required placeholder="Noura Al-Hassan" autoComplete="name" /></label>
          <label className="lab-field"><span>Student&apos;s first name</span><input name="studentName" required placeholder="Layla" autoComplete="off" /></label>
          <label className="lab-field"><span>Your WhatsApp number</span>
            <div className="lab-phone">
              <select value={code} onChange={(e) => setCode(e.target.value)} aria-label="Country code">
                {COUNTRIES.map((c) => <option key={c.code + c.name} value={c.code}>{c.flag} {c.code}</option>)}
              </select>
              <input name="phone" type="tel" inputMode="tel" required placeholder="5X XXX XXXX" autoComplete="tel-national" />
            </div>
          </label>
          <label className="lab-field"><span>Email <em>optional</em></span><input name="email" type="email" placeholder="For the confirmation" autoComplete="email" /></label>
        </div>
      </section>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="honeypot" />
      <button type="submit" className="lab-submit" disabled={busy}>{busy ? "Sending…" : "Book my 15-minute call"}</button>
      <p className="lab-fine">A senior counselor messages you on WhatsApp within one working day. Confidential, no obligation.</p>
      {error && <p className="lab-error">{error}</p>}
    </form>
  );
}
