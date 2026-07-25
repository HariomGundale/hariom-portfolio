import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/siteConfig";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#050816",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 28, color: "#38bdf8", fontFamily: "monospace" }}>
          hariom.dev
        </div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 600, marginTop: 24 }}>
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#94a3b8", marginTop: 16 }}>
          {siteConfig.role} · MERN Stack
        </div>
      </div>
    ),
    { ...size }
  );
}