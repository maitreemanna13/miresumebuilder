import { ImageResponse } from "next/og";
import { BRAND_LINE, SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME} — professional resume builder with an ATS checker and AI writing help`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// No custom font file here — next/og's file-loading pattern
// (readFile(join(process.cwd(), ...))) is the same runtime-path
// construction that broke PDF export's font loading in production
// (see next.config.ts's outputFileTracingIncludes comment). The system
// serif and sans are enough for a simple branded card.
const PLUM = "#702d55";
const ROSE = "#b76e79";
const INK = "#2a1a24";
const MUTED = "#6e5864";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #fdf7f8 0%, #f7e6ea 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", fontSize: 44, fontWeight: 700, color: INK, letterSpacing: -1 }}>
          miresume<span style={{ color: ROSE }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "serif", fontSize: 76, lineHeight: 1.08, color: INK }}>
            <span>Your experience deserves</span>
            <span style={{ fontStyle: "italic", color: PLUM }}>a beautiful resume.</span>
          </div>
          <div style={{ fontSize: 30, color: MUTED }}>Templates · ATS checker · Job keyword match · AI writing help</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26, color: MUTED }}>
          <span>{BRAND_LINE}</span>
          <span style={{ color: PLUM, fontWeight: 600 }}>miresumebuilder.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
