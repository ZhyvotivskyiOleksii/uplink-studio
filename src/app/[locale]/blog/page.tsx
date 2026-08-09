import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Clock3 } from "lucide-react";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { BLOG_ARTICLES, BLOG_UI, BLOG_VISUALS, type BlogArticle } from "./blog-content";
import { routing, type AppLocale } from "@/i18n/routing";

type BlogPageProps = { params: Promise<{ locale: string }> };

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://uplink-studio.com";

const dateLocales: Record<AppLocale, string> = {
  en: "en-GB",
  ru: "ru-RU",
  uk: "uk-UA",
  pl: "pl-PL",
};

const blogKeywords: Record<AppLocale, string[]> = {
  en: ["web design blog", "website development", "small business website", "white label web development", "Google Ads landing page", "Meta Ads landing page", "local SEO", "e-commerce development"],
  ru: ["разработка сайтов", "создание сайта для бизнеса", "сайт для малого бизнеса", "white label разработка", "лендинг для Google Ads", "лендинг для Meta Ads", "локальное SEO", "интернет-магазин"],
  uk: ["розробка сайтів", "створення сайту для бізнесу", "сайт для малого бізнесу", "white label розробка", "лендинг для Google Ads", "лендинг для Meta Ads", "локальне SEO", "інтернет-магазин"],
  pl: ["tworzenie stron internetowych", "strony dla firm", "strona dla małej firmy", "white label web development", "landing page Google Ads", "landing page Meta Ads", "lokalne SEO", "sklep internetowy"],
};

