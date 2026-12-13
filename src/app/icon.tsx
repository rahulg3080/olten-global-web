import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ffffff",
          borderRadius: "7px",
          border: "1px solid #8fb0f7",
          fontFamily: "sans-serif",
          fontSize: 19,
          fontWeight: 900,
          letterSpacing: "-0.05em",
        }}
      >
        <span style={{ color: "#4f72e5" }}>O</span>
        <span style={{ color: "#0f172a" }}>G</span>
      </div>
    ),
    {
      ...size,
    }
  );
}
