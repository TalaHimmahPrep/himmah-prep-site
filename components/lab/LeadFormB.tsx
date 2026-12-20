"use client";
// Version B — one question per screen, big choice cards, progress bar, contact details last.
import { useState } from "react";
import { useRouter } from "next/navigation";
import { AIMS, COUNTRIES, GRADES, HELP, LeadAnswers, phoneCodeFor, submitLead } from "./shared";

const STEPS = ["who", "grade", "country", "aim", "help", "contact"] as const;
type Step = (typeof STEPS)[number];

export function LeadFormB() {
  const router = useRouter();
  const [a, setA] = useState<LeadAnswers>({});
  const [i, setI] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const step: Step = STEPS[i];
  const pick = <K extends keyof LeadAnswers>(k: K, v: LeadAnswers[K]) => {
    setA((p) => ({ ...p, [k]: v }));
    if (k === "who" && v === "student") return;
    setTimeout(() => setI((n) => Math.min(n + 1, STEPS.length - 1)), 160);
  };
  const back = () => { setError(null); setI((n) => Math.max(n - 1, 0)); };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const f = new FormData(e.currentTarget);
    const answers: LeadAnswers = {
      ...a,
      parentName: String(f.get("parentName") ?? ""),
      studentName: String(f.get("studentName") ?? ""),
      phoneCode: String(f.get("code") ?? phoneCodeFor(a.country)),
      phone: String(f.get("phone") ?? ""),
      email: String(f.get("email") ?? ""),
    };
    if (!answers.studentName || !answers.phone) return setError("We need the student's name and a WhatsApp number.");
    setBusy(true); setError(null);
    try {
      router.push(await submitLead(answers, "b", String(f.get("website") ?? "")));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setBusy(false);
    }
  }

  const Q = ({ children }: { children: React.ReactNode }) => <h3 className="lab-bq">{children}</h3>;

  return (
    <div className="lab lab-b">
      <div className="lab-progress" aria-hidden="true">
        {STEPS.map((s, n) => <i key={s} className={n <= i ? "on" : ""} />)}
      </div>
      <p className="lab-count">{Math.min(i + 1, STEPS.length)} of {STEPS.length}</p>

      {step === "who" && (
        <div className="lab-screen">
          <Q>Who is this for?</Q>
          <div className="lab-choices">
            <button type="button" className="lab-choice" aria-pressed={a.who === "parent"} onClick={() => pick("who", "parent")}>
              <b>I&apos;m a parent</b><span>Booking for my child</span>
            </button>
            <button type="button" className="lab-choice" aria-pressed={a.who === "student"} onClick={() => pick("who", "student")}>
              <b>I&apos;m the student</b><span>Booking for myself</span>
            </button>
          </div>
          {a.who === "student" && (
            <p className="lab-note">Plans are agreed with parents, so a parent makes the booking. Send them this page; it takes them a minute.</p>
          )}
        </div>
      )}

      {step === "grade" && (
        <div className="lab-screen">
          <Q>Which grade is the student in?</Q>
          <div className="lab-chips big">
            {GRADES.map((g) => (
              <button key={g} type="button" className="lab-chip" aria-pressed={a.grade === g} onClick={() => pick("grade", g)}>{g}</button>
            ))}
          </div>
        </div>
      )}

      {step === "country" && (
        <div className="lab-screen">
          <Q>Where is the student at school?</Q>
          <div className="lab-chips big">
            {COUNTRIES.slice(0, 6).map((c) => (
              <button key={c.name} type="button" className="lab-chip" aria-pressed={a.country === c.name} onClick={() => pick("country", c.name)}>{c.flag} {c.name}</button>
            ))}
            <button type="button" className="lab-chip" aria-pressed={a.country === "Elsewhere"} onClick={() => pick("country", "Elsewhere")}>Elsewhere</button>
          </div>
        </div>
      )}

      {step === "aim" && (
        <div className="lab-screen">
          <Q>Where are they aiming?</Q>
          <div className="lab-chips big">
            {AIMS.map((x) => (
              <button key={x} type="button" className="lab-chip" aria-pressed={a.aim === x} onClick={() => pick("aim", x)}>{x}</button>
            ))}
          </div>
        </div>
      )}

      {step === "help" && (
        <div className="lab-screen">
          <Q>What would help most right now?</Q>
          <div className="lab-choices col">
            {HELP.map((h) => (
              <button key={h.v} type="button" className="lab-choice" aria-pressed={a.help === h.v} onClick={() => pick("help", h.v)}>
                <b>{h.v}</b><span>{h.d}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === "contact" && (
        <form className="lab-screen" onSubmit={onSubmit} noValidate>
          <Q>Where should the counselor reach you?</Q>
          <p className="lab-recap">
            {[a.grade, a.country, a.aim && `aiming at ${a.aim}`, a.help].filter(Boolean).join(" · ")}
          </p>
          <div className="lab-grid">
            <label className="lab-field"><span>Your name</span><input name="parentName" required placeholder="Noura Al-Hassan" autoComplete="name" /></label>
            <label className="lab-field"><span>Student&apos;s first name</span><input name="studentName" required placeholder="Layla" autoComplete="off" /></label>
            <label className="lab-field full"><span>Your WhatsApp number</span>
              <div className="lab-phone">
                <select name="code" defaultValue={phoneCodeFor(a.country)} aria-label="Country code">
                  {COUNTRIES.map((c) => <option key={c.code + c.name} value={c.code}>{c.flag} {c.code}</option>)}
                </select>
                <input name="phone" type="tel" inputMode="tel" required placeholder="5X XXX XXXX" autoComplete="tel-national" />
              </div>
            </label>
            <label className="lab-field full"><span>Email <em>optional</em></span><input name="email" type="email" placeholder="For the call confirmation" autoComplete="email" /></label>
          </div>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="honeypot" />
          <button type="submit" className="lab-submit" disabled={busy}>{busy ? "Sending…" : "Book my 15-minute call"}</button>
          {error && <p className="lab-error">{error}</p>}
        </form>
      )}

      {i > 0 && <button type="button" className="lab-back" onClick={back}>← Back</button>}
    </div>
  );
}
