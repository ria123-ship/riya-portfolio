import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Riya Singla, Data Analytics & AI Automation Professional";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#080D19", color: "#F8FAFC" }}>
        <div style={{ fontSize: 28, color: "#38BDF8", marginBottom: 16 }}>Portfolio</div>
        <div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -3 }}>Riya Singla</div>
        <div style={{ fontSize: 40, color: "#94A3B8", marginTop: 12 }}>Data Analytics & AI Automation Professional</div>
        <div style={{ fontSize: 28, color: "#6366F1", marginTop: 40 }}>SQL · Python · Power BI · AI Automation · Delhi NCR</div>
      </div>
    ),
    size
  );
}
