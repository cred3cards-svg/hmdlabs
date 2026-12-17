/**
 * Pushes a franchise lead into Zoho CRM (India data centre) through the CRM web form
 * "Franchise campaign - hmdlabs.in/franchise" (Leads module, tag franchise-campaign).
 * Zoho CRM then emails the lead owner ("Notify Leads Owner" is on in that web form).
 *
 * Env (Vercel → Production):
 *   ZOHO_CRM_WEBFORM_XNQSJSDP  value of the hidden "xnQsjsdp" input in the web form's source code
 *   ZOHO_CRM_WEBFORM_XMIWTLD   value of the hidden "xmIwtLD" input in the same code
 * These identify the form; they are the values Zoho puts in public web pages, not account passwords.
 */

const WEBFORM_URL = "https://crm.zoho.in/crm/WebToLeadForm";
const FORM_PAGE = "https://www.hmdlabs.in/franchise";
const ACTION_TYPE = "TGVhZHM="; // "Leads"

export interface ZohoLead {
  name: string;
  phone: string; // 10 digits
  district: string;
  town?: string;
  profile: string;
  source: string;
  campaign?: string | null;
  utm?: Record<string, string>;
  siteLeadId?: string;
}

export function zohoCrmConfigured() {
  return Boolean(process.env.ZOHO_CRM_WEBFORM_XNQSJSDP && process.env.ZOHO_CRM_WEBFORM_XMIWTLD);
}

export function buildZohoFields(lead: ZohoLead): Record<string, string> {
  const parts = lead.name.trim().split(/\s+/);
  const lastName = parts.length > 1 ? parts.slice(1).join(" ") : parts[0];
  const firstName = parts.length > 1 ? parts[0] : "";
  const place = [lead.town, lead.district].filter(Boolean).join(", ");

  const description = [
    `Franchise campaign signup (hmdlabs.in/franchise)`,
    `Profile: ${lead.profile}`,
    `District: ${lead.district}, West Bengal`,
    lead.town ? `Town / area: ${lead.town}` : null,
    `WhatsApp: https://wa.me/91${lead.phone}`,
    `Source: ${[lead.source, lead.campaign].filter(Boolean).join(" / ")}`,
    lead.utm && Object.keys(lead.utm).length
      ? `UTM: ${Object.entries(lead.utm).map(([k, v]) => `${k}=${v}`).join(", ")}`
      : null,
    lead.siteLeadId ? `Website lead ID: ${lead.siteLeadId}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return {
    "Last Name": lastName.slice(0, 80),
    "First Name": firstName.slice(0, 40),
    Company: `${lead.profile} – ${place}`.slice(0, 200),
    Mobile: `+91 ${lead.phone}`,
    "Lead Source": "Advertisement",
    "Address - City": (lead.town || lead.district).slice(0, 255),
    Description: description,
  };
}

/** Sends the lead to the Zoho CRM web form. */
export async function pushLeadToZohoCrm(lead: ZohoLead): Promise<{ pushed: boolean; reason?: string }> {
  if (!zohoCrmConfigured()) {
    console.warn("[zoho-crm] Not configured (ZOHO_CRM_WEBFORM_*). Lead:", lead.siteLeadId ?? lead.phone);
    return { pushed: false, reason: "not-configured" };
  }

  const body = new URLSearchParams({
    xnQsjsdp: process.env.ZOHO_CRM_WEBFORM_XNQSJSDP!,
    zc_gad: "",
    xmIwtLD: process.env.ZOHO_CRM_WEBFORM_XMIWTLD!,
    actionType: ACTION_TYPE,
    returnURL: FORM_PAGE,
    aG9uZXlwb3Q: "", // Zoho's own honeypot field: must stay empty
    ...buildZohoFields(lead),
  });

  try {
    const res = await fetch(WEBFORM_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        Referer: FORM_PAGE,
        Origin: "https://www.hmdlabs.in",
      },
      body,
      redirect: "manual",
      signal: AbortSignal.timeout(10_000),
    });
    // Zoho answers a post it takes either with a redirect to returnURL or with a small 200 page that
    // sends the browser there, and it does the same when the form IDs are wrong. So "pushed" means Zoho
    // took the request, not that a lead row was written: after changing the IDs, send one test lead.
    const location = res.headers.get("location") || "";
    if (res.status >= 300 && res.status < 400 && location.startsWith(FORM_PAGE)) return { pushed: true };
    const text = res.status === 200 ? await res.text() : "";
    if (res.status === 200 && text.includes(FORM_PAGE)) return { pushed: true };
    console.error("[zoho-crm] Rejected:", res.status, location || text.slice(0, 300));
    return { pushed: false, reason: `status-${res.status}` };
  } catch (err) {
    console.error("[zoho-crm] Request failed:", err);
    return { pushed: false, reason: "request-failed" };
  }
}
