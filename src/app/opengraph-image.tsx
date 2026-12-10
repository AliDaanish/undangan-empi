import { ImageResponse } from "next/og";
import { coupleTitle, wedding } from "@/config/wedding";

export const alt = `Undangan Pernikahan ${coupleTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#800000", padding: 28 }}>
        <div
          style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            border: "3px solid #c9a24b", color: "#fbf7f2",
          }}
        >
          <div style={{ fontSize: 28, letterSpacing: 8, color: "#c9a24b" }}>THE WEDDING OF</div>
          <div style={{ fontSize: 120, marginTop: 24, fontWeight: 700 }}>{coupleTitle}</div>
          <div style={{ fontSize: 34, marginTop: 24 }}>{wedding.dateLabel}</div>
        </div>
      </div>
    ),
    size
  );
}