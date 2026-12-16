import { ImageResponse } from "next/og";

export const alt = "AP Code Solutions: desarrollo de software a la medida";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#060b14", color: "#e8eef2", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80 }}>
        <div style={{ fontSize: 64, color: "#53dafa", fontWeight: 700 }}>AP</div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 24 }}>AP Code Solutions</div>
        <div style={{ fontSize: 36, color: "#9fb0bb", marginTop: 16 }}>Desarrollo de software a la medida</div>
      </div>
    ),
    size,
  );
}
