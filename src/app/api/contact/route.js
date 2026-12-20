import { NextResponse } from "next/server";
import { buildInquiryEmailHtml, buildInquiryEmailText } from "@/lib/emailTemplate";
import { SITE } from "@/data/portfolio";

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const phone = String(body?.phone || "").trim();
    const projectType = String(body?.projectType || "Web Design & Development").trim();
    const message = String(body?.message || "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill in your name, email, and message." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;

    // If Resend is not configured yet, signal client to use FormSubmit AJAX fallback cleanly.
    if (!resendKey) {
      return NextResponse.json({ ok: false, fallback: true }, { status: 200 });
    }

    const fromAddress =
      process.env.RESEND_FROM_EMAIL || "ByMohammadTahir <onboarding@resend.dev>";

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [SITE.email],
        reply_to: email,
        subject: `New Inquiry: ${projectType} — ${name}`,
        html: buildInquiryEmailHtml({ name, email, phone, projectType, message }),
        text: buildInquiryEmailText({ name, email, phone, projectType, message }),
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text().catch(() => "");
      console.error("Resend delivery failed:", resendRes.status, errText);
      return NextResponse.json(
        { ok: false, fallback: true, error: "Primary email delivery failed." },
        { status: 200 }
      );
    }

    return NextResponse.json({ ok: true, provider: "resend" }, { status: 200 });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to send your message right now." },
      { status: 500 }
    );
  }
}
