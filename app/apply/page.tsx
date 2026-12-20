import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AcceptedRotator } from "@/components/AcceptedRotator";
import { LeadFormA } from "@/components/lab/LeadFormA";
import "./form.css";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.himmahprep.com/apply" },
  title: "Free College Counseling Consultation | Himmah Prep",
  description:
    "Request a free consultation with Ivy League college advisors. Students accepted to Harvard, Stanford, MIT and every top 20 US university.",
  openGraph: {
    title: "Request a Free Consultation for College Counseling — Himmah Prep",
    description:
      "Request a free consultation with Ivy League college advisors. Students accepted to Harvard, Stanford, MIT and every top 20 US university.",
    url: "https://www.himmahprep.com/apply",
    images: OG_IMAGE,
  },
};

const STEPS = [
  ["Four fields, under a minute", "Just enough for us to know who we're calling about."],
  ["A WhatsApp message within a working day", "A senior counselor, not a sales team, to fix a time that suits you."],
  ["A 15-minute call", "Where the student stands, a realistic first list, one clear next step. No pressure."],
];

export default function ApplyPage() {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero apply-hero">
          <div className="page-hero-inner apply-hero-split">
            <div>
              <p className="eyebrow">Free consultation</p>
              <h1 className="display">
                Let&apos;s talk about <em>the&nbsp;student.</em>
              </h1>
              <p className="lead">
                Four fields, then a senior counselor messages you on WhatsApp to fix a free
                15-minute call. You&apos;ll leave it with a candid read on where the student stands.
              </p>
              <ul className="trust-row">
                <li>Founded by Harvard &amp; UPenn graduates</li>
                <li>Students accepted to every Ivy League university</li>
                <li>Oxford and Cambridge too. Since 2020</li>
              </ul>
            </div>
            <div className="letters-desktop">
              <AcceptedRotator />
            </div>
          </div>
        </section>

        <section className="apply-grid">
          <div className="apply-form-card">
            <LeadFormA look="card" live />
          </div>
          <div className="letters-mobile">
            <AcceptedRotator />
          </div>
          <aside className="apply-side">
            <p className="eyebrow">What happens next</p>
            <ol className="steps">
              {STEPS.map(([h, p], i) => (
                <li key={h}>
                  <span className="step-num serif">0{i + 1}</span>
                  <div>
                    <h4>{h}</h4>
                    <p className="muted">{p}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="apply-note muted-sm">
              All enquiries are confidential. Full counseling starts at $2,000 a year; pricing is
              confirmed on the call.
            </p>
          </aside>
        </section>
      </main>
      <Footer />
    </>
  );
}
