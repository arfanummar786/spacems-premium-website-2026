import { NextResponse } from "next/server";
import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import { validateEnquiry, type EnquiryInput } from "@/lib/enquiry";

/**
 * Enquiry endpoint.
 *
 * Delivery:
 *  - If ENQUIRY_WEBHOOK_URL is set (e.g. a CRM, Zapier/Make hook, or an email service relay), the enquiry is POSTed there as JSON.
 *  - Otherwise it is appended to .data/enquiries.ndjson (useful locally; on serverless hosts configure the webhook instead).
 */
export async function POST(req: Request) {
  let body: Partial<EnquiryInput>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: silently accept bots without storing anything.
  if (body.website) return NextResponse.json({ ok: true });

  const errors = validateEnquiry(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const enquiry = {
    receivedAt: new Date().toISOString(),
    name: body.name!.trim(),
    company: (body.company ?? "").trim(),
    email: body.email!.trim(),
    phone: body.phone!.trim(),
    message: body.message!.trim(),
    product: (body.product ?? "General enquiry").slice(0, 120),
  };

  try {
    const hook = process.env.ENQUIRY_WEBHOOK_URL;
    if (hook) {
      const res = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(enquiry) });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } else {
      const dir = path.join(process.cwd(), ".data");
      await mkdir(dir, { recursive: true });
      await appendFile(path.join(dir, "enquiries.ndjson"), JSON.stringify(enquiry) + "\n", "utf8");
    }
  } catch (err) {
    console.error("[enquiry] delivery failed", err);
    return NextResponse.json({ ok: false, error: "We couldn't send your enquiry right now. Please try again or contact us directly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
