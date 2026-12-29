import { ImageResponse } from "next/og";
import { SITE_HOSTNAME, SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME} — Built to Weather Time`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F5F2EC",
          color: "#151E26",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 72px",
          fontFamily: "Georgia, serif",
          border: "14px solid #151E26",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "Helvetica, Arial, sans-serif" }}>
          <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: 2 }}>
            SLATE &amp; SHORE ROOFING
          </span>
          <span style={{ fontSize: 14, color: "#9A7448", letterSpacing: 3 }}>
            ARCHITECTURAL CONCEPT
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 72, lineHeight: 1.02 }}>
            Built to weather time and coastal light.
          </div>
          <div style={{ fontSize: 24, color: "#535D66", fontFamily: "Helvetica, Arial, sans-serif" }}>
            Residential &amp; commercial replacement, repair, and inspection planning.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "#76808A", fontFamily: "Helvetica, Arial, sans-serif", borderTop: "1px solid #DDD7CC", paddingTop: 22 }}>
          <span>{SITE_HOSTNAME.toUpperCase()}</span>
          <span>CONCEPT BY HK LABS</span>
        </div>
      </div>
    ),
    size
  );
}