function languageAlternates(path: string) {
  return Object.fromEntries(routing.locales.map((locale) => [locale, `${baseUrl}/${locale}${path}`]));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const ui = BLOG_UI[locale as AppLocale];
  const canonical = `${baseUrl}/${locale}/blog`;

  return {
    title: ui.metadataTitle,
    description: ui.metadataDescription,
    keywords: blogKeywords[locale as AppLocale],
    alternates: {
      canonical,
      languages: { ...languageAlternates("/blog"), "x-default": `${baseUrl}/${routing.defaultLocale}/blog` },
    },
    openGraph: {
      type: "website",
      url: canonical,
      title: ui.metadataTitle,
      description: ui.metadataDescription,
      siteName: "Uplink Studio",
      locale,
      images: [{ url: `${baseUrl}/${locale}/blog/opengraph-image`, width: 1200, height: 630, alt: ui.metadataTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: ui.metadataTitle,
      description: ui.metadataDescription,
      images: [`${baseUrl}/${locale}/blog/opengraph-image`],
    },
  };
}

function ArticleVisual({ article, index, compact = false }: { article: BlogArticle; index: number; compact?: boolean }) {
  return (
    <div
      className={`relative aspect-[8/5] self-start overflow-hidden ${compact ? "rounded-2xl" : "rounded-[1.5rem]"}`}
    >
      <Image src={BLOG_VISUALS[article.slug]} alt={article.shortTitle} fill sizes={compact ? "(max-width: 768px) 100vw, 33vw" : "(max-width: 1024px) 100vw, 55vw"} className="object-contain transition-transform duration-700 group-hover:scale-[1.015]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#08080f] via-[#08080f]/15 to-black/15" />
      <div className="absolute inset-0 mix-blend-color" style={{ background: article.accentSoft }} />
      <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.2em] text-white/70 backdrop-blur-sm">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
        {article.tags.slice(0, compact ? 2 : 3).map((tag, tagIndex) => (
          <span key={tag} className="rounded-full px-3 py-1.5 text-[11px] font-black shadow-lg backdrop-blur-sm" style={{ background: tagIndex === 0 ? article.accent : tagIndex === 1 ? "rgba(255,255,255,.9)" : "rgba(8,8,15,.82)", color: tagIndex === 2 ? "white" : "#08080f" }}>{tag}</span>
        ))}
      </div>
    </div>
  );
}

function ArticleCard({ article, locale, label, index }: { article: BlogArticle; locale: AppLocale; label: string; index: number }) {
  return (
    <article className="group flex h-full flex-col rounded-[1.5rem] border border-black/[0.08] bg-white p-3 shadow-[0_14px_45px_rgba(7,7,13,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_55px_rgba(7,7,13,0.11)]">
      <Link href={`/${locale}/blog/${article.slug}`} aria-label={article.title}>
        <ArticleVisual article={article} index={index} compact />
      </Link>
      <div className="flex flex-1 flex-col px-3 pb-4 pt-5 sm:px-4">
        <div className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-black/45">
          <span>{article.category}</span><span>·</span><span className="inline-flex items-center gap-1"><Clock3 size={12} />{article.readingTime}</span>
        </div>
        <h2 className="font-display text-[1.5rem] font-black leading-[1.08] tracking-[-0.035em] sm:text-[1.7rem]">
          <Link href={`/${locale}/blog/${article.slug}`} className="transition-colors hover:text-[#6d28d9]">{article.shortTitle}</Link>
        </h2>
        <p className="mt-3 line-clamp-3 text-sm font-medium leading-6 text-black/55">{article.excerpt}</p>
        <Link href={`/${locale}/blog/${article.slug}`} className="mt-5 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.08em] text-black/70 transition-colors hover:text-black">
          {label}<ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { locale: rawLocale } = await params;
  if (!hasLocale(routing.locales, rawLocale)) notFound();
  const locale = rawLocale as AppLocale;
  setRequestLocale(locale);

  const ui = BLOG_UI[locale];
  const articles = BLOG_ARTICLES[locale];
  const featured = articles[0];
  const formattedDate = new Intl.DateTimeFormat(dateLocales[locale], { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${featured.updated}T12:00:00Z`));

  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: ui.metadataTitle,
    description: ui.metadataDescription,
    url: `${baseUrl}/${locale}/blog`,
    publisher: { "@type": "Organization", name: "Uplink Studio", url: baseUrl },
    blogPost: articles.map((article) => ({
      "@type": "BlogPosting",
      headline: article.title,
      description: article.description,
      datePublished: article.published,
      dateModified: article.updated,
      url: `${baseUrl}/${locale}/blog/${article.slug}`,
      author: { "@type": "Organization", name: "Uplink Studio" },
    })),
  };

  return (
    <main className="overflow-hidden bg-[#f7f7f9] text-[#090910]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className="relative overflow-hidden bg-[#08080f] px-5 pb-24 pt-36 text-white sm:px-8 md:pb-28 md:pt-44">
        <div className="pointer-events-none absolute -right-48 -top-56 h-[560px] w-[560px] rounded-full bg-[#6d28d9]/50 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-52 left-[8%] h-[380px] w-[520px] rounded-full bg-[#ccff00]/10 blur-[100px]" />
        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_0.3fr] lg:items-end">
            <div>
              <h1 className="max-w-[15ch] font-display text-[clamp(2.7rem,5.6vw,5.2rem)] font-black uppercase leading-[0.9] tracking-[-0.055em]">
                {ui.heroTop} <span className="text-[#ccff00]">{ui.heroAccent}</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base font-medium leading-7 text-white/55 md:text-lg md:leading-8">{ui.leadStart} {ui.leadEnd}</p>
            </div>
            <div className="flex flex-wrap gap-2 lg:justify-end">
              {ui.heroTags.map((tag, index) => {
                const palette = ["#ccff00", "#8b5cf6", "#22d3ee", "#f472b6"];
                return <span key={tag} className="rounded-full px-3.5 py-2 text-xs font-black text-[#08080f] shadow-[0_10px_28px_rgba(0,0,0,.25)]" style={{ background: palette[index % palette.length], transform: `rotate(${index % 2 === 0 ? -1 : 1}deg)` }}>{tag}</span>;
              })}
            </div>
          </div>
        </div>
      </header>

      <section className="relative z-10 -mt-12 px-5 sm:px-8">
        <article className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] bg-white p-3 shadow-[0_24px_80px_rgba(7,7,13,0.14)] lg:grid-cols-[1.02fr_0.98fr]">
          <ArticleVisual article={featured} index={0} />
          <div className="flex flex-col p-6 sm:p-9 lg:p-10">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-black uppercase tracking-[0.14em] text-black/40">
              <span className="rounded-full px-3 py-1.5 text-[#07070d]" style={{ background: featured.accent }}>{ui.featured}</span>
              <span>{formattedDate}</span><span>·</span><span>{featured.readingTime}</span>
            </div>
            <h2 className="mt-6 max-w-[17ch] font-display text-[clamp(2rem,3.6vw,3.5rem)] font-black leading-[0.98] tracking-[-0.045em]">{featured.shortTitle}</h2>
            <p className="mt-5 max-w-xl text-sm font-medium leading-6 text-black/55 sm:text-base sm:leading-7">{featured.excerpt}</p>
            <Link href={`/${locale}/blog/${featured.slug}`} className="mt-auto pt-8 inline-flex items-center gap-3 text-sm font-black uppercase tracking-[0.08em]">
              {ui.readArticle}<span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#08080f] text-white transition-transform hover:rotate-45"><ArrowUpRight size={17} /></span>
            </Link>
          </div>
        </article>
      </section>

      <section className="px-5 pb-24 pt-20 sm:px-8 md:pb-32 md:pt-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex items-end justify-between gap-6 border-b border-black/10 pb-6">
            <div>
              <p className="mb-2 text-[11px] font-black uppercase tracking-[0.22em] text-black/35">{ui.allGuides}</p>
              <h2 className="font-display text-[clamp(2rem,4vw,3.8rem)] font-black uppercase leading-none tracking-[-0.045em]">{ui.latest} <span className="text-[#6d28d9]">{ui.latestAccent}</span></h2>
            </div>
            <span className="hidden font-mono text-xs text-black/35 sm:block">{String(articles.length).padStart(2, "0")} ARTICLES</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {articles.slice(1).map((article, index) => <ArticleCard key={article.slug} article={article} locale={locale} label={ui.readArticle} index={index + 1} />)}
          </div>
        </div>
      </section>

      <section className="bg-[#08080f] px-5 py-20 text-white sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-3 text-[11px] font-black uppercase tracking-[0.24em] text-[#ccff00]">{ui.newsletterEyebrow}</p>
            <h2 className="max-w-[22ch] font-display text-[clamp(2rem,4.4vw,4.2rem)] font-black uppercase leading-[0.94] tracking-[-0.045em]">{ui.newsletterTitle}</h2>
            <p className="mt-5 max-w-2xl text-sm font-medium leading-7 text-white/50 md:text-base">{ui.newsletterText}</p>
          </div>
          <Link href={`/${locale}#contact`} className="inline-flex w-fit items-center gap-2 rounded-full bg-[#ccff00] px-6 py-4 text-sm font-black text-[#07070d] transition-transform hover:scale-[1.02]">{ui.newsletterCta}<ArrowUpRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
