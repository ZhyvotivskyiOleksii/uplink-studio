import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock3, ExternalLink, Feather, Hash } from "lucide-react";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { BLOG_ARTICLES, BLOG_SLUGS, BLOG_SOURCES, BLOG_UI, BLOG_VISUALS, getBlogArticle } from "../blog-content";
import { routing, type AppLocale } from "@/i18n/routing";

type ArticlePageProps = { params: Promise<{ locale: string; slug: string }> };

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://uplink-studio.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_SLUGS.map((slug) => ({ slug }));
}

function articleAlternates(slug: string) {
  return Object.fromEntries(routing.locales.map((locale) => [locale, `${baseUrl}/${locale}/blog/${slug}`]));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!hasLocale(routing.locales, rawLocale)) notFound();
  const locale = rawLocale as AppLocale;
  const article = getBlogArticle(locale, slug);
  if (!article) notFound();
  const canonical = `${baseUrl}/${locale}/blog/${article.slug}`;

  return {
    title: `${article.title} | Uplink Studio`,
    description: article.description,
    keywords: article.keywords,
    authors: [{ name: "Uplink Studio", url: baseUrl }],
    creator: "Uplink Studio",
    publisher: "Uplink Studio",
    alternates: {
      canonical,
      languages: { ...articleAlternates(article.slug), "x-default": `${baseUrl}/${routing.defaultLocale}/blog/${article.slug}` },
    },
    openGraph: {
      type: "article",
      url: canonical,
      title: article.title,
      description: article.description,
      siteName: "Uplink Studio",
      locale,
      publishedTime: article.published,
      modifiedTime: article.updated,
      authors: ["Uplink Studio"],
      tags: article.tags,
      images: [{ url: `${baseUrl}/${locale}/blog/${article.slug}/opengraph-image`, width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [`${baseUrl}/${locale}/blog/${article.slug}/opengraph-image`],
    },
  };
}

const dateLocales: Record<AppLocale, string> = { en: "en-GB", ru: "ru-RU", uk: "uk-UA", pl: "pl-PL" };

function relatedArticles(article: (typeof BLOG_ARTICLES)[AppLocale][number], locale: AppLocale) {
  const sourceTerms = new Set(
    [...article.tags, ...article.keywords]
      .flatMap((value) => value.toLocaleLowerCase(locale).replace(/^#/, "").split(/[\s/,&-]+/))
      .filter((value) => value.length > 2),
  );

  return BLOG_ARTICLES[locale]
    .filter((item) => item.slug !== article.slug)
    .map((item) => {
      const terms = [...item.tags, ...item.keywords]
        .flatMap((value) => value.toLocaleLowerCase(locale).replace(/^#/, "").split(/[\s/,&-]+/))
        .filter((value) => value.length > 2);
      const score = terms.reduce((total, term) => total + (sourceTerms.has(term) ? 1 : 0), 0);
      return { item, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map(({ item }) => item);
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { locale: rawLocale, slug } = await params;
  if (!hasLocale(routing.locales, rawLocale)) notFound();
  const locale = rawLocale as AppLocale;
  const article = getBlogArticle(locale, slug);
  if (!article) notFound();
  setRequestLocale(locale);

  const ui = BLOG_UI[locale];
  const related = relatedArticles(article, locale);
  const formattedDate = new Intl.DateTimeFormat(dateLocales[locale], { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${article.updated}T12:00:00Z`));
  const takeaways = article.sections.flatMap((section) => section.bullets ?? []).slice(0, 4);

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: article.title,
      description: article.description,
      datePublished: article.published,
      dateModified: article.updated,
      inLanguage: locale,
      mainEntityOfPage: `${baseUrl}/${locale}/blog/${article.slug}`,
      author: { "@type": "Organization", name: "Uplink Studio", url: baseUrl },
      publisher: { "@type": "Organization", name: "Uplink Studio", url: baseUrl },
      image: `${baseUrl}/${locale}/blog/${article.slug}/opengraph-image`,
      keywords: article.keywords.join(", "),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Uplink Studio", item: `${baseUrl}/${locale}` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${baseUrl}/${locale}/blog` },
        { "@type": "ListItem", position: 3, name: article.shortTitle, item: `${baseUrl}/${locale}/blog/${article.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: article.faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
    },
  ];

  return (
    <main className="overflow-hidden bg-white text-[#0a0a11]">
      {schemas.map((schema, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />)}

      <header className="relative overflow-hidden bg-[#08080f] px-5 pb-20 pt-32 text-white sm:px-8 md:pb-24 md:pt-40">
        <div className="pointer-events-none absolute -right-52 -top-60 h-[640px] w-[640px] rounded-full blur-[120px]" style={{ background: article.accentSoft }} />
        <div className="relative mx-auto max-w-6xl">
          <Link href={`/${locale}/blog`} className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-white/45 transition-colors hover:text-white"><ArrowLeft size={16} />{ui.articleBack}</Link>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(340px,420px)] lg:items-center">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="rounded-full px-3.5 py-2 text-[11px] font-black uppercase tracking-[0.12em] text-[#07070d]" style={{ background: article.accent }}>{article.category}</span>
                {article.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 px-3.5 py-2 text-[11px] font-bold text-white/50">{tag}</span>)}
              </div>
              <h1 className="max-w-[20ch] font-display text-[clamp(2.15rem,5.1vw,4.65rem)] font-black leading-[0.94] tracking-[-0.05em] [overflow-wrap:anywhere]">{article.title}</h1>
              <p className="mt-6 max-w-3xl text-base font-medium leading-7 text-white/55 md:text-lg md:leading-8">{article.description}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-white/40 sm:text-sm">
                <span className="inline-flex items-center gap-2"><Feather size={15} style={{ color: article.accent }} />{ui.articleAuthor}</span>
                <span className="inline-flex items-center gap-2"><Clock3 size={15} />{article.readingTime}</span>
                <time dateTime={article.updated}>{formattedDate}</time>
              </div>
            </div>

            <div className="relative hidden aspect-[8/5] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#10111a] lg:block">
              <Image src={BLOG_VISUALS[article.slug]} alt={article.shortTitle} fill sizes="(max-width: 1280px) 36vw, 420px" className="object-contain" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080f] via-[#08080f]/20 to-black/25" />
              <div className="absolute left-6 top-5 font-mono text-[10px] font-bold tracking-[0.2em] text-white/45">UPLINK / JOURNAL</div>
              <div className="absolute right-5 top-5 flex h-12 w-12 rotate-6 items-center justify-center rounded-[14px] text-[#07070d] shadow-2xl" style={{ background: article.accent }}><Feather size={22} strokeWidth={1.4} /></div>
              <div className="absolute bottom-5 left-6 right-6 text-sm font-bold leading-5 text-white/72">{article.shortTitle}</div>
            </div>
          </div>
        </div>
      </header>

      <article className="px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[220px_minmax(0,760px)] lg:justify-between lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative mb-4 hidden aspect-[8/5] overflow-hidden rounded-2xl bg-[#08080f] lg:block">
              <Image src={BLOG_VISUALS[article.slug]} alt={article.shortTitle} fill sizes="220px" className="object-contain" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080f] via-transparent to-black/10" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="mb-2 inline-flex rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-[#08080f]" style={{ background: article.accent }}>{article.category}</span>
                <p className="line-clamp-2 text-sm font-black leading-4 text-white">{article.shortTitle}</p>
              </div>
            </div>
            <div className="rounded-2xl border border-black/[0.08] bg-[#f7f7f9] p-5">
              <p className="mb-4 flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.16em] text-black/40"><Hash size={14} />{ui.tableOfContents}</p>
              <nav className="space-y-2.5">
                {article.sections.map((section, index) => (
                  <a key={section.id} href={`#${section.id}`} className="group flex gap-2.5 text-[13px] font-bold leading-[1.45] text-black/48 transition-colors hover:text-black">
                    <span className="font-mono text-[10px]" style={{ color: article.accent }}>{String(index + 1).padStart(2, "0")}</span><span>{section.title}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="space-y-5 text-[1.04rem] font-medium leading-8 text-black/68 md:text-[1.12rem]">
              {article.intro.map((paragraph, index) => <p key={index} className={index === 0 ? "text-[1.2rem] font-bold leading-8 text-black md:text-[1.35rem] md:leading-9" : ""}>{paragraph}</p>)}
            </div>

            {takeaways.length > 0 && (
              <div className="my-10 rounded-2xl border border-black/[0.08] bg-[#f7f7f9] p-6 sm:p-7">
                <p className="mb-4 text-[11px] font-black uppercase tracking-[0.18em] text-black/40">{ui.keyTakeaways}</p>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {takeaways.map((item) => <li key={item} className="flex gap-2.5 text-sm font-bold leading-6"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[#07070d]" style={{ background: article.accent }}><Check size={12} strokeWidth={3} /></span>{item}</li>)}
                </ul>
              </div>
            )}

            <div className="space-y-14 md:space-y-20">
              {article.sections.map((section, sectionIndex) => (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  <p className="mb-2 font-mono text-[11px] font-bold tracking-[0.16em]" style={{ color: article.accent }}>{String(sectionIndex + 1).padStart(2, "0")}</p>
                  <h2 className="max-w-[24ch] font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-black leading-[1.05] tracking-[-0.035em]">{section.title}</h2>
                  <div className="mt-5 space-y-5 text-[1rem] font-medium leading-7 text-black/66 md:text-[1.08rem] md:leading-8">
                    {section.paragraphs.map((paragraph, index) => (
                      <div key={index}>
                        <p>{paragraph}</p>
                        {index === 0 && section.tags && <div className="mt-3 flex flex-wrap gap-2">{section.tags.map((tag, tagIndex) => <span key={tag} className="rounded-full px-3 py-1.5 text-[11px] font-black" style={{ background: tagIndex === 0 ? article.accent : "#eeeeF2" }}>{tag}</span>)}</div>}
                      </div>
                    ))}
                  </div>
                  {section.bullets && (
                    <ul className="mt-6 grid gap-2.5 rounded-2xl bg-[#0d0c14] p-5 text-white sm:grid-cols-2 sm:p-6">
                      {section.bullets.map((item) => <li key={item} className="flex gap-2.5 text-[13px] font-bold leading-5 text-white/70"><span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[#07070d]" style={{ background: article.accent }}><Check size={10} strokeWidth={3} /></span>{item}</li>)}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <section className="mt-16 border-t border-black/10 pt-8">
              <p className="mb-4 text-[11px] font-black uppercase tracking-[0.18em] text-black/35">{ui.sourceTitle}</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {BLOG_SOURCES.map((source) => <a key={source.href} href={source.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-3 rounded-xl bg-[#f4f4f6] px-4 py-3 text-xs font-bold transition-colors hover:bg-[#e9e9ed]"><span>{source.label}</span><ExternalLink size={14} className="shrink-0 opacity-35 group-hover:opacity-100" /></a>)}
              </div>
            </section>
          </div>
        </div>
      </article>

      <section className="bg-[#f7f7f9] px-5 py-16 sm:px-8 md:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-2 text-[11px] font-black uppercase tracking-[0.2em] text-black/35">FAQ</p>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-black leading-none tracking-[-0.045em]">{ui.faqTitle}</h2>
          <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
            {article.faq.map((item, index) => (
              <details key={item.question} className="group py-5" open={index === 0}>
                <summary className="flex list-none items-center justify-between gap-6 text-base font-black marker:hidden sm:text-lg"><span>{item.question}</span><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-lg shadow-sm transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-3 max-w-3xl pr-10 text-sm font-medium leading-6 text-black/58 sm:text-base sm:leading-7">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#08080f] px-5 py-16 text-white sm:px-8 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-7 flex items-end justify-between gap-5"><h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-black uppercase leading-none tracking-[-0.04em]">{ui.relatedTitle} <span style={{ color: article.accent }}>{ui.relatedAccent}</span></h2><Link href={`/${locale}/blog`} className="hidden items-center gap-2 text-sm font-bold text-white/50 hover:text-white sm:flex">{ui.articleBack}<ArrowRight size={15} /></Link></div>
          <div className="grid gap-4 md:grid-cols-2">
            {related.map((item) => (
              <Link key={item.slug} href={`/${locale}/blog/${item.slug}`} className="group relative grid min-h-[210px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:bg-white/[0.07] sm:grid-cols-[1fr_110px] sm:items-end">
                <div><p className="text-[11px] font-black uppercase tracking-[0.14em] text-white/35">{item.category}</p><h3 className="mt-4 max-w-[17ch] font-display text-2xl font-black leading-[1.05] tracking-[-0.035em] sm:text-[1.7rem]">{item.shortTitle}</h3><p className="mt-4 text-xs font-bold text-white/35">{item.readingTime}</p></div>
                <div className="mt-5 flex h-20 items-center justify-center rounded-xl sm:mt-0 sm:h-28" style={{ background: item.accentSoft }}><span className="flex h-11 w-11 items-center justify-center rounded-xl text-[#07070d]" style={{ background: item.accent }}><Feather size={20} /></span></div>
                <ArrowUpRight size={17} className="absolute right-5 top-5 opacity-40 transition-transform group-hover:rotate-45 group-hover:opacity-100" />
              </Link>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-white p-7 text-[#07070d] sm:flex-row sm:items-center md:p-9">
            <div><p className="text-[11px] font-black uppercase tracking-[0.18em] text-black/35">{ui.ctaEyebrow}</p><h2 className="mt-2 max-w-[25ch] font-display text-2xl font-black leading-[1.05] tracking-[-0.035em] md:text-3xl">{ui.ctaTitle}</h2></div>
            <Link href={`/${locale}#contact`} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#07070d] px-6 py-4 text-sm font-black text-white">{ui.ctaButton}<ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
