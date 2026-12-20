import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "../apply/form.css";

export const metadata: Metadata = { title: "Lead form lab — Himmah Prep", robots: { index: false, follow: false } };

export default function LabIndex() {
  return (
    <>
      <Header />
      <main className="lab-index">
        <h1>Three new versions of the apply form.</h1>
        <p>All three post to the same place as the live form, so a test submission will arrive in Formspree with the source marked apply-lab. Open each one on your phone too.</p>
        <div className="lab-cards">
          <Link href="/apply-lab/a2"><small>Version A · Letter</small><b>One sentence.</b><p>The same three fields written as a sentence you fill in, on paper, in the serif. Echoes the acceptance letters.</p></Link>
          <Link href="/apply-lab/a3"><small>Version A · Panel</small><b>On maroon.</b><p>The form is the first thing on the page, inside a maroon band with gold chips. No hero above it.</p></Link>
          <Link href="/apply-lab/a"><small>Version A</small><b>Three fields.</b><p>Grade, the student&apos;s first name, a WhatsApp number. The shortest possible path from an ad to a call.</p></Link>
          <Link href="/apply-lab/b"><small>Version B</small><b>One question at a time.</b><p>Six screens, big choice cards, a progress bar. Feels like a conversation; contact details come last, once the parent is invested.</p></Link>
          <Link href="/apply-lab/c"><small>Version C</small><b>The diagnostic.</b><p>One page of chips: grade, curriculum, aim, what would help. A sentence builds as they answer, then name and WhatsApp.</p></Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
