import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
export const size = { width: 1200, height: 630 };
export const alt = "Lakshay Sharma — Senior Frontend Engineer";
export default async function Image() {
  const portrait = await readFile("public/portrait.png");
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#191414",
        color: "#fff1df",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginLeft: 64,
          fontSize: 108,
          letterSpacing: -6,
        }}
      >
        Lakshay<span style={{ color: "#ff995f" }}>Sharma</span>
        <span style={{ fontSize: 30, letterSpacing: 0, marginTop: 30 }}>
          Senior Frontend Engineer
        </span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        width="630"
        height="630"
        src={"data:image/png;base64," + portrait.toString("base64")}
        alt=""
      />
    </div>,
    size,
  );
}
