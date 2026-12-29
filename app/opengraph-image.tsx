import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Reinhart Barus — Automation Engineering student and tech enthusiast";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [regular, bold] = await Promise.all(
    ["Geist-400.ttf", "Geist-700.ttf"].map((f) => readFile(join(process.cwd(), "assets", f))),
  );

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#09090b", color: "#fafafa", fontFamily: "Geist" }}>
        <div style={{ display: "flex", width: 96, height: 96, alignItems: "center", justifyContent: "center", border: "2px solid #fafafa", borderRadius: 20, fontSize: 44, fontWeight: 700 }}>RB</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 80, fontWeight: 700, letterSpacing: -2 }}>Reinhart Barus</div>
          <div style={{ fontSize: 36, color: "#a1a1aa" }}>Automation Engineering student · Tech enthusiast</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: regular, weight: 400 },
        { name: "Geist", data: bold, weight: 700 },
      ],
    },
  );
}
