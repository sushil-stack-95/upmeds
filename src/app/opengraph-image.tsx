import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0f172a",
          color: "#ffffff",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              backgroundColor: "#0f766e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "30px",
              fontWeight: 800,
            }}
          >
            +
          </div>
          <div style={{ display: "flex", fontSize: "34px", fontWeight: 800 }}>
            <span>upmeds</span>
            <span style={{ color: "#14b8a6" }}>.in</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "20px",
              fontWeight: 700,
              color: "#5eead4",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            UP FSDA Circular FSDA/OC/2026-27/3208 Compliant
          </div>
          <div style={{ fontSize: "52px", fontWeight: 800, lineHeight: 1.15 }}>
            Medical Store &amp; Hospital Pharmacy Websites Live in 24 Hours
          </div>
          <div style={{ fontSize: "24px", color: "#cbd5e1" }}>
            storename.upmeds.in &bull; Drug License &bull; Pharmacist Profile &bull; PTR/PTC &bull; Counter QR
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#94a3b8",
            borderTop: "1px solid #334155",
            paddingTop: "20px",
          }}
        >
          <span>Retail • Wholesale • Hospital Pharmacies</span>
          <span>Uttar Pradesh • Google SEO Ready</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
