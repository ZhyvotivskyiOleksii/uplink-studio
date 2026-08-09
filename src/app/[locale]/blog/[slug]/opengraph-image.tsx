import { ImageResponse } from "next/og";
import { BLOG_SLUGS, getBlogArticle } from "../blog-content";
import { routing, type AppLocale } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return BLOG_SLUGS.map((slug) => ({ slug }));
}

export default async function ArticleOpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = routing.locales.includes(rawLocale as AppLocale) ? rawLocale as AppLocale : routing.defaultLocale;
  const article = getBlogArticle(locale, slug) ?? getBlogArticle(routing.defaultLocale, BLOG_SLUGS[0])!;

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: "#07070d", color: "white", padding: "68px 74px" }}>
      <div style={{ position: "absolute", width: 600, height: 600, borderRadius: 999, right: -180, top: -270, background: article.accent, opacity: 0.54 }} />
      <div style={{ position: "absolute", width: 310, height: 310, borderRadius: 80, right: 95, bottom: -95, border: "2px solid rgba(255,255,255,.14)", transform: "rotate(13deg)" }} />
      <div style={{ display: "flex", flexDirection: "column", width: "100%", justifyContent: "space-between", zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 15, fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "rgba(255,255,255,.5)", fontWeight: 700 }}>
            <span style={{ display: "flex", width: 48, height: 3, background: article.accent }} />
            Uplink Journal
          </div>
          <span style={{ display: "flex", borderRadius: 999, padding: "10px 20px", background: article.accent, color: "#07070d", fontSize: 18, fontWeight: 800, textTransform: "uppercase" }}>{article.category}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 990 }}>
          <div style={{ fontSize: article.title.length > 70 ? 62 : 72, lineHeight: 0.92, letterSpacing: -3.5, textTransform: "uppercase", fontWeight: 900 }}>{article.title}</div>
          <div style={{ display: "flex", gap: 12, marginTop: 30 }}>
            {article.tags.map((tag, index) => (
              <span key={tag} style={{ display: "flex", borderRadius: 999, padding: "9px 18px", background: index === 0 ? article.accent : "rgba(255,255,255,.1)", color: index === 0 ? "#07070d" : "white", fontSize: 18, fontWeight: 700 }}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
