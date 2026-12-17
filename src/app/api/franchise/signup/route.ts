import { NextRequest, NextResponse } from "next/server";
import type { FranchiseType, WBDistrict } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { franchiseSignupSchema } from "@/lib/franchise-signup-schema";
import { PARTNER_PROFILES } from "@/lib/franchise-campaign";
import { sendLeadAlert } from "@/lib/lead-notify";
import { sendServerEvent } from "@/lib/meta-capi";
import { pushLeadToZohoCrm } from "@/lib/zoho-crm";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const DUPLICATE_WINDOW_MS = 30 * 60 * 1000;

/** Campaign-page signup: validate, save the lead, add it to Zoho CRM, email the team, tell Meta. */
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid request" }, { status: 400 });
  }

  // Bots: a filled honeypot or a form sent under 1.5 s after the page loaded. Answer OK, keep nothing.
  const elapsed = Number(body.elapsedMs);
  if ((typeof body.website === "string" && body.website.trim()) || (Number.isFinite(elapsed) && elapsed < 1500)) {
    return NextResponse.json({ success: true });
  }

  const parsed = franchiseSignupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Please check the form", errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }
  const { name, phone, district, town, profile: profileValue } = parsed.data;
  const profile = PARTNER_PROFILES.find((p) => p.value === profileValue)!;

  const rawUtm = (body.utm && typeof body.utm === "object" ? body.utm : {}) as Record<string, unknown>;
  const utm: Record<string, string> = {};
  for (const k of UTM_KEYS) {
    if (typeof rawUtm[k] === "string" && rawUtm[k]) utm[k] = (rawUtm[k] as string).slice(0, 120);
  }
  const source = utm.utm_source ? `campaign:${utm.utm_source}` : "franchise-landing";
  const pageUrl = typeof body.pageUrl === "string" ? body.pageUrl.slice(0, 500) : undefined;

  // A double tap or a resubmit within 30 minutes is the same lead: no second row, no second email.
  let leadId: string | undefined;
  let dbError = false;
  try {
    const recent = await prisma.franchiseLead.findFirst({
      where: { phone, createdAt: { gte: new Date(Date.now() - DUPLICATE_WINDOW_MS) } },
      select: { id: true },
    });
    if (recent) return NextResponse.json({ success: true, duplicate: true });

    const lead = await prisma.franchiseLead.create({
      data: {
        applicantName: name,
        phone,
        email: "",
        franchiseType: profile.type as FranchiseType,
        preferredDistrict: district.toUpperCase().replace(/\s+/g, "_") as WBDistrict,
        preferredCity: town || district,
        currentOccupation: profile.label,
        status: "NEW",
        score: profile.score >= 65 ? "HOT" : "WARM",
        leadScore: profile.score,
        source,
        campaign: utm.utm_campaign ?? "franchise-whatsapp",
        utmParams: Object.keys(utm).length ? utm : undefined,
        notes: `Franchise campaign page. Profile: ${profile.label}.${town ? ` Town/area: ${town}.` : ""}`,
        termsAccepted: true,
        termsAcceptedAt: new Date(),
      },
      select: { id: true },
    });
    leadId = lead.id;
  } catch (err) {
    dbError = true;
    console.error("[franchise-signup] DB save failed:", err);
  }

  // Meta runs alongside; CRM first so the email can say whether the lead reached Zoho CRM.
  const capi =
    typeof body.eventId === "string" && body.eventId
      ? sendServerEvent(
          "Lead",
          body.eventId,
          pageUrl || req.headers.get("referer") || req.url,
          {
            ph: [`91${phone}`],
            fn: [name.split(/\s+/)[0]],
            ct: [district],
            client_ip_address: req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || undefined,
            client_user_agent: req.headers.get("user-agent") || undefined,
          },
          { content_name: "Franchise campaign signup", content_category: profile.value },
        ).catch((err) => console.error("[franchise-signup] CAPI failed:", err))
      : Promise.resolve();

  const crm = await pushLeadToZohoCrm({
    name,
    phone,
    district,
    town: town || undefined,
    profile: profile.label,
    source,
    campaign: utm.utm_campaign,
    utm,
    siteLeadId: leadId,
  });

  // The email goes out even when the DB save failed, so the lead is never lost.
  const email = await sendLeadAlert({
    id: leadId,
    name,
    phone,
    district,
    town: town || undefined,
    profile: profile.label,
    source,
    campaign: utm.utm_campaign,
    pageUrl,
    savedToDb: !dbError,
    inCrm: crm.pushed,
  });
  await capi;
  const emailSent = email.sent;

  if (dbError && !emailSent && !crm.pushed) {
    return NextResponse.json({ message: "Could not save your application" }, { status: 500 });
  }
  return NextResponse.json({ success: true });
}
