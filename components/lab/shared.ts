// Shared bits for the /apply-lab lead-form experiments (localhost only for now).
export const GRADES = ["Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12", "Gap year"];

export const COUNTRIES: { name: string; code: string; flag: string }[] = [
  { name: "Saudi Arabia", code: "+966", flag: "🇸🇦" },
  { name: "Kuwait", code: "+965", flag: "🇰🇼" },
  { name: "UAE", code: "+971", flag: "🇦🇪" },
  { name: "Qatar", code: "+974", flag: "🇶🇦" },
  { name: "Bahrain", code: "+973", flag: "🇧🇭" },
  { name: "Oman", code: "+968", flag: "🇴🇲" },
  { name: "Jordan", code: "+962", flag: "🇯🇴" },
  { name: "Egypt", code: "+20", flag: "🇪🇬" },
  { name: "UK", code: "+44", flag: "🇬🇧" },
  { name: "US", code: "+1", flag: "🇺🇸" },
];

export const CURRICULA = ["American", "British", "IB", "National", "Other"];

export const AIMS = ["United States", "United Kingdom", "Both", "Not sure yet"];

export const HELP = [
  { v: "A plan for the next few years", d: "Subjects, activities, summers. Usually Grades 6 to 10." },
  { v: "Applications this year", d: "List, essays, deadlines. Grade 11 or 12." },
  { v: "SAT or ACT", d: "One-to-one tutoring with a senior tutor." },
  { v: "Essays only", d: "The Writing Team on every draft." },
  { v: "Not sure yet", d: "Tell us where things stand and we'll say." },
];

export type LeadAnswers = {
  who?: "parent" | "student";
  grade?: string;
  country?: string;
  curriculum?: string;
  aim?: string;
  help?: string;
  parentName?: string;
  studentName?: string;
  phoneCode?: string;
  phone?: string;
  email?: string;
};

export function phoneCodeFor(country?: string) {
  return COUNTRIES.find((c) => c.name === country)?.code ?? "+966";
}

/** Posts to the existing /api/lead route so Formspree + Zapier keep working. */
export async function submitLead(
  a: LeadAnswers,
  variant: string,
  website: string,
  opts: { source?: string; thankYou?: string } = {}
) {
  const schoolBits = [a.country, a.curriculum && `${a.curriculum} curriculum`, a.aim && `aiming at ${a.aim}`].filter(Boolean);
  // Ad attribution: /apply?source=fb-<concept> is forwarded to /api/lead.
  const source =
    (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("source")) ||
    opts.source ||
    `apply-lab-${variant}`;
  const payload = {
    parentName: a.parentName ?? "",
    studentName: a.studentName ?? "",
    gradeLevel: a.grade ?? "",
    parentEmail: a.email ?? "",
    parentPhone: `${a.phoneCode ?? ""} ${a.phone ?? ""}`.trim(),
    lookingFor: a.help ?? "",
    school: schoolBits.join(" · "),
    website,
    source,
  };
  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong. Please email us instead.");
  const q = new URLSearchParams();
  if (a.studentName) q.set("n", a.studentName);
  if (a.parentName) q.set("p", a.parentName.split(" ")[0]);
  if (a.grade) q.set("g", a.grade);
  // q=1 tells components/MetaPixel.tsx to fire the standard Lead event on the
  // thank-you page (every request from this form has a WhatsApp number).
  q.set("q", "1");
  return `${opts.thankYou ?? "/apply-lab/thank-you"}?${q.toString()}`;
}
