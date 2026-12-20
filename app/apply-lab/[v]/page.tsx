import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AcceptedRotator } from "@/components/AcceptedRotator";
import { LeadFormA } from "@/components/lab/LeadFormA";
import { LeadFormB } from "@/components/lab/LeadFormB";
import { LeadFormC } from "@/components/lab/LeadFormC";
import "../../apply/form.css";

export const metadata: Metadata = { title: "Free consultation — Himmah Prep", robots: { index: false, follow: false } };

const KEYS = ["a", "a2", "a3", "b", "c"] as const;
type Key = (typeof KEYS)[number];
const LABEL: Record<Key, string> = { a: "A · Card", a2: "A · Letter", a3: "A · Panel", b: "B · Steps", c: "C · Diagnostic" };

const VARIANTS: Record<Key, { form: React.ReactNode; h1: React.ReactNode; lead: string; step1: string; card?: string }> = {
  a: { form: <LeadFormA look="card" />, h1: <>Let&apos;s talk about <em>the student.</em></>, lead: "Four fields, then a senior counselor messages you on WhatsApp to fix a free 15-minute call. You'll leave it with a candid read on where the student stands.", step1: "Four fields, under a minute" },
  a2: { form: <LeadFormA look="letter" />, h1: <>One sentence. <em>Then a call.</em></>, lead: "Fill in the blanks and a senior counselor messages you on WhatsApp to fix a 15-minute call. You'll leave the call with a candid read on where the student stands.", step1: "One sentence, under a minute", card: "paper" },
  a3: { form: <LeadFormA look="panel" />, h1: <>Let&apos;s talk about <em>the student.</em></>, lead: "Four fields, then a senior counselor messages you on WhatsApp to fix a free 15-minute call. You'll leave it with a candid read on where the student stands, a realistic first list and one clear next step.", step1: "Four fields, under a minute" },
  b: { form: <LeadFormB />, h1: <>Five quick questions, <em>then a call.</em></>, lead: "Tell us a little about the student, one question at a time. A senior counselor then calls you for 15 minutes with a candid read on where they stand.", step1: "Five taps and a number, two minutes" },
  c: { form: <LeadFormC />, h1: <>Where does the student <em>stand?</em></>, lead: "Four quick answers and a WhatsApp number. A senior counselor calls you for 15 minutes with a candid read, a realistic first list, and one clear next step.", step1: "Four taps and a number, two minutes" },
};

export function generateStaticParams() { return KEYS.map((v) => ({ v })); }

const Switch = ({ v }: { v: Key }) => (
  <nav className="lab-switch" aria-label="Versions">
    {KEYS.map((k) => <Link key={k} href={`/apply-lab/${k}`} aria-current={k === v ? "page" : undefined}>{LABEL[k]}</Link>)}
  </nav>
);

const STEPS = (step1: string) => [
  [step1, "Just enough for us to know who we're calling about."],
  ["A WhatsApp message within a working day", "A senior counselor, not a sales team, to fix a time that suits you."],
  ["A 15-minute call", "Where the student stands, a realistic first list, one clear next step. No pressure."],
];

export default async function LabVariant({ params }: { params: Promise<{ v: string }> }) {
  const { v } = await params;
  if (!KEYS.includes(v as Key)) notFound();
  const key = v as Key;
  const cfg = VARIANTS[key];

  if (key === "a3") {
    return (
      <>
        <Header />
        <main>
          <section className="lab-panel">
            <div className="lab-panel-inner">
              <div>
                <Switch v={key} />
                <p className="eyebrow">Free consultation</p>
                <h1>{cfg.h1}</h1>
                <p className="lead">{cfg.lead}</p>
                <ul className="lab-trust">
                  <li>Founded by Harvard &amp; UPenn graduates</li>
                  <li>Students accepted to every Ivy League university, Oxford and Cambridge</li>
                  <li>Since 2020. Riyadh, Jeddah, Kuwait, Dubai, online</li>
                </ul>
              </div>
              <div className="lab-panel-card">{cfg.form}</div>
            </div>
          </section>
          <section className="lab-panel-steps">
            {STEPS(cfg.step1).map(([h, p], i) => (
              <div key={h}><b>0{i + 1}</b><div><h4>{h}</h4><p>{p}</p></div></div>
            ))}
          </section>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main>
        <section className="page-hero apply-hero">
          <div className="page-hero-inner apply-hero-split">
            <div>
              <Switch v={key} />
              <p className="eyebrow">Free consultation</p>
              <h1 className="display">{cfg.h1}</h1>
              <p className="lead">{cfg.lead}</p>
              <ul className="trust-row">
                <li>Founded by Harvard &amp; UPenn graduates</li>
                <li>Students accepted to every Ivy League university</li>
                <li>Oxford and Cambridge too. Since 2020</li>
              </ul>
            </div>
            <div className="letters-desktop"><AcceptedRotator /></div>
          </div>
        </section>
        <section className="apply-grid">
          <div className={"apply-form-card" + (cfg.card ? ` ${cfg.card}` : "")}>{cfg.form}</div>
          <div className="letters-mobile"><AcceptedRotator /></div>
          <aside className="apply-side">
            <p className="eyebrow">What happens next</p>
            <ol className="steps">
              {STEPS(cfg.step1).map(([h, p], i) => (
                <li key={h}><span className="step-num serif">0{i + 1}</span><div><h4>{h}</h4><p className="muted">{p}</p></div></li>
              ))}
            </ol>
            <p className="apply-note muted-sm">All enquiries are confidential. Full counseling starts at $2,000 a year; pricing is confirmed on the call.</p>
          </aside>
        </section>
      </main>
      <Footer />
    </>
  );
}
