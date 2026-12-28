import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { themes } from "@/config/themes";

export const alt = `${site.firmName}, ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default share card (WhatsApp, LinkedIn, etc.), generated from brand config. */
export default function OpengraphImage() {
  const { ink, champagne, ivory } = themes[site.theme].colors;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: ink, color: ivory, padding: 80, position: "relative", fontFamily: "serif" }}>
        <svg width="520" height="630" viewBox="0 0 520 630" style={{ position: "absolute", right: 0, bottom: 0 }}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${40 + i * 160} 630 V 300 A 60 60 0 0 1 ${160 + i * 160} 300 V 630`} stroke={champagne} strokeWidth="2" fill="none" />
          ))}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 700 }}>
          <div style={{ fontSize: 30, color: champagne, display: "flex" }}>{site.firmName}</div>
          <div style={{ fontSize: 76, lineHeight: 1.05, display: "flex" }}>Clarity in finance. Confidence in every decision.</div>
          <div style={{ fontSize: 26, opacity: 0.75, display: "flex" }}>{site.tagline}</div>
        </div>
      </div>
    ),
    size,
  );
}
