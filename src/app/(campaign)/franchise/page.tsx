import type { Metadata } from "next";
import type { ReactNode } from "react";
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
  Stethoscope,
  TestTube2,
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

const HERO_TAGS = [
  { label: "NABL accredited", accent: false },
  { label: "Lab open 24×7", accent: false },
  { label: "Lowest B2B rates", accent: true },
];

const STATS = [
  { value: "800+", label: "tests on our menu" },
  { value: "24×7", label: "lab that never closes" },
  { value: "23", label: "districts of West Bengal" },
  { value: "NABL", label: "accredited laboratory" },
];

const PROFILES = [
  {
    icon: FlaskConical,
    tint: "from-brand-500 to-brand-700",
    title: "Pathology labs",
    line: "Send us the tests you don't run in-house and offer your patients the full menu.",
  },
  {
    icon: TestTube2,
    tint: "from-accent-400 to-accent-600",
    title: "Collection centres",
    line: "Collect locally, we test and report, and you earn on every sample.",
  },
  {
    icon: Stethoscope,
    tint: "from-emerald-500 to-emerald-700",
    title: "Doctors and clinics",
    line: "Offer diagnostic tests at your clinic without running a lab.",
  },
  {
    icon: Building2,
    tint: "from-sky-400 to-brand-600",
    title: "Hospitals and nursing homes",
    line: "Back up your in-house lab with a NABL partner that works round the clock.",
  },
  {
    icon: Rocket,
    tint: "from-amber-400 to-accent-600",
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

const RATE_ROWS = ["CBC", "Lipid profile", "Thyroid profile", "HbA1c"];

const PIPELINE = [
  { icon: TestTube2, label: "Collected" },
  { icon: FlaskConical, label: "At our lab" },
  { icon: Microscope, label: "Tested" },
  { icon: FileCheck2, label: "Report out" },
];

/** A large photograph with one fact chip pinned to its lower edge; zooms slightly on hover. */
function PhotoPanel({
  src,
  alt,
  chip,
  flip = false,
}: {
  src: string;
  alt: string;
  chip: ReactNode;
  flip?: boolean;
}) {
  return (
    <div
      className={`group relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card-hover ring-1 ring-black/5 ${
        flip ? "lg:order-2" : ""
      }`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        quality={72}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-auto">{chip}</div>
    </div>
  );
}

function PhotoChip({ icon, title, line }: { icon: ReactNode; title: string; line: string }) {
  return (
    <div className="inline-flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lg ring-1 ring-black/5 backdrop-blur">
      {icon}
      <div>
        <div className="font-display text-sm font-bold text-brand-950 sm:text-base">{title}</div>
        <div className="text-xs text-gray-600 sm:text-sm">{line}</div>
      </div>
    </div>
  );
}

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
        {/* ── Hero: the WhatsApp creative's picture and questions, the headline, and the form ── */}
        <section id="top" className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
          <div
            className="pointer-events-none absolute -right-24 -top-32 h-[460px] w-[460px] rounded-full bg-accent-200/50 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -left-40 top-48 h-[420px] w-[420px] rounded-full bg-brand-200/60 blur-3xl"
            aria-hidden
          />

          <div className="section-container relative z-10 grid gap-8 pb-12 pt-4 sm:pb-14 sm:pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-start lg:gap-12 lg:py-10">
            <div className="flex flex-col gap-6 lg:gap-8">
              <div className="order-2 lg:order-1">
                <div className="flex flex-wrap gap-2 motion-safe:animate-fade-in">
                  <span className="badge-nabl">
                    <Award className="h-3 w-3" aria-hidden />
                    NABL Accredited
                  </span>
                  <span className="badge-24x7">
                    <Clock className="h-3 w-3" aria-hidden />
                    24×7 Lab
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-100 px-3 py-1 text-xs font-semibold text-accent-800 ring-1 ring-accent-200">
                    <Handshake className="h-3 w-3" aria-hidden />
                    Franchise enquiries open
                  </span>
                </div>

                <h1 className="mt-4 text-balance text-[2rem] font-bold leading-[1.12] tracking-tight text-brand-950 motion-safe:animate-fade-in motion-safe:[animation-delay:80ms] sm:text-5xl lg:text-[3.1rem]">
                  Own a diagnostic franchise backed by a{" "}
                  <span className="text-accent-600">NABL‑accredited lab</span>
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600 motion-safe:animate-fade-in motion-safe:[animation-delay:160ms] sm:text-lg">
                  For pathology labs, collection centres, clinics and first-time owners across West Bengal. You
                  collect the samples. We test them fast and bill you at guaranteed lowest B2B rates.
                </p>

                <div
                  id="hero-cta"
                  className="mt-6 flex flex-col gap-3 motion-safe:animate-fade-in motion-safe:[animation-delay:240ms] sm:flex-row lg:hidden"
                >
                  <a href="#apply" className="btn-accent h-14 text-base sm:flex-1">
                    Apply for a franchise
                    <ArrowRight className="h-5 w-5" aria-hidden />
                  </a>
                  <a
                    href={WA_GENERAL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1ebe5b] hover:shadow-md active:scale-[.98] sm:flex-1"
                  >
                    <WhatsAppIcon />
                    Ask on WhatsApp
                  </a>
                </div>
              </div>

              <div className="group order-1 overflow-hidden rounded-3xl shadow-2xl shadow-brand-950/20 ring-1 ring-black/5 motion-safe:animate-fade-in lg:order-2">
                <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:aspect-[2/1]">
                  <Image
                    src="/images/franchise/owner.jpg"
                    alt="A diagnostic centre owner in a lab coat smiling behind his counter, with sample tubes and a tablet"
                    fill
                    priority
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    quality={75}
                    className="object-cover object-[50%_30%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                  <p
                    className={`${styles.bubble} ${styles.b1} left-[4%] top-[7%] max-w-[46%] px-3 py-2 font-display text-[13px] font-bold sm:px-4 sm:py-2.5 sm:text-base lg:text-lg`}
                  >
                    When will my report come?
                  </p>
                  <p
                    className={`${styles.bubble} ${styles.bubbleRight} ${styles.b2} right-[4%] top-[42%] max-w-[44%] px-3 py-2 text-right font-display text-[13px] font-bold sm:px-4 sm:py-2.5 sm:text-base lg:text-lg`}
                  >
                    Why does this test
                    <br />
                    cost so much?
                  </p>
                </div>
                <div className="border-t-4 border-accent-500 bg-brand-950 px-4 py-4 sm:px-6 sm:py-5">
                  <p className="font-display text-xl font-bold text-white sm:text-2xl">
                    HMD Labs <span className="text-accent-400">answers both.</span>
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {HERO_TAGS.map(({ label, accent }) => (
                      <li
                        key={label}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold sm:text-sm ${
                          accent ? "bg-accent-500 text-white" : "bg-white text-brand-950"
                        }`}
                      >
                        {label}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div id="apply" className="scroll-mt-20 motion-safe:animate-fade-in motion-safe:[animation-delay:200ms]">
              <SignupForm />
              <p className="mt-4 text-center text-sm text-gray-600">
                Questions first?{" "}
                <a
                  href={WA_GENERAL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand-800 underline decoration-brand-300 underline-offset-4 transition-colors hover:decoration-brand-700"
                >
                  WhatsApp {FRANCHISE_WHATSAPP_DISPLAY}
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* ── At a glance ── */}
        <section
          aria-label="HMD Labs at a glance"
          className="relative overflow-hidden bg-gradient-to-r from-brand-900 via-brand-700 to-brand-600 text-white"
        >
          <div
            className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-accent-400/30 blur-3xl"
            aria-hidden
          />
          <ul className="section-container relative grid grid-cols-2 gap-x-4 gap-y-7 py-9 sm:grid-cols-4 sm:py-11">
            {STATS.map(({ value, label }) => (
              <li key={label} className="text-center">
                <div className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{value}</div>
                <span className="mx-auto mt-2 block h-1 w-8 rounded-full bg-accent-400" aria-hidden />
                <div className="mt-2 text-sm text-brand-100">{label}</div>
              </li>
            ))}
          </ul>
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

            <div className="mt-12 space-y-16 lg:mt-16 lg:space-y-24">
              {/* 01 NABL */}
              <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <PhotoPanel
                  src="/images/franchise/doctor-report.jpg"
                  alt="A doctor in her clinic showing a lab report on a tablet to an elderly patient and his daughter"
                  chip={
                    <PhotoChip
                      icon={
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                          <Award className="h-6 w-6" aria-hidden />
                        </span>
                      }
                      title="NABL accredited lab"
                      line="Reports doctors already trust"
                    />
                  }
                />
                <div>
                  <span className="font-display text-sm font-bold tracking-[0.2em] text-accent-600">01</span>
                  <h3 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">NABL accredited</h3>
                  <p className="mt-3 text-lg leading-relaxed text-gray-600">
                    Every report comes out of our NABL-accredited lab, so the doctors in your area can trust the name
                    on it from your first day.
                  </p>
                  <div className="mt-6 inline-flex items-center gap-5 rounded-2xl bg-amber-50 px-6 py-4 ring-1 ring-amber-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/hmd-logo.png" alt="HMD Labs" width={103} height={48} className="h-12 w-auto" />
                    <span className="h-12 w-px bg-amber-200" aria-hidden />
                    <Image
                      src="/nabl-logo.png"
                      alt="NABL accredited"
                      width={60}
                      height={62}
                      className="h-[60px] w-auto mix-blend-multiply"
                    />
                  </div>
                </div>
              </article>

              {/* 02 Fastest reporting */}
              <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <PhotoPanel
                  flip
                  src="/images/franchise/lab-night.jpg"
                  alt="A lab technician loading blood samples into an analyser at night, with the city lights outside"
                  chip={
                    <PhotoChip
                      icon={
                        <span className="relative flex h-3 w-3 shrink-0" aria-hidden>
                          <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 motion-safe:animate-ping" />
                          <span className="relative inline-flex h-3 w-3 rounded-full bg-green-600" />
                        </span>
                      }
                      title="Lab open 24×7"
                      line="Samples tested as they arrive"
                    />
                  }
                />
                <div>
                  <span className="font-display text-sm font-bold tracking-[0.2em] text-accent-600">02</span>
                  <h3 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">Fastest reporting</h3>
                  <p className="mt-3 text-lg leading-relaxed text-gray-600">
                    Our lab runs 24×7, so your samples are tested as they arrive, not held for the next shift.
                    Quicker reports keep your patients coming back to you.
                  </p>
                  <div className="mt-6 rounded-2xl bg-brand-50 px-3 py-5 ring-1 ring-brand-100">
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
                </div>
              </article>

              {/* 03 Lowest B2B pricing */}
              <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <PhotoPanel
                  src="/images/franchise/collection.jpg"
                  alt="A phlebotomist collecting a blood sample from a smiling patient at a collection centre"
                  chip={
                    <PhotoChip
                      icon={
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-100 text-accent-600">
                          <BadgeIndianRupee className="h-6 w-6" aria-hidden />
                        </span>
                      }
                      title="Lowest B2B rates"
                      line="Guaranteed, on every test"
                    />
                  }
                />
                <div>
                  <span className="font-display text-sm font-bold tracking-[0.2em] text-accent-600">03</span>
                  <h3 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">Guaranteed lowest B2B pricing</h3>
                  <p className="mt-3 text-lg leading-relaxed text-gray-600">
                    We guarantee the lowest possible B2B rates across our 800+ tests, so you keep more of every bill.
                    Ask for the rate card and compare.
                  </p>
                  <div className="mt-6 max-w-sm rounded-2xl bg-gradient-to-br from-accent-50 to-green-50 p-4 ring-1 ring-accent-100">
                    <div className="rounded-xl bg-white p-3 shadow-card ring-1 ring-black/5">
                      <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                        <span className="text-xs font-semibold text-gray-900">B2B rate card</span>
                        <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-800">
                          Lowest guaranteed
                        </span>
                      </div>
                      <ul className="mt-1.5 space-y-1" aria-hidden>
                        {RATE_ROWS.map((t) => (
                          <li key={t} className="flex items-center justify-between text-[11px] text-gray-600">
                            {t}
                            <span className="h-2 w-10 rounded-full bg-gray-200 blur-[1.5px]" />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <a
                    href={WA_RATE_CARD}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-4 inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-brand-700 hover:text-brand-800"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                    <span className="bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 [background-image:linear-gradient(currentColor,currentColor)] group-hover:bg-[length:100%_1px]">
                      Get the rate card on WhatsApp
                    </span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ── Who can partner ── */}
        <section id="who" className="section-py bg-gradient-to-b from-brand-50 to-white">
          <div className="section-container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card-hover ring-1 ring-black/5">
              <Image
                src="/images/franchise/partner-opening.jpg"
                alt="A centre owner shaking hands with a franchise manager outside a newly opened collection centre"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                quality={72}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div>
              <h2 className="section-title">Who can partner with us</h2>
              <p className="section-subtitle">
                Whether you already run a lab or are opening your first centre, the offer is the same: our NABL lab,
                our reporting speed and our lowest B2B rates.
              </p>
              <ul className="mt-8 space-y-5">
                {PROFILES.map(({ icon: Icon, tint, title, line }) => (
                  <li key={title} className="flex gap-4">
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${tint} text-white shadow-md`}
                    >
                      <Icon className="h-6 w-6" aria-hidden />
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
              <span
                className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-1 rounded-full bg-gradient-to-r from-accent-300 via-brand-300 to-brand-500 lg:block"
                aria-hidden
              />
              {STEPS.map(({ title, line }, i) => (
                <li
                  key={title}
                  className="relative flex flex-col rounded-2xl bg-white p-5 ring-1 ring-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover lg:items-center lg:bg-transparent lg:p-0 lg:text-center lg:ring-0 lg:hover:translate-y-0 lg:hover:shadow-none"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent-400 to-accent-600 font-display text-xl font-bold text-white shadow-lg shadow-accent-500/30 ring-8 ring-white">
                    {i + 1}
                  </span>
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
        <section
          id="contact"
          className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 text-white"
        >
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#25D366]/20 blur-3xl" aria-hidden />
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent-500/25 blur-3xl" aria-hidden />
          <div className="section-container section-py relative grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Questions about the franchise?</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-brand-100">
                Ask our franchise team about rates, territory or setup on WhatsApp at{" "}
                <span className="whitespace-nowrap font-semibold text-white">{FRANCHISE_WHATSAPP_DISPLAY}</span>.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={WA_GENERAL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-7 text-base font-semibold text-white shadow-lg shadow-[#25D366]/20 transition-all duration-200 hover:bg-[#1ebe5b] hover:shadow-xl active:scale-[.98]"
              >
                <WhatsAppIcon />
                Chat on WhatsApp
              </a>
              <a
                href="#apply"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-accent-500 px-7 text-base font-semibold text-white shadow-lg shadow-accent-500/20 transition-all duration-200 hover:bg-accent-600 hover:shadow-xl active:scale-[.98]"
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
