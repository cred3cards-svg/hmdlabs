import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import path from "path";

// The preview card WhatsApp shows when the campaign link is shared.
export const runtime = "nodejs";
export const alt = "HMD Labs franchise: NABL accredited, fastest reporting, guaranteed lowest B2B pricing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function asDataUrl(file: string) {
  const buf = await readFile(path.join(process.cwd(), "public", "images", "og", file));
  return `data:image/png;base64,${buf.toString("base64")}`;
}

export default async function OpengraphImage() {
  const [hmd, nabl] = await Promise.all([asDataUrl("hmd-logo.png"), asDataUrl("nabl-logo.png")]);
  const usps = ["NABL accredited", "Fastest reporting", "Lowest B2B pricing, guaranteed"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #111827 0%, #122754 55%, #173e89 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              background: "white",
              borderRadius: 20,
              padding: "14px 22px",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hmd} width={150} height={70} alt="" />
            <div style={{ width: 2, height: 56, background: "#e5e7eb" }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={nabl} width={62} height={64} alt="" />
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              fontWeight: 700,
              color: "#fcd34d",
              border: "2px solid rgba(245,158,11,.5)",
              borderRadius: 999,
              padding: "10px 24px",
            }}
          >
            Franchise enquiries open
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000 }}>
            Own a diagnostic franchise backed by a&nbsp;
            <span style={{ color: "#fbbf24" }}>NABL-accredited lab</span>
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 34 }}>
            {usps.map((u) => (
              <div
                key={u}
                style={{
                  display: "flex",
                  fontSize: 28,
                  fontWeight: 600,
                  background: "rgba(255,255,255,.12)",
                  borderRadius: 16,
                  padding: "12px 22px",
                }}
              >
                {u}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 26, color: "#bbdffe" }}>
          hmdlabs.in/franchise · Apply in one minute
        </div>
      </div>
    ),
    size,
  );
}
