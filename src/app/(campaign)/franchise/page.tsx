import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeIndianRupee,
  Building2,
  Clock,
  FileCheck2,
  FlaskConical,
  Handshake,
  Microscope,
  Rocket,
  ShieldCheck,
  Stethoscope,
  TestTube2,
  Zap,
} from "lucide-react";
import SignupForm from "@/components/modules/franchise-campaign/SignupForm";
import StickyBar from "@/components/modules/franchise-campaign/StickyBar";
import WhatsAppIcon from "@/components/modules/franchise-campaign/WhatsAppIcon";
import styles from "@/components/modules/franchise-campaign/campaign.module.css";
import {
  FRANCHISE_WHATSAPP_DISPLAY,
  WA_GENERAL,
  WA_RATE_CARD,
} from "@/lib/franchise-campaign";

const TITLE = "HMD Labs Franchise – Partner with a NABL-Accredited Lab in West Bengal";
const DESCRIPTION =
  "Own a diagnostic franchise backed by HMD Labs: NABL accredited, fastest reporting and guaranteed lowest B2B pricing. Apply in one minute.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hmdlabs.in"),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/franchise" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/franchise",
    siteName: "HMD Labs",
    title: "Own an HMD Labs diagnostic franchise",
    description: "NABL accredited · Fastest reporting · Guaranteed lowest B2B pricing. Apply in one minute.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Own an HMD Labs diagnostic franchise",
    description: "NABL accredited · Fastest reporting · Guaranteed lowest B2B pricing.",
  },
};

const HERO_USPS = [
  { icon: ShieldCheck, title: "NABL accredited", line: "Reports doctors already trust" },
  { icon: Zap, title: "Fastest reporting", line: "Our lab never closes" },
  { icon: BadgeIndianRupee, title: "Lowest B2B pricing", line: "Guaranteed, on every test" },
];

const PROFILES = [
  {
    icon: FlaskConical,
    title: "Pathology labs",
    line: "Send us the tests you don't run in-house and offer your patients the full menu.",
  },
  {
    icon: TestTube2,
    title: "Collection centres",
    line: "Collect locally, we test and report, and you earn on every sample.",
  },
  {
    icon: Stethoscope,
    title: "Doctors and clinics",
    line: "Offer diagnostic tests at your clinic without running a lab.",
  },
  {
    icon: Building2,
    title: "Hospitals and nursing homes",
    line: "Back up your in-house lab with a NABL partner that works round the clock.",
  },
  {
    icon: Rocket,
    title: "First-time owners",
    line: "Open a collection centre in your area with the HMD Labs name behind it.",
  },
];

const STEPS = [
  { title: "Apply", line: "Fill in the one-minute form with your name, number and district." },
  { title: "Get a call", line: "Our franchise team calls you on phone or WhatsApp." },
  { title: "Agree your rates", line: "We share the B2B rate card and partner terms for your area." },
  { title: "Start sending samples", line: "You collect, we test at our NABL lab, your patients get reports." },
];

const RATE_ROWS = ["CBC", "Lipid profile", "Thyroid profile", "HbA1c", "Vitamin D"];

const PIPELINE = [
  { icon: TestTube2, label: "Collected" },
  { icon: FlaskConical, label: "At our lab" },
  { icon: Microscope, label: "Tested" },
  { icon: FileCheck2, label: "Report out" },
];

