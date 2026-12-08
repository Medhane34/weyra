import { NextResponse } from "next/server";
import { Resend } from "resend";
import { enquiryGuidance } from "@/lib/content/contact";

export const runtime = "nodejs";

/** Where enquiries land unless the deployment overrides it. */
const FALLBACK_TO = "info@weyragroup.com.et";

/**
 * Resend's shared sender, used only until a verified domain exists. It can
 * deliver to the Resend account owner's address and nothing else, so a
 * production deployment must set ENQUIRY_FROM_EMAIL to a verified sender.
 */
const FALLBACK_FROM = "Weyra Website <onboarding@resend.dev>";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** A single connection may send five enquiries a minute. */
const LIMIT = 5;
const WINDOW_MS = 60_000;
const recentRequests = new Map<string, number[]>();

function isThrottled(key: string): boolean {
  const now = Date.now();
  const timestamps = (recentRequests.get(key) ?? []).filter(
    (time) => now - time < WINDOW_MS,
  );
  timestamps.push(now);
  recentRequests.set(key, timestamps);

  if (recentRequests.size > 500) {
    for (const [entry, times] of recentRequests) {
      if (times.every((time) => now - time >= WINDOW_MS)) {
        recentRequests.delete(entry);
      }
    }
  }

  return timestamps.length > LIMIT;
}

function readString(
  source: Record<string, unknown>,
  key: string,
  max: number,
): string {
  const raw = source[key];
  return typeof raw === "string" ? raw.trim().slice(0, max) : "";
}

const HTML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => HTML_ENTITIES[character]);
}

function fail(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("enquiry: RESEND_API_KEY is not set");
    return fail("Email is not configured on this server.", 500);
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const client = forwarded?.split(",")[0]?.trim() || "unknown";
  if (isThrottled(client)) {
    return fail(
      "Too many enquiries from this connection. Try again in a minute.",
      429,
    );
  }

  let payload: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      return fail("Could not read the enquiry.", 400);
    }
    payload = parsed as Record<string, unknown>;
  } catch {
    return fail("Could not read the enquiry.", 400);
  }

  const name = readString(payload, "name", 120);
  const organisation = readString(payload, "organisation", 160);
  const email = readString(payload, "email", 200);
  const phone = readString(payload, "phone", 40);
  const brief = readString(payload, "brief", 5000);
  const requested = readString(payload, "interest", 80);

  const guidance =
    enquiryGuidance.find((entry) => entry.type === requested) ??
    enquiryGuidance[0];

  if (!name) return fail("Please include your name.", 400);
  if (!EMAIL_PATTERN.test(email)) {
    return fail("Please include an email address we can reply to.", 400);
  }
  if (brief.length < 10) {
    return fail("Please add a line or two about what you need.", 400);
  }

  const to = process.env.ENQUIRY_TO_EMAIL?.trim() || FALLBACK_TO;
  const from = process.env.ENQUIRY_FROM_EMAIL?.trim() || FALLBACK_FROM;

  const rows: [string, string][] = [
    ["Name", name],
    ["Organisation", organisation || "—"],
    ["Email", email],
    ["Telephone", phone || "—"],
    ["Enquiry", guidance.type],
    ["Desk", guidance.desk],
  ];

  const text = [
    "New enquiry from weyra website",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Brief:",
    brief,
    "",
    `Reply to this message to answer ${name} directly.`,
  ].join("\n");

  const html = `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f5f2ea;font-family:Helvetica,Arial,sans-serif;color:#081c38">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #dcd6c8;padding:28px">
      <p style="margin:0 0 6px;font-size:10px;letter-spacing:0.22em;text-transform:uppercase;color:#0e2a52">New website enquiry</p>
      <h1 style="margin:0 0 20px;font-size:22px;font-weight:600;line-height:1.25">${escapeHtml(guidance.type)}</h1>
      <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.6">
        ${rows
          .map(
            ([label, value]) => `<tr>
          <td style="padding:8px 12px 8px 0;border-bottom:1px solid #dcd6c8;width:34%;color:#3b4658;font-size:11px;text-transform:uppercase;letter-spacing:0.12em">${escapeHtml(label)}</td>
          <td style="padding:8px 0;border-bottom:1px solid #dcd6c8">${escapeHtml(value)}</td>
        </tr>`,
          )
          .join("")}
      </table>
      <h2 style="margin:24px 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:0.18em;color:#0e2a52">Brief</h2>
      <p style="margin:0;font-size:14px;line-height:1.7;white-space:pre-wrap">${escapeHtml(brief)}</p>
      <p style="margin:24px 0 0;padding-top:16px;border-top:1px solid #dcd6c8;font-size:12px;color:#3b4658">Reply to this message to answer ${escapeHtml(name)} directly.</p>
    </div>
  </body>
</html>`;

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `Website enquiry — ${guidance.type} — ${name}`,
      text,
      html,
    });

    if (error) {
      console.error("enquiry: Resend rejected the message", error);
      return fail("The enquiry could not be sent just now.", 502);
    }
  } catch (caught) {
    console.error("enquiry: send failed", caught);
    return fail("The enquiry could not be sent just now.", 502);
  }

  return NextResponse.json({ ok: true });
}
