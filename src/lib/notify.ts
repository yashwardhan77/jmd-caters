import "server-only";
import nodemailer from "nodemailer";

/**
 * Emails the team when a new booking enquiry arrives.
 *
 * Works with any SMTP account (for Gmail: an App Password, see .env.local.example).
 * If SMTP is not configured it does nothing: enquiries are still saved and
 * shown in the admin console.
 */

export interface NewEnquiryEmail {
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: number;
  packagePreference: string | null;
  venueCity: string;
  message: string | null;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function notifyNewEnquiry(e: NewEnquiryEmail): Promise<void> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, NOTIFY_EMAILS, NEXT_PUBLIC_SITE_URL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !NOTIFY_EMAILS) {
    console.info("notifyNewEnquiry: SMTP not configured, skipping email");
    return;
  }

  const port = Number(SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const date = new Date(`${e.eventDate}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const waNumber = e.phone.replace(/\D/g, "");
  const rows: [string, string][] = [
    ["Name", e.name],
    ["Phone", e.phone],
    ["Event", e.eventType],
    ["Date", date],
    ["Guests", String(e.guestCount)],
    ["Package", e.packagePreference || "Not decided yet"],
    ["City / Venue", e.venueCity],
    ["Message", e.message || "-"],
  ];
  const adminUrl = `${NEXT_PUBLIC_SITE_URL || ""}/admin/enquiries`;

  const text =
    `New booking enquiry on the website\n\n` +
    rows.map(([k, v]) => `${k}: ${v}`).join("\n") +
    `\n\nCall: tel:${e.phone.replace(/\s/g, "")}\nWhatsApp: https://wa.me/${waNumber}\nAdmin: ${adminUrl}\n`;

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:560px">
      <h2 style="color:#6B1A1A;margin:0 0 12px">New booking enquiry</h2>
      <table style="border-collapse:collapse;width:100%;font-size:14px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 8px;color:#6B1A1A;font-weight:bold;border-bottom:1px solid #eee;width:120px">${escapeHtml(k)}</td>` +
              `<td style="padding:6px 8px;border-bottom:1px solid #eee">${escapeHtml(v)}</td></tr>`
          )
          .join("")}
      </table>
      <p style="margin:16px 0">
        <a href="tel:${escapeHtml(e.phone.replace(/\s/g, ""))}" style="background:#6B1A1A;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none">Call</a>
        &nbsp;
        <a href="https://wa.me/${waNumber}" style="background:#16a34a;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none">WhatsApp</a>
        &nbsp;
        <a href="${escapeHtml(adminUrl)}" style="color:#6B1A1A">Open admin</a>
      </p>
    </div>`;

  try {
    await transport.sendMail({
      from: `"JMD Website" <${SMTP_USER}>`,
      to: NOTIFY_EMAILS,
      subject: `New enquiry: ${e.name}, ${e.eventType}, ${date}, ${e.guestCount} guests`,
      text,
      html,
    });
  } catch (err) {
    // The enquiry is already saved; a failed email must not affect the visitor.
    console.error("notifyNewEnquiry: email failed:", err instanceof Error ? err.message : err);
  }
}
