import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { school } from "@/content/school";
import { buildEnquiryEmail, type Enquiry } from "@/lib/enquiry-email";

// Runs on the server only. Nothing here is sent to the visitor's browser.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STAGES = ["Pre-primary", "Primary", "Middle", "Secondary"];

// Simple limit: 5 enquiries per visitor per 10 minutes.
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

function fail(status: number, error: string) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(req: Request) {
  // Only accept requests that come from our own website.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return fail(403, "forbidden");
    } catch {
      return fail(403, "forbidden");
    }
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(ip)) return fail(429, "too_many_requests");

  const length = Number(req.headers.get("content-length") ?? 0);
  if (length > 10_000) return fail(413, "too_large");

  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return fail(400, "bad_request");
  }
  const str = (k: string) =>
    typeof data[k] === "string" ? (data[k] as string).trim() : "";

  const enquiry: Enquiry = {
    variant: str("variant") === "contact" ? "contact" : "admission",
    source: oneLine(str("source")).slice(0, 80) || "Website",
    parentName: oneLine(str("parentName")).slice(0, 100),
    childName: oneLine(str("childName")).slice(0, 100),
    stage: str("stage"),
    phone: str("phone"),
    email: oneLine(str("email")).slice(0, 120),
    message: str("message").slice(0, 500),
  };

  const isAdmission = enquiry.variant === "admission";
  const valid =
    enquiry.parentName.length >= 2 &&
    /^[6-9]\d{9}$/.test(enquiry.phone) &&
    (!enquiry.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) &&
    (isAdmission
      ? enquiry.childName.length >= 2 && STAGES.includes(enquiry.stage)
      : enquiry.message.length >= 5);
  if (!valid) return fail(400, "invalid");

  // Mail server settings come from environment variables (any SMTP server).
  const smtpHost = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.MAIL_FROM || user;
  const to = process.env.ENQUIRY_TO_EMAIL || user;
  if (!smtpHost || !from || !to) return fail(500, "not_configured");

  // Port 465 uses SSL/TLS from the start. Other ports (587) must upgrade to TLS.
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : port === 465;
  const requireTLS = process.env.SMTP_REQUIRE_TLS !== "false";

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port,
      secure,
      requireTLS: !secure && requireTLS,
      auth: user && pass ? { user, pass } : undefined,
      tls: { minVersion: "TLSv1.2" },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    const mail = buildEnquiryEmail(enquiry, school.name);
    await transporter.sendMail({
      from: `"${school.name} website" <${from}>`,
      to,
      replyTo: enquiry.email || undefined,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    // Log only the error code, never the visitor's details.
    console.error("Enquiry email failed:", (err as { code?: string }).code);
    return fail(502, "send_failed");
  }
}
