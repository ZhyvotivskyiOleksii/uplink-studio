import type { MetadataRoute } from "next";
import { BLOG_SLUGS } from "./[locale]/blog/blog-content";
import { routing } from "@/i18n/routing";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://uplink-studio.com";

const staticPaths = [
  "",
  "/about",
  "/blog",
  "/agencies",
  "/services/landing",
  "/services/website",
  "/services/store",
  "/services/webapp",
  "/services/support",
  "/services/integrations",
  "/industries/ecommerce",
  "/industries/food-horeca",
  "/industries/beauty-wellness",
  "/industries/construction-real-estate",
  "/industries/education",
  "/industries/healthcare",
  "/industries/it-saas",
  "/industries/finance-consulting",
];

function alternates(path: string) {
  return Object.fromEntries(
    routing.locales.map((locale) => [locale, `${baseUrl}/${locale}${path}`]),
  );
}

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date("2026-07-23T00:00:00.000Z");

  const mainPages = staticPaths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified: updated,
      changeFrequency: path === "/blog" ? "weekly" as const : "monthly" as const,
      priority: path === "" ? 1 : path === "/blog" ? 0.9 : 0.8,
      alternates: { languages: alternates(path) },
      ...(path === "" ? { images: [`${baseUrl}/og-uplink-studio.png`] } : {}),
    })),
  );

  const articles = BLOG_SLUGS.flatMap((slug) => {
    const path = `/blog/${slug}`;
    return routing.locales.map((locale) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: 0.85,
      alternates: { languages: alternates(path) },
    }));
  });

  return [...mainPages, ...articles];
}
