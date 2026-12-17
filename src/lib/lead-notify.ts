import nodemailer from "nodemailer";

/**
 * Emails the team when a franchise lead arrives.
 *
 * Env (set in Vercel, never in the repo):
 *   LEAD_NOTIFY_EMAIL  who gets the alert; comma-separate several addresses
 *   SMTP_HOST          e.g. smtp.gmail.com
 *   SMTP_PORT          465 (SSL) or 587 (STARTTLS); default 465
 *   SMTP_USER          the mailbox that sends, e.g. the Gmail address
 *   SMTP_PASS          its password; for Gmail an App Password, not the login password
 *   SMTP_FROM          optional From line, default "HMD Labs Leads <SMTP_USER>"
 */

export interface LeadAlert {
  id?: string;
  name: string;
  phone: string; // 10 digits
  district: string;
  town?: string;
  profile: string;
  source: string;
  campaign?: string | null;
  pageUrl?: string;
  savedToDb: boolean;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function leadEmailConfigured() {
  return Boolean(
    process.env.LEAD_NOTIFY_EMAIL && process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS,
  );
}

export async function sendLeadAlert(lead: LeadAlert): Promise<{ sent: boolean; reason?: string }> {
  if (!leadEmailConfigured()) {
    console.warn("[lead-notify] Email not configured (LEAD_NOTIFY_EMAIL / SMTP_*). Lead:", lead.id ?? lead.phone);
    return { sent: false, reason: "not-configured" };
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 10_000,
  });

  const when = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date());
  const intl = `91${lead.phone}`;
  const pretty = `+91 ${lead.phone.slice(0, 5)} ${lead.phone.slice(5)}`;
  const waLink = `https://wa.me/${intl}?text=${encodeURIComponent(
    `Hi ${lead.name}, this is HMD Labs. Thanks for applying for our franchise.`,
  )}`;

  const rows: [string, string][] = [
    ["Name", esc(lead.name)],
    ["Mobile", `<a href="tel:+${intl}">${pretty}</a> · <a href="${waLink}">WhatsApp them</a>`],
    ["Profile", esc(lead.profile)],
    ["District", esc(lead.district)],
    ["Town / area", esc(lead.town || "—")],
    ["Source", esc([lead.source, lead.campaign].filter(Boolean).join(" / "))],
    ["Received", `${when} IST`],
    ["Lead ID", lead.id ? esc(lead.id) : "<b style=\"color:#b91c1c\">Not saved to the database, copy these details now</b>"],
  ];

  const html = `<!doctype html><html><body style="margin:0;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;color:#111827">
  <div style="max-width:560px;margin:0 auto;padding:24px">
    <div style="background:#122754;color:#fff;border-radius:14px 14px 0 0;padding:18px 22px">
      <div style="font-size:13px;color:#bbdffe">HMD Labs · Franchise campaign</div>
      <div style="font-size:20px;font-weight:bold;margin-top:4px">New franchise lead: ${esc(lead.name)}</div>
    </div>
    <table style="width:100%;background:#fff;border-collapse:collapse;border-radius:0 0 14px 14px">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:10px 22px;border-top:1px solid #f3f4f6;color:#6b7280;font-size:13px;width:120px;vertical-align:top">${k}</td><td style="padding:10px 22px;border-top:1px solid #f3f4f6;font-size:15px">${v}</td></tr>`,
        )
        .join("")}
    </table>
    <p style="font-size:12px;color:#6b7280;margin-top:14px">All franchise leads are also in the admin dashboard under Leads &amp; CRM → Franchise Leads.</p>
  </div></body></html>`;

  const text = [
    `New franchise lead: ${lead.name}`,
    `Mobile: ${pretty}  (WhatsApp: https://wa.me/${intl})`,
    `Profile: ${lead.profile}`,
    `District: ${lead.district}`,
    `Town / area: ${lead.town || "-"}`,
    `Source: ${[lead.source, lead.campaign].filter(Boolean).join(" / ")}`,
    `Received: ${when} IST`,
    `Lead ID: ${lead.id ?? "NOT SAVED TO DATABASE - copy these details now"}`,
  ].join("\n");

  try {
    await transport.sendMail({
      from: process.env.SMTP_FROM || `"HMD Labs Leads" <${process.env.SMTP_USER}>`,
      to: process.env.LEAD_NOTIFY_EMAIL,
      subject: `New franchise lead: ${lead.name} · ${lead.district}${lead.savedToDb ? "" : " (NOT SAVED)"}`,
      text,
      html,
    });
    return { sent: true };
  } catch (err) {
    console.error("[lead-notify] Send failed:", err);
    return { sent: false, reason: "send-failed" };
  }
}
