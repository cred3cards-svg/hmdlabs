import nodemailer from "nodemailer";

/**
 * Emails the team when a franchise lead arrives.
 *
 * First choice: the Zoho Mail incoming webhook "HMD Franchise Leads" (Zoho Mail → Settings →
 * Developer space → Webhooks, post format Mail). It drops the alert into the Zoho Mail inbox.
 *   ZOHO_MAIL_WEBHOOK_URL  the URL Zoho shows once when the webhook is generated (it holds a key:
 *                          Vercel only, never the repo)
 *
 * Fallback, used only when the webhook is not set or fails: plain SMTP.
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
  /** true when Zoho CRM accepted the lead (see zoho-crm.ts for what that does and does not prove) */
  inCrm?: boolean;
}

type SendResult = { sent: boolean; via?: "zoho-webhook" | "smtp"; reason?: string };

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function smtpConfigured() {
  return Boolean(
    process.env.LEAD_NOTIFY_EMAIL && process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS,
  );
}

export function leadEmailConfigured() {
  return Boolean(process.env.ZOHO_MAIL_WEBHOOK_URL) || smtpConfigured();
}

const ZOHO_CRM_LEADS = "https://crm.zoho.in/crm/org60101158662/tab/Leads";

/** Subject, HTML and plain-text body of the alert; shared by both senders. */
export function renderLeadAlert(lead: LeadAlert) {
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
    ["Zoho CRM", lead.inCrm ? `Sent to <a href="${ZOHO_CRM_LEADS}">CRM Leads</a>` : "<b style=\"color:#b91c1c\">Not sent to Zoho CRM</b>"],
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
    <p style="font-size:12px;color:#6b7280;margin-top:14px">Every franchise lead is also in the website admin under Leads &amp; CRM → Franchise Leads.</p>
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
    `Zoho CRM: ${lead.inCrm ? `sent to CRM Leads (${ZOHO_CRM_LEADS})` : "NOT sent"}`,
  ].join("\n");

  const subject = `New franchise lead: ${lead.name} · ${lead.district}${lead.savedToDb ? "" : " (NOT SAVED)"}`;
  return { subject, html, text };
}

/** Zoho Mail incoming webhook: JSON {subject, content}; the content is the HTML body. */
async function sendViaZohoWebhook(lead: LeadAlert): Promise<SendResult> {
  const { subject, html } = renderLeadAlert(lead);
  try {
    const res = await fetch(process.env.ZOHO_MAIL_WEBHOOK_URL!, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject, content: html }),
      signal: AbortSignal.timeout(8_000),
    });
    if (res.ok) return { sent: true, via: "zoho-webhook" };
    console.error("[lead-notify] Zoho webhook rejected:", res.status, (await res.text()).slice(0, 300));
    return { sent: false, reason: `zoho-${res.status}` };
  } catch (err) {
    console.error("[lead-notify] Zoho webhook failed:", err);
    return { sent: false, reason: "zoho-request-failed" };
  }
}

async function sendViaSmtp(lead: LeadAlert): Promise<SendResult> {
  const { subject, html, text } = renderLeadAlert(lead);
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
  try {
    await transport.sendMail({
      from: process.env.SMTP_FROM || `"HMD Labs Leads" <${process.env.SMTP_USER}>`,
      to: process.env.LEAD_NOTIFY_EMAIL,
      subject,
      text,
      html,
    });
    return { sent: true, via: "smtp" };
  } catch (err) {
    console.error("[lead-notify] SMTP send failed:", err);
    return { sent: false, reason: "smtp-send-failed" };
  }
}

export async function sendLeadAlert(lead: LeadAlert): Promise<SendResult> {
  if (!leadEmailConfigured()) {
    console.warn("[lead-notify] Email not configured (ZOHO_MAIL_WEBHOOK_URL or SMTP_*). Lead:", lead.id ?? lead.phone);
    return { sent: false, reason: "not-configured" };
  }
  if (process.env.ZOHO_MAIL_WEBHOOK_URL) {
    const viaZoho = await sendViaZohoWebhook(lead);
    if (viaZoho.sent || !smtpConfigured()) return viaZoho;
  }
  return sendViaSmtp(lead);
}
