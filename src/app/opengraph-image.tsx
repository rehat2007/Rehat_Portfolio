import { ImageResponse } from "next/og";
import { site, siteUrl } from "@/content/site";

export const alt = `${site.profile.name} — ${site.profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#10110f",
          color: "#efede4",
          padding: "68px 76px",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 68,
            left: 76,
            right: 76,
            bottom: 68,
            border: "1px solid rgba(239,237,228,0.12)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: "serif" }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 8,
              background: "#e2703d",
              color: "#170b06",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 38,
              fontStyle: "italic",
            }}
          >
            {site.profile.initials}
          </div>
          <div style={{ fontSize: 30 }}>{site.profile.name.toLowerCase() + "."}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, padding: "0 4px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: "#8f8e83",
              fontSize: 18,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: 99, background: "#e2703d" }} />
            {site.profile.availability} / {site.profile.country}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 86,
              lineHeight: 1,
              letterSpacing: "-0.04em",
            }}
          >
            <div>Interfaces</div>
            <div style={{ display: "flex", gap: 16 }}>
              <span>that feel</span>
              <span style={{ color: "#f09165", fontStyle: "italic", fontFamily: "serif" }}>alive</span>
              <span>.</span>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(239,237,228,0.16)",
            paddingTop: 22,
            color: "#8f8e83",
            fontSize: 18,
          }}
        >
          <span>{site.profile.role}</span>
          <span>{siteUrl.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    size
  );
}
