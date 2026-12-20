import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BOOKING_URL } from "@/lib/booking";
import "../form.css";

export const metadata: Metadata = {
  title: "Thank you — Himmah Prep",
  description: "Thanks for requesting a consultation. A senior counselor will message you on WhatsApp.",
  robots: { index: false, follow: false },
};

// The form passes n (student), p (parent first name), g (grade) and q=1, which
// components/MetaPixel.tsx reads to fire the Lead conversion on this page.
export default async function ApplyThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ n?: string; g?: string; p?: string }>;
}) {
  const { n, g, p } = await searchParams;
  const student = n?.trim();
  const parent = p?.trim();
  return (
    <>
      <Header />
      <main>
        <section className="page-hero page-hero-tight">
          <div className="page-hero-inner lab-ty">
            <p className="eyebrow">Received</p>
            <h1 className="display">
              {parent ? `Thank you, ${parent}.` : "Thank you."} <em>We&apos;ll be in touch on WhatsApp.</em>
            </h1>
            <p className="lead">
              A senior counselor will message you within one working day to fix a 15&#8209;minute call
              {student ? ` about ${student}` : ""}
              {g ? ` (${g})` : ""}. The message comes from Himmah Prep, so save the number when it arrives.
            </p>
            <div className="lab-ty-actions">
              <a className="btn btn-primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Pick a time now instead &rarr;
              </a>
              <span className="muted-sm" style={{ textTransform: "none", letterSpacing: 0, fontSize: 13 }}>
                Optional. If you do nothing, we message you.
              </span>
            </div>
          </div>
        </section>

        <section className="lab-ty-grid">
          <div className="lab-ty-card">
            <p className="eyebrow">Worth having ready for the call</p>
            <ol className="lab-ty-list">
              <li><b>The latest report card</b><span>Grades and the subjects being taken this year.</span></li>
              <li><b>What they do outside class</b><span>Clubs, sport, anything they have started or built. A rough list is fine.</span></li>
              <li><b>Your questions</b><span>Which universities, which country, what it costs, when to start. Ask anything.</span></li>
            </ol>
          </div>
          <div className="lab-ty-card">
            <p className="eyebrow">What the call is</p>
            <p className="lab-ty-p">
              Fifteen minutes with a senior counselor, not a sales team. You leave with a candid read on where
              the student stands, a realistic first list, and one clear next step. If we are not the right fit,
              we will say so.
            </p>
            <p className="lab-ty-p"><Link href="/results">Where Himmah Prep students have been accepted &rarr;</Link></p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
