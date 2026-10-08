import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "DiacreB — Ship AI in 7 Days";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#020617",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
              background: "linear-gradient(135deg,#8b5cf6,#4f46e5)",
            }}
          >
            D
          </div>
          <div style={{ fontSize: 34, fontWeight: 700 }}>DiacreB</div>
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 64,
            fontWeight: 800,
            textAlign: "center",
            letterSpacing: -1,
          }}
        >
          Ship AI in 7 Days
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 28,
            color: "#cbd5e1",
            textAlign: "center",
            maxWidth: 760,
          }}
        >
          A done-with-you sprint that builds one high-impact AI workflow,
          chatbot, or automation for your business.
        </div>
      </div>
    ),
    size,
  );
}