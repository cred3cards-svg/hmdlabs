"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2, Lock } from "lucide-react";
import { WB_DISTRICTS } from "@/lib/utils";
import {
  FRANCHISE_WHATSAPP_DISPLAY,
  PARTNER_PROFILES,
  WA_GENERAL,
  whatsappLink,
} from "@/lib/franchise-campaign";
import {
  franchiseSignupSchema,
  type FranchiseSignupInput,
} from "@/lib/franchise-signup-schema";
import { event as fbEvent } from "@/components/analytics/MetaPixel";
import WhatsAppIcon from "./WhatsAppIcon";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

export default function SignupForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [sentName, setSentName] = useState("");
  const [sentDistrict, setSentDistrict] = useState("");
  const startedAt = useRef(Date.now());
  const doneHeading = useRef<HTMLHeadingElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FranchiseSignupInput>({
    resolver: zodResolver(franchiseSignupSchema),
    defaultValues: { name: "", phone: "", district: undefined, profile: undefined, town: "" },
  });

  useEffect(() => {
    if (status === "done") doneHeading.current?.focus();
  }, [status]);

  const onSubmit = async (data: FranchiseSignupInput) => {
    setStatus("sending");
    const params = new URLSearchParams(window.location.search);
    const utm: Record<string, string> = {};
    UTM_KEYS.forEach((k) => {
      const v = params.get(k);
      if (v) utm[k] = v.slice(0, 120);
    });
    const eventId = `evt_lead_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
    const honeypot =
      (document.getElementById("fc-website") as HTMLInputElement | null)?.value ?? "";

    try {
      const res = await fetch("/api/franchise/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          utm,
          eventId,
          website: honeypot,
          elapsedMs: Date.now() - startedAt.current,
          pageUrl: window.location.href,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      fbEvent("Lead", { content_name: "Franchise campaign signup", content_category: data.profile }, eventId);
      setSentName(data.name.trim().split(/\s+/)[0]);
      setSentDistrict(String(data.district));
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    const chatNow = whatsappLink(
      `Hi HMD Labs, I just applied for a franchise. My name is ${sentName}${
        sentDistrict ? ` from ${sentDistrict}` : ""
      }.`,
    );
    return (
      <div className="rounded-3xl border-t-[6px] border-accent-500 bg-white p-6 sm:p-8 shadow-2xl shadow-brand-950/15 ring-1 ring-black/5 text-center" aria-live="polite">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-8 w-8 text-green-600" aria-hidden />
        </div>
        <h2
          ref={doneHeading}
          tabIndex={-1}
          className="text-2xl font-bold text-gray-900 outline-none"
        >
          Application received{sentName ? `, ${sentName}` : ""}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-gray-600">
          Our franchise team will call you on the number you gave. Want to talk sooner? Message us on WhatsApp.
        </p>
        <a
          href={chatNow}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1ebe5b] hover:shadow-md active:scale-[.98]"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Chat on WhatsApp
        </a>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="relative rounded-3xl border-t-[6px] border-accent-500 bg-white p-5 sm:p-7 shadow-2xl shadow-brand-950/15 ring-1 ring-black/5"
      aria-labelledby="apply-heading"
    >
      <h2 id="apply-heading" className="text-xl font-bold text-gray-900 sm:text-2xl">
        Apply for a franchise
      </h2>
      <p className="mt-1.5 text-sm text-gray-500">One minute. No payment. Our team calls you back.</p>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="fc-name" className="label">Full name</label>
          <input
            id="fc-name"
            {...register("name")}
            className="input h-12 aria-[invalid=true]:border-red-400 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-100 text-base"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "fc-name-err" : undefined}
          />
          {errors.name && <p id="fc-name-err" className="form-error">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="fc-phone" className="label">WhatsApp number</label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-base font-medium text-gray-500">
              +91
            </span>
            <input
              id="fc-phone"
              {...register("phone")}
              className="input h-12 aria-[invalid=true]:border-red-400 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-100 pl-14 text-base tracking-wide"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="10-digit mobile"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "fc-phone-err" : undefined}
            />
          </div>
          {errors.phone && <p id="fc-phone-err" className="form-error">{errors.phone.message}</p>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="fc-district" className="label">District</label>
            <select
              id="fc-district"
              {...register("district")}
              className="input h-12 aria-[invalid=true]:border-red-400 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-100 text-base"
              defaultValue=""
              aria-invalid={!!errors.district}
              aria-describedby={errors.district ? "fc-district-err" : undefined}
            >
              <option value="" disabled>
                Choose district
              </option>
              {WB_DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            {errors.district && <p id="fc-district-err" className="form-error">{errors.district.message}</p>}
          </div>
          <div>
            <label htmlFor="fc-town" className="label">
              Town or area <span className="font-normal text-gray-400">(optional)</span>
            </label>
            <input
              id="fc-town"
              {...register("town")}
              className="input h-12 text-base"
              autoComplete="address-level2"
              placeholder="e.g. Barasat"
            />
          </div>
        </div>

        <fieldset aria-describedby={errors.profile ? "fc-profile-err" : undefined}>
          <legend className="label">Which fits you best?</legend>
          <div className="grid grid-cols-2 gap-2">
            {PARTNER_PROFILES.map((p, i) => (
              <label
                key={p.value}
                className={`cursor-pointer ${i === PARTNER_PROFILES.length - 1 && PARTNER_PROFILES.length % 2 ? "col-span-2" : ""}`}
              >
                <input type="radio" value={p.value} {...register("profile")} className="peer sr-only" />
                <span className="flex h-full min-h-[48px] w-full items-center justify-center rounded-xl border border-gray-200 bg-white px-3 py-2 text-center text-sm font-medium leading-tight text-gray-700 transition-colors duration-150 hover:border-brand-300 hover:bg-brand-50 peer-checked:border-brand-700 peer-checked:bg-brand-700 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500 peer-focus-visible:ring-offset-2">
                  {p.label}
                </span>
              </label>
            ))}
          </div>
          {errors.profile && <p id="fc-profile-err" className="form-error">{errors.profile.message}</p>}
        </fieldset>

        {/* Honeypot: hidden from people, filled by bots. */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="fc-website">Website</label>
          <input id="fc-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          We couldn&apos;t send your application. Try again, or message us on{" "}
          <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
            WhatsApp {FRANCHISE_WHATSAPP_DISPLAY}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="btn-accent group mt-5 h-14 w-full text-base"
      >
        {sending ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
            Sending
          </>
        ) : (
          <>
            Apply for a franchise
            <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
          </>
        )}
      </button>

      <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-gray-500">
        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
        <span>
          We&apos;ll contact you by call and WhatsApp about this franchise only. See our{" "}
          <a href="/privacy" className="underline underline-offset-2 hover:text-gray-700">
            privacy policy
          </a>
          .
        </span>
      </p>
    </form>
  );
}
