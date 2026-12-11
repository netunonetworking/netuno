import { ImageResponse } from "next/og";
import { defaultSeo } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const alt = defaultSeo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const symbolPaths = [
  "M70.13 94.69C57.04 91.57 40.22 71.32 44.35 72.69 48.48 74.07 128.08 76.1 128.11 72.69 128.14 69.29 26.02 61.69 26.02 61.69-5.01 54.05.35 48.44.35 48.44S-.62 42.12 15.3 40.54C15.3 40.54 66.07 39.13 63.25 40.54 60.43 41.95 31.68 41.66 37.3 48.44 42.92 55.22 151.2 62.54 156.88 72.69 162.56 82.85 115.42 87.64 115.42 87.64S105.65 95.93 95.68 96.38C85.71 96.84 83.21 97.8 70.13 94.69Z",
  "M103 2.2C116.08 5.32 132.91 25.57 128.78 24.19 124.65 22.82 45.05 20.79 45.02 24.19 44.98 27.6 147.11 35.19 147.11 35.19 178.14 42.83 172.77 48.45 172.77 48.45S173.75 54.76 157.83 56.35C157.83 56.35 107.06 57.76 109.88 56.35 112.7 54.94 141.45 55.23 135.83 48.45 130.21 41.67 21.93 34.35 16.25 24.19 10.57 14.04 57.71 9.25 57.71 9.25S67.48.96 77.45.5C87.42.05 89.91-.91 103 2.2Z",
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#F3F2EF",
          color: "#10101A",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="72" height="72" viewBox="-4 -40 182 182">
            {symbolPaths.map((d) => (
              <path key={d.slice(0, 12)} fill="#1D1DF4" d={d} />
            ))}
          </svg>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ maxWidth: 1000, fontSize: 76, lineHeight: 1.04, fontWeight: 700, letterSpacing: -3 }}>
            {siteConfig.tagline}
          </div>
          <div style={{ maxWidth: 900, fontSize: 28, lineHeight: 1.4, color: "#57534C" }}>
            {defaultSeo.description}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
