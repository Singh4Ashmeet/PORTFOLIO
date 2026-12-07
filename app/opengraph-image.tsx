import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Ashmeet Singh — Backend & AI Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 64,
        background: "#0b0d0e",
        color: "#f4f1ea",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          fontSize: 22,
          letterSpacing: 6,
          color: "rgba(255,255,255,0.45)",
        }}
      >
        ASHMEET SINGH
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            maxWidth: 980,
            fontSize: 82,
            lineHeight: 0.95,
            fontWeight: 700,
            letterSpacing: -4,
          }}
        >
          Backend & AI Engineer
        </div>
        <div style={{ marginTop: 28, color: "#22d3ee", fontSize: 28 }}>
          CREDGEN · GuardRails 2.0 · STOCK_BROKER
        </div>
      </div>
    </div>,
    size,
  );
}