export default function FranchiseCampaignPage() {
  const year = new Date().getFullYear();

  return (
    <>
      <a
        href="#apply"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-800 focus:shadow-lg"
      >
        Skip to the application form
      </a>

      {/* ── Header ── */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur">
        <div className="section-container flex h-16 items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link href="/" aria-label="HMD Labs home" className="shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/hmd-logo.png" alt="HMD Labs" width={86} height={40} className="h-10 w-auto" />
            </Link>
            <span className="h-8 w-px bg-gray-200" aria-hidden />
            <Image
              src="/nabl-logo.png"
              alt="NABL accredited"
              width={44}
              height={46}
              className="h-11 w-auto mix-blend-multiply"
            />
          </div>
          <a
            href={WA_GENERAL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#25D366] px-3.5 text-sm font-semibold text-[#128C4B] transition-all duration-200 hover:bg-[#25D366]/10 active:scale-[.98] sm:px-4"
          >
            <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
            <span className="hidden sm:inline">{FRANCHISE_WHATSAPP_DISPLAY}</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
        </div>
      </header>

      <main>
        {/* ── Hero + form ── */}
        <section
          id="top"
          className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-brand-950 to-brand-900 text-white"
        >
          <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
            <Image
              src="/images/indian_lab_tech_3_1774854598547.png"
              alt=""
              fill
              sizes="100vw"
              quality={60}
              className="object-cover object-[center_30%] opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/90 to-brand-950/50" />
          </div>
          <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-3xl" aria-hidden />

          <div className="section-container relative z-10 grid gap-8 py-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-center lg:gap-14 lg:py-16">
            <div>
              <div className="flex flex-wrap gap-2 motion-safe:animate-fade-in">
                <span className="badge-nabl">
                  <Award className="h-3 w-3" aria-hidden />
                  NABL Accredited
                </span>
                <span className="badge-24x7">
                  <Clock className="h-3 w-3" aria-hidden />
                  24×7 Lab
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-300 ring-1 ring-amber-500/30">
                  <Handshake className="h-3 w-3" aria-hidden />
                  Franchise enquiries open
                </span>
              </div>

              <h1 className="mt-5 text-[2rem] font-bold leading-[1.15] tracking-tight motion-safe:animate-fade-in motion-safe:[animation-delay:80ms] sm:text-5xl lg:text-[3.4rem]">
                Own a diagnostic franchise backed by a{" "}
                <span className="text-amber-400">NABL‑accredited lab</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-100 motion-safe:animate-fade-in motion-safe:[animation-delay:160ms] sm:text-lg">
                For pathology labs, collection centres, clinics and first-time owners across West Bengal. You
                collect the samples. We test them fast and bill you at guaranteed lowest B2B rates.
              </p>

              <ul className="mt-6 grid gap-2.5 motion-safe:animate-fade-in motion-safe:[animation-delay:240ms] sm:grid-cols-3 sm:gap-3">
                {HERO_USPS.map(({ icon: Icon, title, line }) => (
                  <li
                    key={title}
                    className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/10 sm:flex-col sm:items-start sm:gap-2 sm:py-4"
                  >
                    <Icon className="h-6 w-6 shrink-0 text-amber-400" aria-hidden />
                    <div>
                      <div className="font-display text-sm font-semibold text-white sm:text-base">{title}</div>
                      <div className="text-xs text-brand-200 sm:text-sm">{line}</div>
                    </div>
                  </li>
                ))}
              </ul>

              <div
                id="hero-cta"
                className="mt-6 flex flex-col gap-3 motion-safe:animate-fade-in motion-safe:[animation-delay:320ms] sm:flex-row lg:hidden"
              >
                <a href="#apply" className="btn-accent h-14 text-base sm:flex-1">
                  Apply for a franchise
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </a>
                <a
                  href={WA_GENERAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-xl border border-[#25D366] px-6 text-base font-semibold text-[#25D366] transition-all duration-200 hover:bg-[#25D366]/10 active:scale-[.98] sm:flex-1"
                >
                  <WhatsAppIcon />
                  Ask on WhatsApp
                </a>
              </div>

              <p className="mt-6 text-sm text-brand-300 motion-safe:animate-fade-in motion-safe:[animation-delay:320ms]">
                800+ tests · Lab open 24×7 · All 23 districts of West Bengal
              </p>
            </div>

            <div id="apply" className="scroll-mt-20 motion-safe:animate-fade-in motion-safe:[animation-delay:200ms]">
              <SignupForm />
              <p className="mt-4 text-center text-sm text-brand-200">
                Questions first?{" "}
                <a
                  href={WA_GENERAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
                >
                  WhatsApp {FRANCHISE_WHATSAPP_DISPLAY}
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* ── Three reasons ── */}
        <section id="why" className="section-py bg-white">
          <div className="section-container">
            <div className="max-w-2xl">
              <h2 className="section-title">Three reasons partners send their samples to HMD Labs</h2>
              <p className="section-subtitle">
                Your patients judge you by the report and how soon it arrives. Your business runs on the margin.
                We built our partner offer around all three.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {/* NABL */}
              <article className="card flex flex-col p-6 hover:-translate-y-0.5">
                <div className="flex h-40 items-center justify-center gap-6 rounded-2xl bg-amber-50 ring-1 ring-amber-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/hmd-logo.png" alt="HMD Labs" width={120} height={56} className="h-14 w-auto" />
                  <span className="h-14 w-px bg-amber-200" aria-hidden />
                  <Image
                    src="/nabl-logo.png"
                    alt="NABL accredited"
                    width={72}
                    height={75}
                    className="h-[72px] w-auto mix-blend-multiply"
                  />
                </div>
                <h3 className="mt-6 text-xl font-bold text-gray-900">NABL accredited</h3>
                <p className="mt-2 text-base leading-relaxed text-gray-600">
                  Every report comes out of our NABL-accredited lab, so the doctors in your area can trust the name
                  on it from your first day.
                </p>
              </article>

              {/* Fastest reporting */}
              <article className="card flex flex-col p-6 hover:-translate-y-0.5">
                <div className="flex h-40 flex-col justify-center rounded-2xl bg-brand-50 px-3 ring-1 ring-brand-100">
                  <div className={styles.track}>
                    <div className={styles.line} aria-hidden />
                    <div className={styles.dotLane} aria-hidden>
                      <span className={styles.dot} />
                    </div>
                    <ol className="relative grid grid-cols-4">
                      {PIPELINE.map(({ icon: Icon, label }, i) => (
                        <li key={label} className="flex flex-col items-center gap-2 text-center">
                          <span className={`${styles.node} ${styles[`n${i}` as "n0"]}`}>
                            <Icon className="h-5 w-5" aria-hidden />
                          </span>
                          <span className="text-xs font-medium text-gray-700">{label}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
                <h3 className="mt-6 text-xl font-bold text-gray-900">Fastest reporting</h3>
                <p className="mt-2 text-base leading-relaxed text-gray-600">
                  Our lab runs 24×7, so your samples are tested as they arrive, not held for the next shift.
                  Quicker reports keep your patients coming back to you.
                </p>
              </article>

              {/* Lowest B2B pricing */}
              <article className="card flex flex-col p-6 hover:-translate-y-0.5">
                <div className="flex h-40 items-center justify-center rounded-2xl bg-green-50 px-4 ring-1 ring-green-100">
                  <div className="w-full max-w-[260px] rounded-xl bg-white p-3 shadow-card ring-1 ring-black/5">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                      <span className="text-xs font-semibold text-gray-900">B2B rate card</span>
                      <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-800">
                        Lowest guaranteed
                      </span>
                    </div>
                    <ul className="mt-1.5 space-y-1" aria-hidden>
                      {RATE_ROWS.slice(0, 4).map((t) => (
                        <li key={t} className="flex items-center justify-between text-[11px] text-gray-600">
                          {t}
                          <span className="h-2 w-10 rounded-full bg-gray-200 blur-[1.5px]" />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <h3 className="mt-6 text-xl font-bold text-gray-900">Guaranteed lowest B2B pricing</h3>
                <p className="mt-2 text-base leading-relaxed text-gray-600">
                  We guarantee the lowest possible B2B rates across our 800+ tests, so you keep more of every bill.
                  Ask for the rate card and compare.
                </p>
                <a
                  href={WA_RATE_CARD}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-4 inline-flex min-h-[44px] items-center gap-2 self-start text-sm font-semibold text-brand-700 hover:text-brand-800"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  <span className="bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 [background-image:linear-gradient(currentColor,currentColor)] group-hover:bg-[length:100%_1px]">
                    Get the rate card on WhatsApp
                  </span>
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* ── Who can partner ── */}
        <section id="who" className="section-py bg-gray-50">
          <div className="section-container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
              <Image
                src="/images/indian_lab_tech_1_1774854541766.png"
                alt="A technician loading blood samples into an automated analyser"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                quality={70}
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div>
              <h2 className="section-title">Who can partner with us</h2>
              <p className="section-subtitle">
                Whether you already run a lab or are opening your first centre, the offer is the same: our NABL lab,
                our reporting speed and our lowest B2B rates.
              </p>
              <ul className="mt-8 space-y-5">
                {PROFILES.map(({ icon: Icon, title, line }) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900">{title}</h3>
                      <p className="mt-0.5 text-base leading-relaxed text-gray-600">{line}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── How it works ── */}
        <section id="steps" className="section-py bg-white">
          <div className="section-container">
            <div className="max-w-2xl">
              <h2 className="section-title">From application to first sample in four steps</h2>
              <p className="section-subtitle">No long paperwork up front. Start with the form and we take it from there.</p>
            </div>
            <ol className="relative mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <span className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-brand-200 lg:block" aria-hidden />
              {STEPS.map(({ title, line }, i) => (
                <li key={title} className="relative flex flex-col lg:items-center lg:text-center">
                  <span className="step-dot step-dot-active h-12 w-12 text-base ring-8 ring-white">{i + 1}</span>
                  <h3 className="mt-4 text-lg font-bold text-gray-900">{title}</h3>
                  <p className="mt-1.5 text-base leading-relaxed text-gray-600">{line}</p>
                </li>
              ))}
            </ol>
            <div className="mt-12 flex flex-col gap-3 sm:flex-row lg:justify-center">
              <a href="#apply" className="btn-accent h-14 px-8 text-base">
                Apply for a franchise
                <ArrowRight className="h-5 w-5" aria-hidden />
              </a>
            </div>
          </div>
        </section>

        {/* ── WhatsApp close ── */}
        <section id="contact" className="relative overflow-hidden bg-brand-950 text-white">
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" aria-hidden />
          <div className="section-container section-py relative grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Questions about the franchise?</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-brand-200">
                Ask our franchise team about rates, territory or setup on WhatsApp at{" "}
                <span className="whitespace-nowrap font-semibold text-white">{FRANCHISE_WHATSAPP_DISPLAY}</span>.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={WA_GENERAL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-7 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1ebe5b] hover:shadow-md active:scale-[.98]"
              >
                <WhatsAppIcon />
                Chat on WhatsApp
              </a>
              <a
                href="#apply"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-xl border border-white/25 px-7 text-base font-semibold text-white transition-all duration-200 hover:bg-white/10 active:scale-[.98]"
              >
                Apply for a franchise
                <ArrowRight className="h-5 w-5" aria-hidden />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-950 pb-28 pt-8 text-sm text-gray-400 lg:pb-8">
        <div className="section-container flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} HMD Labs · NABL-accredited diagnostic laboratory, West Bengal</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-1">
            <Link href="/" className="inline-flex min-h-[44px] items-center hover:text-white">
              hmdlabs.in
            </Link>
            <Link href="/privacy" className="inline-flex min-h-[44px] items-center hover:text-white">
              Privacy policy
            </Link>
            <Link href="/terms" className="inline-flex min-h-[44px] items-center hover:text-white">
              Terms
            </Link>
          </nav>
        </div>
      </footer>

      <StickyBar />
    </>
  );
}
