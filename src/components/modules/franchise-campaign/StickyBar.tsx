"use client";

import { useEffect, useState } from "react";
import { WA_GENERAL } from "@/lib/franchise-campaign";
import WhatsAppIcon from "./WhatsAppIcon";

/** Phone-only bottom bar: Apply + WhatsApp. Hidden while the hero's own buttons, the form or the closing WhatsApp section are on screen. */
export default function StickyBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const watched = ["apply", "hero-cta", "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!watched.length) return;
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting));
      setShow(watched.every((el) => !visible.get(el)));
    });
    watched.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 px-4 pt-3 backdrop-blur transition-transform duration-300 lg:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      aria-hidden={!show}
    >
      <div className="flex gap-3">
        <a href="#apply" className="btn-accent h-12 flex-1 text-base" tabIndex={show ? 0 : -1}>
          Apply for a franchise
        </a>
        <a
          href={WA_GENERAL}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={show ? 0 : -1}
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-sm transition-all duration-200 hover:bg-[#1ebe5b] active:scale-[.96]"
          aria-label="Ask on WhatsApp"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      </div>
    </div>
  );
}
