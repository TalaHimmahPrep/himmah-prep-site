import { NextResponse } from "next/server";

export const runtime = "nodejs";

type LeadPayload = {
  parentName?: string;
  studentName: string;
  gradeLevel?: string;
  parentEmail: string;
  studentEmail?: string;
  studentPhone?: string;
  school?: string;
  currentSatScore?: string;
  parentPhone?: string;
  lookingFor?: string;
  /** Which annual plan the family is considering (qualifying question on /apply). */
  plan?: string;
  /** Name of the existing family who referred this lead (referral programme). */
  referredBy?: string;
  source?: string;
  /** Hidden honeypot field — bots fill it, humans don't. */
  website?: string;
};

function isString(v: unknown): v is string {
  return typeof v === "string";
}

export async function POST(req: Request) {
  let body: Partial<LeadPayload>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot — drop silently so bots don't learn anything.
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const parentName = isString(body.parentName) ? body.parentName.trim().slice(0, 120) : "";
  const studentName = isString(body.studentName) ? body.studentName.trim() : "";
  const gradeLevel = isString(body.gradeLevel) ? body.gradeLevel.trim() : "";
  const parentEmail = isString(body.parentEmail) ? body.parentEmail.trim() : "";
  const studentEmail = isString(body.studentEmail) ? body.studentEmail.trim() : "";
  const studentPhone = isString(body.studentPhone) ? body.studentPhone.trim() : "";
  const school = isString(body.school) ? body.school.trim() : "";
  const currentSatScore = isString(body.currentSatScore) ? body.currentSatScore.trim() : "";
  const parentPhone = isString(body.parentPhone) ? body.parentPhone.trim() : "";
  const lookingFor = isString(body.lookingFor) ? body.lookingFor.trim() : "";
  const plan = isString(body.plan) ? body.plan.trim().slice(0, 40) : "";
  const referredBy = isString(body.referredBy) ? body.referredBy.trim().slice(0, 120) : "";
  const source = isString(body.source) ? body.source.trim() : "main-form";
  const isBootcampEnrollment = source.startsWith("sat-bootcamp");

  // A consultation lead needs the student's name plus either an email or a
  // WhatsApp number (the /apply-lab forms collect a number only).
  const hasPhone = parentPhone.replace(/\D/g, "").length >= 7;
  if (!studentName || (!parentEmail && !hasPhone)) {
    return NextResponse.json(
      { ok: false, error: "Missing required field" },
      { status: 400 }
    );
  }

  if (parentEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(parentEmail)) {
    return NextResponse.json(
      { ok: false, error: "Invalid email" },
      { status: 400 }
    );
  }

  // Consultation requests need a reachable WhatsApp number — email-only
  // leads were not converting to booked calls (Oct 2026).
  if (!isBootcampEnrollment && parentPhone.replace(/\D/g, "").length < 7) {
    return NextResponse.json(
      { ok: false, error: "Please add a WhatsApp number so we can reach you" },
      { status: 400 }
    );
  }

  const endpoint = isBootcampEnrollment
    ? process.env.FORMSPREE_BOOTCAMP_ENDPOINT || process.env.FORMSPREE_ENDPOINT
    : process.env.FORMSPREE_ENDPOINT;
  if (!endpoint) {
    console.error("[lead] FORMSPREE_ENDPOINT not configured");
    return NextResponse.json(
      { ok: false, error: "Server not configured" },
      { status: 500 }
    );
  }

  const gradeLabel = gradeLevel || "Not specified";

  const subject = isBootcampEnrollment
    ? `SAT Bootcamp enrollment — ${studentName} (${gradeLabel})`
    : `Consultation request — ${studentName} (${gradeLabel})${parentName ? ` · parent ${parentName}` : ""}${plan ? ` · ${plan}` : ""}${lookingFor ? ` · ${lookingFor}` : ""}${referredBy ? ` · referred by ${referredBy}` : ""} [${source}]`;

  const payload = {
    ...(parentName && { parentName }),
    studentName,
    gradeLevel: gradeLabel,
    parentEmail: parentEmail || "not given",
    ...(studentEmail && { studentEmail }),
    ...(studentPhone && { studentPhone }),
    ...(school && { school }),
    ...(currentSatScore && { currentSatScore }),
    ...(parentPhone && { parentPhone }),
    ...(lookingFor && { lookingFor }),
    ...(plan && { plan }),
    ...(referredBy && { referredBy }),
    source,
    _subject: subject,
    ...(parentEmail && { _replyto: parentEmail }),
    userAgent: req.headers.get("user-agent") ?? "",
    referer: req.headers.get("referer") ?? "",
  };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      console.error("[lead] formspree responded with", res.status, await res.text());
      return NextResponse.json(
        { ok: false, error: "Upstream rejected" },
        { status: 502 }
      );
    }
  } catch (err) {
    console.error("[lead] formspree fetch failed", err);
    return NextResponse.json(
      { ok: false, error: "Upstream unreachable" },
      { status: 502 }
    );
  }

  // Fire-and-await Zapier webhook for the auto-confirmation email. Bootcamp
  // enrollments use a separate webhook (welcome pack) — the consultation
  // confirmation must NOT go out to bootcamp enrollees. Failures don't block
  // the user-facing success — Formspree already has the lead.
  const zapierUrl = isBootcampEnrollment
    ? process.env.ZAPIER_BOOTCAMP_WEBHOOK
    : process.env.ZAPIER_LEAD_WEBHOOK;
  if (zapierUrl) {
    try {
      const zapRes = await fetch(zapierUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(parentName && { parentName }),
          studentName,
          gradeLevel: gradeLabel,
          parentEmail,
          ...(studentEmail && { studentEmail }),
          ...(studentPhone && { studentPhone }),
          ...(school && { school }),
          ...(currentSatScore && { currentSatScore }),
          ...(parentPhone && { parentPhone }),
          ...(lookingFor && { lookingFor }),
          ...(plan && { plan }),
          ...(referredBy && { referredBy }),
          source,
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!zapRes.ok) {
        console.error("[lead] zapier webhook responded with", zapRes.status);
      }
    } catch (err) {
      console.error("[lead] zapier webhook fetch failed", err);
    }
  }

  return NextResponse.json({ ok: true });
}
