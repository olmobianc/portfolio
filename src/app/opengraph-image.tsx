import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = site.name;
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
          justifyContent: "flex-end",
          padding: 80,
          background: "#f8f6f1",
          color: "#1d1c1a",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 600, letterSpacing: -1 }}>{site.name}</div>
        <div style={{ fontSize: 34, color: "#5e5b54", marginTop: 20 }}>
          {`Software engineer and founder · ${site.location}`}
        </div>
      </div>
    ),
    size,
  );
}
