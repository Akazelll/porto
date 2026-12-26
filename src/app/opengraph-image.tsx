import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { LOGO_BODY_PATH, LOGO_TIP_PATH } from "@/components/shared/BrandLogo";

export const alt = "Adam Raga · Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photoBuffer = await readFile(
    path.join(process.cwd(), "public", "images", "profilepicture.jpg"),
  );
  const photoSrc = `data:image/jpeg;base64,${photoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#0a0e12",
          color: "#f5f7fa",
          padding: "56px 64px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            maxWidth: "700px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 22,
              letterSpacing: "0.08em",
              color: "#00e5ff",
            }}
          >
            <svg viewBox="0 0 64 64" width={28} height={28}>
              <path d={LOGO_TIP_PATH} fill="#00e5ff" />
              <path d={LOGO_BODY_PATH} fill="#f4f8fa" />
            </svg>
            <span>adamxraga.cv</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                fontSize: 72,
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: "#f5f7fa",
              }}
            >
              Adam Raga
            </div>
            <div
              style={{
                fontSize: 34,
                fontWeight: 600,
                color: "#00e5ff",
              }}
            >
              Full Stack Developer
            </div>
            <div
              style={{
                fontSize: 24,
                lineHeight: 1.45,
                color: "#8a94a6",
              }}
            >
              Building fast, maintainable web apps with Next.js, TypeScript, and Laravel.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: 20,
              color: "#8a94a6",
            }}
          >
            <span>Semarang, Indonesia</span>
            <span style={{ color: "#00e5ff" }}>·</span>
            <span>UDINUS · Bengkel Koding</span>
            <span style={{ color: "#00e5ff" }}>·</span>
            <span>@Akazelll</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            padding: "8px",
            borderRadius: "28px",
            backgroundColor: "#141920",
            border: "2px solid rgba(0, 229, 255, 0.35)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photoSrc}
            alt="Adam Raga"
            width={320}
            height={426}
            style={{
              borderRadius: "20px",
              objectFit: "cover",
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
