import type { ValidatedInquiry } from "./inquiry-schema.ts";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildInquiryEmailHtml(
  inquiry: ValidatedInquiry,
  submittedAtIso: string
): string {
  const safeName = escapeHtml(inquiry.name);
  const safeEmail = inquiry.email ? escapeHtml(inquiry.email) : "";
  const safePhone = inquiry.phone ? escapeHtml(inquiry.phone) : "";
  const safeCompany = escapeHtml(inquiry.company || "Not provided");
  const safeType = escapeHtml(inquiry.projectType);
  const safeBudget = escapeHtml(inquiry.budget || "Not specified");
  const safeTimeline = escapeHtml(inquiry.timeline || "Not specified");
  const safeDescription = escapeHtml(inquiry.description).replace(
    /\n/g,
    "<br />"
  );
  const safeDate = escapeHtml(submittedAtIso);

  const phoneOnlyBanner =
    !safeEmail && safePhone
      ? `<div style="margin-bottom:20px;padding:14px 16px;background-color:#E8D59E;border:1px solid #AD9C8E;">
           <p style="margin:0;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#75665B;font-weight:bold;">Phone-Only Inquiry — Call or WhatsApp</p>
           <p style="margin:4px 0 0;font-size:18px;font-weight:bold;color:#29231F;">${safePhone}</p>
         </div>`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#F7E6CA;font-family:Arial,Helvetica,sans-serif;color:#29231F;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background-color:#FFFCF7;border:1px solid #AD9C8E;">
      <tr>
        <td style="background-color:#29231F;padding:20px 24px;color:#FFFCF7;">
          <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#E8D59E;font-family:monospace;">NEW CLIENT INQUIRY</p>
          <h1 style="margin:8px 0 0;font-size:22px;line-height:1.25;">${safeType}</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px;">
          ${phoneOnlyBanner}
          <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E8D59E;width:160px;color:#75665B;font-weight:bold;">Client Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #E8D59E;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E8D59E;color:#75665B;font-weight:bold;">Email</td>
              <td style="padding:10px 0;border-bottom:1px solid #E8D59E;">${
                safeEmail
                  ? `<a href="mailto:${safeEmail}" style="color:#29231F;font-weight:bold;">${safeEmail}</a>`
                  : "Not provided"
              }</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E8D59E;color:#75665B;font-weight:bold;">Phone Number</td>
              <td style="padding:10px 0;border-bottom:1px solid #E8D59E;">${
                safePhone
                  ? `<strong style="color:#29231F;">${safePhone}</strong>`
                  : "Not provided"
              }</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E8D59E;color:#75665B;font-weight:bold;">Company / Business</td>
              <td style="padding:10px 0;border-bottom:1px solid #E8D59E;">${safeCompany}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E8D59E;color:#75665B;font-weight:bold;">Estimated Budget</td>
              <td style="padding:10px 0;border-bottom:1px solid #E8D59E;">${safeBudget}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E8D59E;color:#75665B;font-weight:bold;">Expected Timeline</td>
              <td style="padding:10px 0;border-bottom:1px solid #E8D59E;">${safeTimeline}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E8D59E;color:#75665B;font-weight:bold;">Submitted (UTC)</td>
              <td style="padding:10px 0;border-bottom:1px solid #E8D59E;">${safeDate}</td>
            </tr>
          </table>

          <div style="margin-top:20px;padding:16px;background-color:#F7E6CA;border:1px solid #AD9C8E;">
            <p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#75665B;font-weight:bold;">Project Description</p>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#29231F;">${safeDescription}</p>
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildInquiryEmailText(
  inquiry: ValidatedInquiry,
  submittedAtIso: string
): string {
  return [
    `NEW PROJECT INQUIRY: ${inquiry.projectType}`,
    `----------------------------------------`,
    `Client Name: ${inquiry.name}`,
    `Email: ${inquiry.email || "Not provided"}`,
    `Phone: ${inquiry.phone || "Not provided"}`,
    `Company / Business: ${inquiry.company || "Not provided"}`,
    `Project Type: ${inquiry.projectType}`,
    `Estimated Budget: ${inquiry.budget || "Not specified"}`,
    `Expected Timeline: ${inquiry.timeline || "Not specified"}`,
    `Submitted (UTC): ${submittedAtIso}`,
    ``,
    `Project Description:`,
    inquiry.description,
  ].join("\n");
}
