import { z } from "zod";
import { WB_DISTRICTS } from "@/lib/utils";
import { PARTNER_PROFILES } from "@/lib/franchise-campaign";

/** Accepts "98765 43210", "+91 98765-43210", "098765 43210"; returns the 10-digit mobile or the cleaned input. */
export function normalizeIndianMobile(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

const profileValues = PARTNER_PROFILES.map((p) => p.value) as [string, ...string[]];

export const franchiseSignupSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name")
    .max(80, "Keep the name under 80 characters"),
  phone: z
    .string()
    .transform(normalizeIndianMobile)
    .refine((v) => /^[6-9]\d{9}$/.test(v), "Enter a 10-digit Indian mobile number"),
  district: z.enum(WB_DISTRICTS, {
    errorMap: () => ({ message: "Choose your district" }),
  }),
  profile: z.enum(profileValues, {
    errorMap: () => ({ message: "Tell us who you are" }),
  }),
  town: z.string().trim().max(80, "Keep the town under 80 characters").optional().or(z.literal("")),
});

export type FranchiseSignupInput = z.input<typeof franchiseSignupSchema>;
export type FranchiseSignup = z.output<typeof franchiseSignupSchema>;
