import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The picture shown when the site is shared on LinkedIn, WhatsApp, Slack and so on. */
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
          padding: 72,
          color: "#ffffff",
          backgroundImage: "linear-gradient(150deg, #15808f 0%, #062a33 100%)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, opacity: 0.85 }}>
          <span>{profile.role}</span>
          <span>{profile.availability}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 190, fontWeight: 800, letterSpacing: -8, lineHeight: 0.9 }}>{profile.firstName}</div>
          <div style={{ marginTop: 28, fontSize: 40, maxWidth: 900, lineHeight: 1.2 }}>{profile.tagline}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, opacity: 0.85 }}>{profile.name} · {profile.location} · UTC+5:30</div>
      </div>
    ),
    size,
  );
}
