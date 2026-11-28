"use client";

import { useEffect, useState } from "react";
import { UniversityLogo, type UniversitySlug } from "@/components/UniversityLogo";

// Universities named on the Results page as having admitted a Himmah Prep student.
const ROTATION: { slug: UniversitySlug; label: string }[] = [
  { slug: "harvard", label: "Harvard" },
  { slug: "yale", label: "Yale" },
  { slug: "princeton", label: "Princeton" },
  { slug: "stanford", label: "Stanford" },
  { slug: "columbia", label: "Columbia" },
  { slug: "mit", label: "MIT" },
  { slug: "penn", label: "Penn" },
  { slug: "cornell", label: "Cornell" },
  { slug: "oxford", label: "Oxford" },
  { slug: "brown", label: "Brown" },
  { slug: "dartmouth", label: "Dartmouth" },
  { slug: "cambridge", label: "Cambridge" },
];

const INTERVAL_MS = 2600;

/** A small pile of decision letters; the top letter's letterhead changes every few seconds. */
export function AcceptedRotator() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % ROTATION.length), INTERVAL_MS);
    return () => clearInterval(t);
  }, [paused]);

  const u = ROTATION[i];

  return (
    <div
      className="letters"
      aria-label="Decision letters from universities that have accepted Himmah Prep students"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="letters-pile" aria-hidden="true">
        <span className="letters-sheet s2" />
        <span className="letters-sheet s1" />
      </div>
      <article className="letters-top" key={u.slug}>
        <header className="letters-head">
          <UniversityLogo slug={u.slug} label={u.label} className="letters-logo" />
          <span className="letters-office">Office of Admissions</span>
        </header>
        <p className="letters-dear">Dear <span className="letters-redact" /></p>
        <h3 className="letters-congrats">Congratulations.</h3>
        <p className="letters-body">
          It is with great pleasure that we offer you admission to {u.label}.
        </p>
        <span className="letters-stamp">Accepted</span>
      </article>
      <p className="letters-caption">
        Letters like these have reached Himmah Prep families from all eight Ivies, MIT, Stanford,
        Oxford and Cambridge.
      </p>
    </div>
  );
}
