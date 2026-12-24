import { NextResponse } from "next/server";
import { Resend } from "resend";
import { render } from "@react-email/render";
import InquiryEmail from "../../../../components/emails/InquiryEmail";
import { SITE } from "@/data/portfolio";

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const phone = String(body?.phone || "").trim();
    const business = String(body?.business || "").trim();
    const location = String(body?.location || "").trim();
    const website = String(body?.website || "").trim();
    const services = Array.isArray(body?.services) ? body.services.filter(Boolean) : [];
    const projectType =
      services.length > 0
        ? services.join(", ")
        : String(body?.projectType || "Web Design & Development").trim();
    const budget = String(body?.budget || "").trim();
    const timeline = String(body?.timeline || "").trim();
    const message = String(body?.message || "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill in your name, email, and project description." },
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
    if (!resendKey) {
      return NextResponse.json({ ok: false, fallback: true }, { status: 200 });
    }

    const sentAt = new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(new Date());

    const emailComponent = (
      <InquiryEmail
        name={name}
        email={email}
        phone={phone}
        business={business}
        location={location}
        website={website}
        projectType={projectType}
        budget={budget}
        timeline={timeline}
        message={message}
        sentAt={sentAt}
      />
    );

    const [html, text] = await Promise.all([
      render(emailComponent),
      render(emailComponent, { plainText: true }),
    ]);

    const resend = new Resend(resendKey);
    const fromAddress =
      process.env.RESEND_FROM_EMAIL || "ByMohammadTahir <onboarding@resend.dev>";

    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [SITE.email],
      replyTo: email,
      subject: `New Inquiry: ${name}${budget ? ` (${budget})` : ""} — ByMohammadTahir`,
      html,
      text,
    });

    if (error) {
      console.error("Resend SDK error:", error);
      return NextResponse.json(
        { ok: false, fallback: true, error: error.message || "Email delivery failed." },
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
