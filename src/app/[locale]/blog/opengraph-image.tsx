import { ImageResponse } from "next/og";
import { BLOG_UI } from "./blog-content";
import { routing, type AppLocale } from "@/i18n/routing";

export const alt = "Uplink Studio — websites that grow business";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function BlogOpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = routing.locales.includes(rawLocale as AppLocale) ? rawLocale as AppLocale : routing.defaultLocale;
  const ui = BLOG_UI[locale];

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: "#07070d", color: "white", padding: "74px 76px" }}>
      <div style={{ position: "absolute", width: 620, height: 620, borderRadius: 999, right: -190, top: -260, background: "#6d28d9", opacity: 0.75 }} />
      <div style={{ position: "absolute", width: 430, height: 430, borderRadius: 999, left: -170, bottom: -270, background: "#ccff00", opacity: 0.22 }} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 23, letterSpacing: 5, color: "rgba(255,255,255,.52)", textTransform: "uppercase", fontWeight: 700 }}>
          <span style={{ display: "flex", width: 52, height: 3, background: "#ccff00" }} />
          Uplink Journal
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 82, lineHeight: 0.84, letterSpacing: -5, fontWeight: 900, textTransform: "uppercase" }}>
          <span>{ui.heroTop}</span>
          <span style={{ color: "#ccff00" }}>{ui.heroAccent}</span>
          <span>{ui.heroBottom}</span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {ui.heroTags.map((tag, index) => (
            <span key={tag} style={{ display: "flex", borderRadius: 999, padding: "10px 20px", background: index === 0 ? "#ccff00" : "rgba(255,255,255,.1)", color: index === 0 ? "#07070d" : "white", fontSize: 20, fontWeight: 700 }}>{tag}</span>
          ))}
        </div>
      </div>
    </div>,
    size,
  );
}
