function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Generates an editorial HTML inquiry email matching ByMohammadTahir's
 * warm stone & terracotta design system (#f6f4ee / #fffdf9 / #111110 / #e04f1f).
 */
export function buildInquiryEmailHtml({
  name,
  email,
  phone = "",
  projectType = "Web Design & Development",
  message,
}) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone || "Not provided");
  const safeProject = escapeHtml(projectType || "General Inquiry");
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br />");

  const digits = String(phone || "").replace(/\D/g, "");
  const whatsappUrl =
    digits.length >= 8
      ? `https://wa.me/${digits}?text=${encodeURIComponent(
          `Hi ${name}, thanks for reaching out via ByMohammadTahir regarding "${projectType}".`
        )}`
      : "";

  const sentAt = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Project Inquiry — ByMohammadTahir</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f6f4ee;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111110;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f6f4ee;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#fffdf9;border:1px solid #e2dcd0;border-radius:18px;overflow:hidden;">
            <!-- Header -->
            <tr>
              <td style="padding:24px 28px;border-bottom:1px solid #e2dcd0;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td align="left" valign="middle">
                      <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                        <tr>
                          <td style="width:32px;height:32px;border-radius:999px;background-color:#111110;color:#f6f4ee;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;font-weight:600;text-align:center;line-height:32px;">
                            MT
                          </td>
                          <td style="padding-left:10px;font-size:15px;font-weight:700;letter-spacing:-0.02em;color:#111110;">
                            ByMohammadTahir
                          </td>
                        </tr>
                      </table>
                    </td>
                    <td align="right" valign="middle" style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:#76726a;letter-spacing:0.08em;text-transform:uppercase;">
                      <span style="display:inline-block;width:7px;height:7px;border-radius:999px;background-color:#16a34a;margin-right:6px;vertical-align:middle;"></span>New Inquiry
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Title Band -->
            <tr>
              <td style="padding:28px 28px 18px 28px;">
                <p style="margin:0 0 10px 0;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#e04f1f;">
                  01 &mdash; Contact Form
                </p>
                <h1 style="margin:0;font-size:28px;line-height:1.12;letter-spacing:-0.03em;font-weight:600;color:#111110;">
                  New project inquiry<br />
                  <span style="font-weight:400;color:#76726a;">from ${safeName}.</span>
                </h1>
              </td>
            </tr>

            <!-- Ruled Details Table -->
            <tr>
              <td style="padding:6px 28px 20px 28px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top:1px solid #e2dcd0;border-bottom:1px solid #e2dcd0;">
                  <tr>
                    <td style="padding:12px 0;width:36%;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#76726a;border-bottom:1px solid #ece8de;">
                      Client
                    </td>
                    <td style="padding:12px 0;font-size:14px;font-weight:600;color:#111110;border-bottom:1px solid #ece8de;">
                      ${safeName}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 0;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#76726a;border-bottom:1px solid #ece8de;">
                      Email
                    </td>
                    <td style="padding:12px 0;font-size:14px;border-bottom:1px solid #ece8de;">
                      <a href="mailto:${safeEmail}" style="color:#e04f1f;text-decoration:none;font-weight:500;">${safeEmail}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 0;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#76726a;border-bottom:1px solid #ece8de;">
                      Phone / WA
                    </td>
                    <td style="padding:12px 0;font-size:14px;color:#111110;border-bottom:1px solid #ece8de;">
                      ${safePhone}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 0;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#76726a;border-bottom:1px solid #ece8de;">
                      Project Type
                    </td>
                    <td style="padding:12px 0;font-size:13px;border-bottom:1px solid #ece8de;">
                      <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#fae7df;color:#e04f1f;font-weight:600;font-size:12px;">
                        ${safeProject}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 0;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#76726a;">
                      Received
                    </td>
                    <td style="padding:12px 0;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;color:#46433d;">
                      ${escapeHtml(sentAt)} IST
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Message Box -->
            <tr>
              <td style="padding:0 28px 24px 28px;">
                <p style="margin:0 0 8px 0;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#76726a;">
                  Message
                </p>
                <div style="background-color:#f6f4ee;border:1px solid #e2dcd0;border-radius:12px;padding:16px 18px;font-size:14px;line-height:1.65;color:#111110;">
                  ${safeMessage}
                </div>
              </td>
            </tr>

            <!-- Action Buttons -->
            <tr>
              <td style="padding:0 28px 28px 28px;">
                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td style="padding-right:10px;">
                      <a href="mailto:${safeEmail}?subject=${encodeURIComponent(
                        `Re: ${projectType} — ByMohammadTahir`
                      )}" style="display:inline-block;padding:11px 22px;border-radius:999px;background-color:#111110;color:#f6f4ee;font-size:13px;font-weight:600;text-decoration:none;">
                        Reply to ${safeName} &rarr;
                      </a>
                    </td>
                    ${
                      whatsappUrl
                        ? `<td>
                      <a href="${whatsappUrl}" style="display:inline-block;padding:11px 20px;border-radius:999px;border:1px solid #c8c0b0;background-color:#fffdf9;color:#111110;font-size:13px;font-weight:500;text-decoration:none;">
                        WhatsApp
                      </a>
                    </td>`
                        : ""
                    }
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Dark Editorial Footer -->
            <tr>
              <td style="background-color:#0e0e0d;padding:20px 28px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td style="font-size:13px;font-weight:600;color:#f5f2eb;">
                      ByMohammadTahir
                    </td>
                    <td align="right" style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:#908b81;">
                      Surat, India &middot; Portfolio Inquiry
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildInquiryEmailText({
  name,
  email,
  phone = "",
  projectType = "Web Design & Development",
  message,
}) {
  return [
    "NEW PROJECT INQUIRY — ByMohammadTahir",
    "--------------------------------------",
    `Client: ${name}`,
    `Email: ${email}`,
    `Phone / WA: ${phone || "Not provided"}`,
    `Project Type: ${projectType}`,
    "",
    "Message:",
    message,
  ].join("\n");
}
