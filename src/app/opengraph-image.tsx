import { ImageResponse } from "next/og";

export const alt = "Olten Global | AI, Cloud & Software Engineering, Noida";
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#8fb0f7",
          backgroundImage:
            "radial-gradient(circle at 88% 18%, rgba(255, 255, 255, 0.28), transparent 45%), radial-gradient(circle at 12% 85%, rgba(255, 255, 255, 0.22), transparent 45%)",
          padding: "64px 72px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", fontSize: 38, fontWeight: 800 }}>
              <span>oltenglobal</span>
              <span style={{ color: "#1e3a8a" }}>.</span>
            </div>
            <span style={{ fontSize: 16, color: "#eef2ff" }}>Intelligent global solutions</span>
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            <div
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.22)",
                border: "1px solid rgba(255, 255, 255, 0.55)",
                color: "#ffffff",
                padding: "8px 18px",
                borderRadius: "9999px",
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              AI &amp; Cloud Engineering
            </div>
            <div
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.22)",
                border: "1px solid rgba(16, 185, 129, 0.4)",
                color: "#ffffff",
                padding: "8px 18px",
                borderRadius: "9999px",
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              SaaS &amp; D2C Platforms
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            Engineering AI, cloud and commerce platforms that scale.
          </div>
          <div
            style={{
              marginTop: "22px",
              fontSize: 26,
              lineHeight: 1.4,
              color: "#ffffff",
            }}
          >
            Production RAG Systems • Cloud-Native Architecture • FinTech, Marketplace &amp; D2C Products
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.45)",
            paddingTop: "24px",
            fontSize: 20,
            color: "#eef2ff",
          }}
        >
          <span>oltenglobal.com</span>
          <span>Sector 62, Noida • Global Delivery</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
