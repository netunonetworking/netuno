import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
          padding: "72px",
          background: "#1d1df4",
          color: "#ffffff",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 80,
              height: 44,
              borderRadius: 999,
              background: "#ffffff",
            }}
          />
          <div style={{ fontSize: 40, fontWeight: 700 }}>NETUNO</div>
        </div>
        <div
          style={{
            maxWidth: 980,
            fontSize: 82,
            lineHeight: 1.05,
            fontWeight: 700,
          }}
        >
          Sites e sistemas web sob medida para o seu negócio
        </div>
        <div style={{ maxWidth: 760, fontSize: 28, lineHeight: 1.35 }}>
          Design, desenvolvimento e implementação para criar soluções digitais
          modernas, rápidas e preparadas para crescer.
        </div>
      </div>
    ),
    size,
  );
}
