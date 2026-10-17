import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GuideCover } from "@/components/GuideCover";
import { BOOKING_URL } from "@/lib/booking";

export const metadata: Metadata = {
  title: "Thank you — Himmah Prep",
  description:
    "Thanks for requesting a consultation. Pick a time for your free 15-minute call.",
  robots: { index: false, follow: false },
};

export default function ApplyThankYouPage() {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero page-hero-tight">
          <div className="page-hero-inner">
            <p className="eyebrow">One more step</p>
            <h1 className="display">
              Pick a time <em>for your call.</em>
            </h1>
            <p className="lead">
              Choose a 15-minute slot that suits you and we&apos;ll call you on the WhatsApp number
              you gave us. It takes about 20 seconds.
            </p>
            <p style={{ marginTop: 24 }}>
              <a className="btn btn-primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Choose a time &rarr;
              </a>
            </p>
            <p className="muted-sm" style={{ marginTop: 14 }}>
              Prefer we pick? Do nothing and a senior advisor will message you within one business day.
            </p>
          </div>
        </section>

        <section className="shop-grid">
          <Link href="/shop/p/guide" className="product-card">
            <div className="product-cover">
              <GuideCover />
            </div>
            <div className="product-meta">
              <p className="eyebrow">While you wait — students often start here</p>
              <h2 className="serif product-title">
                The U.S. Application <em>Guide.</em>
              </h2>
              <p className="muted">
                Everything our advisors wish every Gulf student knew before junior year — written
                down in 58 pages. Includes four full accepted essays from students admitted to
                Stanford, Harvard, Emory, and UIUC.
              </p>
              <div className="product-price-row">
                <p className="product-price">
                  <s>$49</s> <strong>$19</strong>
                </p>
                <span className="btn btn-primary">Get the guide &rarr;</span>
              </div>
            </div>
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
