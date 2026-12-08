import { ImageResponse } from "next/og";
import { SITE_URL } from "@/data/site";

export const alt = "Bhuwan Chhimal — Technical SEO Specialist";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ffffff",
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(99,102,241,0.10) 0%, rgba(255,255,255,0) 55%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "10px 26px",
            borderRadius: 999,
            border: "1px solid #e2e8f0",
            fontSize: 24,
            color: "#475569",
            marginBottom: 44,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: "#10b981",
            }}
          />
          Technical SEO Specialist
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 84,
            fontWeight: 700,
            color: "#0f172a",
            letterSpacing: -2,
          }}
        >
          Bhuwan Chhimal
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 32,
            color: "#64748b",
          }}
        >
          Crawl · Indexation · Structured Data · Core Web Vitals
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 56,
            padding: "14px 36px",
            borderRadius: 16,
            backgroundColor: "#4f46e5",
            color: "#ffffff",
            fontSize: 28,
            fontWeight: 600,
          }}
        >
          {SITE_URL.replace(/^https?:\/\//, "")}
        </div>
      </div>
    ),
    { ...size }
  );
}
