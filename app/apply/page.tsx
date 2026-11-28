import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LeadForm } from "@/components/LeadForm";
import { AcceptedRotator } from "@/components/AcceptedRotator";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.himmahprep.com/apply" },
  title: "Apply for a Free Consultation for College Counseling — Himmah Prep",
  description:
    "Book a free consultation with Ivy League college advisors. Limited spots available. Students admitted to Harvard, Stanford, MIT, and every top 20 US university. Founded by Harvard and UPenn graduates.",
  openGraph: {
    title: "Apply for a Free Consultation for College Counseling — Himmah Prep",
    description:
      "Book a free consultation with Ivy League college advisors. Students admitted to Harvard, Stanford, MIT, and every top 20 US university.",
    url: "https://www.himmahprep.com/apply",
  },
};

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
              Tell us about <em>the&nbsp;student.</em>
            </h1>
            <p className="lead">
              A free 15-minute call with one of our senior advisors. You'll leave with a candid
              read on where the student stands, and the honest version of how we'd help.
            </p>
            <ul className="trust-row">
              <li>Founded by Harvard &amp; UPenn graduates</li>
              <li>100% college acceptance track record</li>
              <li>Students admitted to every top-20 US university</li>
            </ul>
            </div>
            <div className="letters-desktop">
              <AcceptedRotator />
            </div>
          </div>
        </section>

        <section className="apply-grid">
          <div className="apply-form-card">
            <LeadForm />
          </div>
          <div className="letters-mobile">
            <AcceptedRotator />
          </div>
          <aside className="apply-side">
            <p className="eyebrow">What happens next</p>
            <ol className="steps">
              <li>
                <span className="step-num serif">01</span>
                <div>
                  <h4>Complete the 2-minute form</h4>
                  <p className="muted">
                    Just enough for us to understand the student and their goals.
                  </p>
                </div>
              </li>
              <li>
                <span className="step-num serif">02</span>
                <div>
                  <h4>Pick a time on the next page</h4>
                  <p className="muted">
                    Choose a 15-minute slot that suits you. We call you; nothing to download.
                  </p>
                </div>
              </li>
              <li>
                <span className="step-num serif">03</span>
                <div>
                  <h4>15-minute call</h4>
                  <p className="muted">
                    Where the student stands, a realistic first list, one clear next step. No pressure.
                  </p>
                </div>
              </li>
            </ol>
            <p className="apply-note muted-sm">
              All enquiries are confidential. All consultations are with an Ivy League graduate.
            </p>
          </aside>
        </section>
      </main>
      <Footer />
    </>
  );
}
