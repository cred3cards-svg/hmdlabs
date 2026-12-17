// Shared constants for the /franchise WhatsApp campaign page and its signup API.

/** All franchise queries go to this WhatsApp number (digits only, with country code). */
export const FRANCHISE_WHATSAPP = "917685879723";
export const FRANCHISE_WHATSAPP_DISPLAY = "+91 76858 79723";

export function whatsappLink(message: string) {
  return `https://wa.me/${FRANCHISE_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export const WA_GENERAL = whatsappLink(
  "Hi HMD Labs, I'd like to know more about your franchise.",
);
export const WA_RATE_CARD = whatsappLink(
  "Hi HMD Labs, please share your B2B rate card for franchise partners.",
);

/** Who the applicant is. `type` maps onto the existing FranchiseType enum so admin filters keep working. */
export const PARTNER_PROFILES = [
  { value: "lab", label: "Pathology lab", type: "FULL_LAB", score: 80 },
  { value: "collection", label: "Collection centre", type: "COLLECTION_CENTER", score: 75 },
  { value: "hospital", label: "Hospital or nursing home", type: "FULL_LAB", score: 80 },
  { value: "doctor", label: "Doctor or clinic", type: "MINI_LAB", score: 65 },
  { value: "new", label: "Starting a new centre", type: "COLLECTION_CENTER", score: 50 },
] as const;

export type PartnerProfile = (typeof PARTNER_PROFILES)[number]["value"];
