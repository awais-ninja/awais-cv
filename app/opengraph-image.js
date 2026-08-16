import { ImageResponse } from "next/og";

export const alt = "Awais Ahmad | Administration, Digital Operations & IT Support";
export const size = { width: 1200, height: 630 };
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
          background: "#080808",
          color: "#ffffff",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 4,
            color: "#C9A45C",
            textTransform: "uppercase",
          }}
        >
          Awais Ahmad • United Kingdom
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, lineHeight: 1.1 }}>Business Operations.</div>
          <div style={{ fontSize: 64, lineHeight: 1.1, color: "#C9A45C" }}>
            Digital Systems.
          </div>
          <div style={{ fontSize: 64, lineHeight: 1.1 }}>Technical Support.</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#B8B8B8" }}>
          Administration • Digital Operations • IT Support • Project Management
        </div>
      </div>
    ),
    size,
  );
}
