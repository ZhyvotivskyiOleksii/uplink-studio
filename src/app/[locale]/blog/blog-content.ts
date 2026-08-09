import type { AppLocale } from "@/i18n/routing";
import { GROWTH_BLOG_ARTICLES, GROWTH_BLOG_SLUGS } from "./blog-growth-content";

export const BLOG_SLUGS = [
  "why-every-business-needs-a-website",
  "seo-website-guide-for-business",
  "landing-page-vs-business-website",
  "how-much-does-a-business-website-cost",
  ...GROWTH_BLOG_SLUGS,
] as const;

export type BlogSlug = (typeof BLOG_SLUGS)[number];

export const BLOG_VISUALS: Record<BlogSlug, string> = {
  "why-every-business-needs-a-website": "/image/services/corporate-website-hero.webp",
  "seo-website-guide-for-business": "/image/services/saas-hero.webp",
  "landing-page-vs-business-website": "/image/services/integrations-hero.webp",
  "how-much-does-a-business-website-cost": "/image/services/ecommerce-hero.webp",
  "white-label-web-development-for-agencies": "/image/blog/white-label-agency.webp",
  "outsource-web-development-marketing-agency": "/image/blog/agency-web-production.webp",
  "small-business-website-guide": "/image/blog/small-business-website.webp",
  "corporate-website-development-guide": "/image/blog/corporate-website-development.webp",
  "google-ads-landing-page-guide": "/image/blog/google-ads-landing.webp",
  "meta-ads-landing-page-guide": "/image/blog/meta-ads-landing.webp",
  "google-ads-vs-meta-ads-small-business": "/image/blog/google-vs-meta.webp",
  "local-seo-website-guide": "/image/blog/local-seo.webp",
  "website-redesign-conversion-guide": "/image/blog/website-redesign.webp",
  "ecommerce-website-development-guide": "/image/blog/ecommerce-development.webp",
};

type ArticleSection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  tags?: string[];
};

export type BlogArticle = {
  slug: BlogSlug;
  category: string;
  title: string;
  shortTitle: string;
  description: string;
  excerpt: string;
  keywords: string[];
  tags: string[];
  accent: string;
  accentSoft: string;
  published: string;
  updated: string;
  readingTime: string;
  intro: string[];
  sections: ArticleSection[];
  faq: Array<{ question: string; answer: string }>;
};

type BlogUi = {
  metadataTitle: string;
  metadataDescription: string;
  eyebrow: string;
  heroTop: string;
  heroAccent: string;
  heroBottom: string;
  leadStart: string;
  leadEnd: string;
  heroTags: string[];
  featured: string;
  latest: string;
  latestAccent: string;
  readArticle: string;
  minutes: string;
  allGuides: string;
  newsletterEyebrow: string;
  newsletterTitle: string;
  newsletterText: string;
  newsletterCta: string;
  articleBack: string;
  articleBy: string;
  articleAuthor: string;
  articleUpdated: string;
  tableOfContents: string;
  keyTakeaways: string;
  faqTitle: string;
  relatedTitle: string;
  relatedAccent: string;
  sourceTitle: string;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
};

export const BLOG_UI: Record<AppLocale, BlogUi> = {
  en: {
    metadataTitle: "Web Design & Business Growth Blog | Uplink Studio",
    metadataDescription: "Practical guides to business websites, SEO, landing pages, e-commerce and conversion-focused web design from Uplink Studio.",
    eyebrow: "Uplink Journal",
    heroTop: "WEBSITES THAT",
    heroAccent: "GROW BUSINESS",
    heroBottom: "NOT JUST TRAFFIC",
    leadStart: "Clear, practical thinking about",
    leadEnd: "for founders who want their website to become a measurable business asset.",
    heroTags: ["#web design", "#business SEO", "#conversion", "#growth"],
    featured: "Featured guide",
    latest: "FIELD NOTES FOR",
    latestAccent: "DIGITAL GROWTH",
    readArticle: "Read article",
    minutes: "read",
    allGuides: "All guides",
    newsletterEyebrow: "Build with clarity",
    newsletterTitle: "TURN YOUR NEXT WEBSITE DECISION INTO A BUSINESS ADVANTAGE",
    newsletterText: "Use the journal to prepare your brief, compare options and understand what a high-performing website actually needs.",
    newsletterCta: "Discuss your project",
    articleBack: "Back to journal",
    articleBy: "By",
    articleAuthor: "Uplink Studio editorial team",
    articleUpdated: "Updated",
    tableOfContents: "In this guide",
    keyTakeaways: "Key takeaways",
    faqTitle: "Frequently asked questions",
    relatedTitle: "KEEP",
    relatedAccent: "LEARNING",
    sourceTitle: "Trusted references",
    ctaEyebrow: "From knowledge to action",
    ctaTitle: "NEED A WEBSITE THAT HAS A CLEAR JOB TO DO?",
    ctaText: "We plan, design and build fast websites around your offer, customer journey and growth goals.",
    ctaButton: "Start a project",
  },
  ru: {
    metadataTitle: "Блог о сайтах и развитии бизнеса | Uplink Studio",
    metadataDescription: "Практические материалы о сайтах для бизнеса, SEO, лендингах, интернет-магазинах и дизайне, который помогает получать заявки.",
    eyebrow: "Журнал Uplink",
    heroTop: "САЙТЫ, КОТОРЫЕ",
    heroAccent: "РАЗВИВАЮТ БИЗНЕС",
    heroBottom: "А НЕ ТОЛЬКО ТРАФИК",
    leadStart: "Понятно и по делу о",
    leadEnd: "для владельцев бизнеса, которые хотят превратить сайт в измеримый актив.",
    heroTags: ["#веб-дизайн", "#SEO для бизнеса", "#конверсия", "#рост"],
    featured: "Главный материал",
    latest: "ПРАКТИКА ДЛЯ",
    latestAccent: "ЦИФРОВОГО РОСТА",
    readArticle: "Читать статью",
    minutes: "чтения",
    allGuides: "Все материалы",
    newsletterEyebrow: "Решения без догадок",
    newsletterTitle: "ПРЕВРАТИТЕ СЛЕДУЮЩЕЕ РЕШЕНИЕ О САЙТЕ В ПРЕИМУЩЕСТВО БИЗНЕСА",
    newsletterText: "Используйте журнал, чтобы подготовить бриф, сравнить варианты и понять, что действительно нужно сильному сайту.",
    newsletterCta: "Обсудить проект",
    articleBack: "Назад в журнал",
    articleBy: "Автор",
    articleAuthor: "Редакция Uplink Studio",
    articleUpdated: "Обновлено",
    tableOfContents: "В этой статье",
    keyTakeaways: "Главное",
    faqTitle: "Частые вопросы",
    relatedTitle: "ЧИТАЙТЕ",
    relatedAccent: "ДАЛЬШЕ",
    sourceTitle: "Надёжные источники",
    ctaEyebrow: "От знаний к результату",
    ctaTitle: "НУЖЕН САЙТ С ПОНЯТНОЙ БИЗНЕС-ЗАДАЧЕЙ?",
    ctaText: "Проектируем и создаём быстрые сайты вокруг вашего предложения, пути клиента и целей роста.",
    ctaButton: "Начать проект",
  },
  uk: {
    metadataTitle: "Блог про сайти та розвиток бізнесу | Uplink Studio",
    metadataDescription: "Практичні матеріали про сайти для бізнесу, SEO, лендинги, інтернет-магазини та дизайн, що допомагає отримувати заявки.",
    eyebrow: "Журнал Uplink",
    heroTop: "САЙТИ, ЯКІ",
    heroAccent: "РОЗВИВАЮТЬ БІЗНЕС",
    heroBottom: "А НЕ ЛИШЕ ТРАФІК",
    leadStart: "Зрозуміло й практично про",
    leadEnd: "для власників бізнесу, які хочуть перетворити сайт на вимірюваний актив.",
    heroTags: ["#вебдизайн", "#SEO для бізнесу", "#конверсія", "#зростання"],
    featured: "Головний матеріал",
    latest: "ПРАКТИКА ДЛЯ",
    latestAccent: "ЦИФРОВОГО ЗРОСТАННЯ",
    readArticle: "Читати статтю",
    minutes: "читання",
    allGuides: "Усі матеріали",
    newsletterEyebrow: "Рішення без здогадок",
    newsletterTitle: "ПЕРЕТВОРІТЬ НАСТУПНЕ РІШЕННЯ ПРО САЙТ НА ПЕРЕВАГУ БІЗНЕСУ",
    newsletterText: "Використовуйте журнал, щоб підготувати бриф, порівняти варіанти та зрозуміти, що насправді потрібно сильному сайту.",
    newsletterCta: "Обговорити проєкт",
    articleBack: "Назад до журналу",
    articleBy: "Автор",
    articleAuthor: "Редакція Uplink Studio",
    articleUpdated: "Оновлено",
    tableOfContents: "У цій статті",
    keyTakeaways: "Головне",
    faqTitle: "Поширені запитання",
    relatedTitle: "ЧИТАЙТЕ",
    relatedAccent: "ДАЛІ",
    sourceTitle: "Надійні джерела",
    ctaEyebrow: "Від знань до результату",
    ctaTitle: "ПОТРІБЕН САЙТ ІЗ ЧІТКОЮ БІЗНЕС-ЗАДАЧЕЮ?",
    ctaText: "Проєктуємо та створюємо швидкі сайти навколо вашої пропозиції, шляху клієнта й цілей зростання.",
    ctaButton: "Розпочати проєкт",
  },
  pl: {
    metadataTitle: "Blog o stronach i rozwoju biznesu | Uplink Studio",
    metadataDescription: "Praktyczne poradniki o stronach firmowych, SEO, landing page, e-commerce i projektowaniu, które wspiera sprzedaż.",
    eyebrow: "Uplink Journal",
    heroTop: "STRONY, KTÓRE",
    heroAccent: "ROZWIJAJĄ BIZNES",
    heroBottom: "NIE TYLKO RUCH",
    leadStart: "Konkretnie i praktycznie o",
    leadEnd: "dla właścicieli firm, którzy chcą zmienić stronę w mierzalny zasób biznesowy.",
    heroTags: ["#web design", "#SEO dla firm", "#konwersja", "#wzrost"],
    featured: "Polecany poradnik",
    latest: "PRAKTYKA DLA",
    latestAccent: "CYFROWEGO WZROSTU",
    readArticle: "Czytaj artykuł",
    minutes: "czytania",
    allGuides: "Wszystkie poradniki",
    newsletterEyebrow: "Decyzje bez zgadywania",
    newsletterTitle: "ZAMIEŃ KOLEJNĄ DECYZJĘ O STRONIE W PRZEWAGĘ BIZNESOWĄ",
    newsletterText: "Skorzystaj z poradników, aby przygotować brief, porównać rozwiązania i zrozumieć, czego naprawdę potrzebuje skuteczna strona.",
    newsletterCta: "Omów projekt",
    articleBack: "Wróć do bloga",
    articleBy: "Autor",
    articleAuthor: "Redakcja Uplink Studio",
    articleUpdated: "Aktualizacja",
    tableOfContents: "W tym poradniku",
    keyTakeaways: "Najważniejsze wnioski",
    faqTitle: "Najczęstsze pytania",
    relatedTitle: "CZYTAJ",
    relatedAccent: "DALEJ",
    sourceTitle: "Wiarygodne źródła",
    ctaEyebrow: "Od wiedzy do działania",
    ctaTitle: "POTRZEBUJESZ STRONY Z JASNYM CELEM BIZNESOWYM?",
    ctaText: "Planujemy, projektujemy i tworzymy szybkie strony wokół Twojej oferty, ścieżki klienta i celów wzrostu.",
    ctaButton: "Rozpocznij projekt",
  },
};

const common = {
  published: "2026-07-23",
  updated: "2026-07-23",
};

export const BLOG_ARTICLES: Record<AppLocale, BlogArticle[]> = {
  en: [
    {
      ...common,
      slug: "why-every-business-needs-a-website",
      category: "Business websites",
      title: "Why Every Business Needs a Website: The Complete 2026 Guide",
      shortTitle: "Why every business needs a website",
      description: "Learn why a professional business website builds trust, generates leads and creates an owned growth channel — even when social media already works.",
      excerpt: "A website is not a digital brochure. It is the place where trust, search visibility, proof and conversion meet — under your control.",
      keywords: ["why business needs a website", "website for small business", "benefits of a business website", "professional website"],
      tags: ["#business website", "#trust", "#lead generation"],
      accent: "#ccff00",
      accentSoft: "rgba(204,255,0,0.16)",
      readingTime: "9 min",
      intro: [
        "Customers do not separate your company from its digital presence. Before they call, visit or request a quote, they often check whether your business looks credible, relevant and easy to understand online.",
        "A professional website gives that decision a reliable destination. It explains the offer, answers objections, proves expertise and turns attention from search, referrals, advertising and social media into measurable enquiries.",
      ],
      sections: [
        {
          id: "owned-channel",
          title: "A website is the digital channel you actually own",
          paragraphs: [
            "Social profiles, marketplaces and directories are useful, but their rules, reach and formats can change without your permission. Your website is the one channel where you control the message, customer journey, data and next step.",
            "That control matters when a prospect needs more than a short post. Service pages, case studies, pricing context, FAQs and contact options can work together instead of competing for attention inside someone else’s platform.",
          ],
          bullets: ["A permanent home for your offer", "First-party analytics and conversion tracking", "Freedom to improve the journey over time"],
          tags: ["#owned media", "#customer journey"],
        },
        {
          id: "trust",
          title: "Professional presentation reduces perceived risk",
          paragraphs: [
            "A buyer is not only asking whether your product is good. They are asking whether the company will answer, deliver and still be there after payment. Clear information, real contact details, transparent processes and consistent design reduce that uncertainty.",
            "Trust is built through details: relevant work, understandable language, policies, reviews, team information and a fast mobile experience. A polished visual layer helps, but proof and clarity do the real selling.",
          ],
          tags: ["#credibility", "#proof"],
        },
        {
          id: "search",
          title: "Search visibility creates demand beyond your existing audience",
          paragraphs: [
            "A useful website can appear when potential clients actively search for a service, product or solution. Unlike a social feed, search connects your expertise with an existing question or buying intent.",
            "Strong SEO starts with helpful pages that match real customer needs. Service pages explain commercial value, while articles answer earlier questions and create natural internal paths toward the right offer.",
          ],
          bullets: ["Target service and location searches", "Answer buying questions before the sales call", "Build topical authority with connected content"],
          tags: ["#SEO", "#organic growth"],
        },
        {
          id: "conversion",
          title: "One clear journey turns attention into enquiries",
          paragraphs: [
            "Traffic has no business value until visitors know what to do next. A conversion-focused website connects the promise in an ad, recommendation or search result with a focused page, credible proof and an appropriate call to action.",
            "The goal is not to place buttons everywhere. The goal is to remove uncertainty in the right order: what you do, who it is for, why it is different, what happens next and how to start.",
          ],
          tags: ["#conversion", "#lead generation"],
        },
        {
          id: "minimum",
          title: "What a useful business website needs from day one",
          paragraphs: [
            "A small website can be powerful when every page has a job. Start with a precise homepage, one page for each core service, proof, an about section that builds confidence and a frictionless contact route.",
            "Build on a technical foundation that is mobile-first, secure, accessible, measurable and easy to expand. That is more valuable than launching a large site filled with generic text no customer needs.",
          ],
          bullets: ["Clear positioning and service architecture", "Fast responsive experience", "Technical SEO, analytics and useful calls to action", "Original proof: cases, process and expertise"],
          tags: ["#mobile first", "#technical SEO"],
        },
      ],
      faq: [
        { question: "Does a small local business really need a website?", answer: "Yes. A focused website helps local buyers verify the business, understand the offer, find opening or contact information and take action from search or maps. It can be compact, but it should be accurate, fast and easy to use." },
        { question: "Is social media enough instead of a website?", answer: "Social media is a discovery and communication channel, not a complete replacement for an owned website. The strongest setup uses social media to create attention and the website to provide depth, proof, search visibility and conversion." },
        { question: "How many pages should a business website have?", answer: "There is no universal number. Use one strong page per meaningful customer intent: homepage, core services, proof or case studies, about and contact. Add pages only when they answer a distinct need." },
      ],
    },
    {
      ...common,
      slug: "seo-website-guide-for-business",
      category: "SEO strategy",
      title: "SEO for Business Websites: A Practical Guide to Sustainable Visibility",
      shortTitle: "SEO for business websites",
      description: "A practical SEO guide for business websites: search intent, service pages, technical foundations, helpful content, internal links and measurement.",
      excerpt: "Good SEO connects technical quality, useful content and a clear offer. Here is how to build that system without chasing shortcuts.",
      keywords: ["SEO for business website", "business website SEO", "how to rank a company website", "website SEO guide"],
      tags: ["#SEO", "#content strategy", "#Core Web Vitals"],
      accent: "#8b5cf6",
      accentSoft: "rgba(139,92,246,0.18)",
      readingTime: "12 min",
      intro: [
        "SEO is not a separate layer added after launch. Search visibility is shaped by the structure, language, speed, credibility and usefulness of the entire website.",
        "A sustainable strategy begins with real customer questions and commercial priorities. It helps search engines understand the site, but its first job is helping people make a confident decision.",
      ],
      sections: [
        { id: "intent", title: "Start with search intent, not a list of keywords", paragraphs: ["A keyword is only useful when you understand the task behind it. Someone searching for a definition needs education; someone comparing providers needs proof, scope and a clear next step.", "Map searches to stages of the decision. Build commercial service pages for high-intent needs and supporting articles for questions that appear before the buyer is ready to contact you."], bullets: ["Group terms by customer problem", "Separate informational and commercial intent", "Give every important intent one primary page"], tags: ["#search intent", "#site architecture"] },
        { id: "service-pages", title: "Build service pages that deserve to rank", paragraphs: ["A strong service page is not a paragraph with a form. It should explain the outcome, suitable clients, process, deliverables, evidence, common objections and next step in language customers actually use.", "Avoid creating many thin pages that repeat the same promise with a different city or keyword. Useful differentiation is stronger than artificial volume."], tags: ["#service pages", "#people first"] },
        { id: "technical", title: "Make the technical foundation easy to crawl and pleasant to use", paragraphs: ["Search engines need stable URLs, useful titles, descriptive headings, crawlable internal links, canonicals, language alternates and a current sitemap. Visitors need the same structure to feel predictable and clear.", "Performance also matters to experience. Optimise the largest visible content, avoid layout shifts and keep interactions responsive. Measure real pages on real devices instead of treating one lab score as the whole strategy."], bullets: ["Indexable server-rendered content", "Unique metadata and canonical URLs", "Responsive images and sensible JavaScript", "Core Web Vitals monitoring"], tags: ["#technical SEO", "#performance"] },
        { id: "content", title: "Publish content with a point of view and a purpose", paragraphs: ["Google’s current guidance emphasises helpful, reliable, people-first content. That means original experience, clear authorship, accurate sourcing and enough depth to resolve the reader’s problem.", "A useful article should connect naturally to a service without disguising an advertisement as advice. Explain trade-offs, show how decisions are made and help the reader identify the right next step."], tags: ["#E-E-A-T", "#helpful content"] },
        { id: "authority", title: "Use internal links and evidence to build topical authority", paragraphs: ["Link related articles to a central service page and link the service page back to the most useful guides. This helps both readers and crawlers understand which page owns the main commercial topic.", "Authority also grows through real reputation: strong work, expert contributions, relevant mentions, partnerships and resources people genuinely want to reference. Purchased link patterns are not a substitute for trust."], tags: ["#internal linking", "#authority"] },
        { id: "measurement", title: "Measure business outcomes, not rankings alone", paragraphs: ["Track qualified organic enquiries, assisted conversions, landing-page engagement and visibility for groups of relevant queries. A number-one position for the wrong phrase does not create a healthy pipeline.", "Use Search Console to see how pages are discovered and analytics to understand what visitors do next. Review content when the offer, evidence or search landscape changes — not simply to change the date."], bullets: ["Qualified leads from organic search", "Conversion rate by landing page", "Non-branded visibility for priority topics", "Indexed pages and Core Web Vitals"], tags: ["#analytics", "#qualified leads"] },
      ],
      faq: [
        { question: "How long does SEO take for a business website?", answer: "Technical fixes can be discovered quickly, but sustainable growth usually develops over months. Timing depends on competition, the site’s history, content quality, authority and how consistently improvements are made." },
        { question: "Can any agency guarantee a number-one Google ranking?", answer: "No responsible provider can guarantee a specific organic position. Search results change by query, location, device, competition and algorithm updates. A credible plan improves relevance, quality, crawlability and authority while measuring business outcomes." },
        { question: "Should every blog post target a keyword?", answer: "Every post should serve a clear audience need and topic. Search demand can validate the need, but forcing exact phrases or publishing near-duplicate articles is not a people-first strategy." },
      ],
    },
    {
      ...common,
      slug: "landing-page-vs-business-website",
      category: "Digital strategy",
      title: "Landing Page vs Business Website: Which One Does Your Company Need?",
      shortTitle: "Landing page vs business website",
      description: "Compare a landing page and a multi-page business website by purpose, traffic, SEO, conversion and cost — and choose the right format.",
      excerpt: "A landing page focuses one campaign. A business website builds a broader market presence. The right choice starts with the job, not the format.",
      keywords: ["landing page vs website", "landing page or business website", "difference between landing page and website", "which website does my business need"],
      tags: ["#landing page", "#business website", "#strategy"],
      accent: "#22d3ee",
      accentSoft: "rgba(34,211,238,0.17)",
      readingTime: "8 min",
      intro: ["A landing page and a business website can use the same technology and still solve different problems. One narrows attention around a campaign; the other creates a structured home for the company.", "Choosing by trend usually creates waste. Choose by audience, traffic source, buying complexity and the number of decisions the visitor needs to make."],
      sections: [
        { id: "difference", title: "The core difference is the number of jobs", paragraphs: ["A landing page is designed around one audience, one offer and one primary action. It removes navigation and supporting topics that could distract from a campaign.", "A business website serves several intents: learning about the company, comparing services, checking proof, finding information and starting contact. Its architecture helps different visitors choose their own relevant path."], tags: ["#one goal", "#information architecture"] },
        { id: "landing", title: "Choose a landing page for focused acquisition", paragraphs: ["Landing pages work best when traffic arrives with a clear context — for example from Google Ads, social advertising, email or a specific launch. Message continuity can take the visitor directly from promise to proof and action.", "They are especially useful for a single service, event, lead magnet, market test or time-bound campaign. Their success depends on a specific offer and a reliable traffic plan."], bullets: ["One offer and one conversion", "Campaign-specific message", "Fast testing of positioning and calls to action"], tags: ["#paid traffic", "#conversion"] },
        { id: "website", title: "Choose a business website for authority and organic growth", paragraphs: ["A multi-page website is the stronger base when clients need to understand several services, evaluate the company and return at different stages of a longer decision.", "It supports SEO by giving each meaningful topic a clear page and allowing related content, cases and expertise to build a connected information system."], bullets: ["Multiple services or audiences", "Search visibility across several topics", "Longer, trust-heavy buying process"], tags: ["#authority", "#organic growth"] },
        { id: "both", title: "For many companies, the best answer is both", paragraphs: ["The main website can establish trust and cover the broader offer while dedicated landing pages support individual campaigns. They should share design, analytics and evidence, but each campaign page keeps its own focused message.", "This structure avoids forcing paid traffic into a generic homepage and avoids forcing a one-page campaign to answer every question about the company."], tags: ["#campaign system", "#measurement"] },
        { id: "decision", title: "Use a simple decision framework", paragraphs: ["If you have one offer, one audience and one traffic source, begin with a landing page. If you need to present several services, build long-term search demand or prove wider expertise, begin with a business website.", "If the business already has a credible website but campaigns underperform, add focused landing pages rather than rebuilding everything without evidence."], bullets: ["What exact action should the visitor take?", "Where will traffic come from?", "How much proof is needed before contact?", "How many distinct services must be discoverable?"], tags: ["#brief", "#business goal"] },
      ],
      faq: [
        { question: "Can a landing page rank in Google?", answer: "It can, but a campaign-focused page often has less topical depth and fewer internal connections than a structured website. For long-term organic visibility across several searches, a multi-page content architecture is usually more flexible." },
        { question: "Is a one-page website the same as a landing page?", answer: "Not always. A one-page website may compress company, services and contact information into one long page, while a true landing page is usually tied to one audience, source and conversion goal." },
        { question: "Which option is cheaper?", answer: "A focused landing page usually has a smaller scope, but price depends on strategy, content, integrations and design. The better comparison is cost against the job the page must perform." },
      ],
    },
    {
      ...common,
      slug: "how-much-does-a-business-website-cost",
      category: "Planning & budget",
      title: "How Much Does a Business Website Cost? A Clear Budget Guide",
      shortTitle: "How much does a business website cost?",
      description: "Understand what determines business website cost: strategy, pages, content, design, CMS, integrations, SEO, support and long-term value.",
      excerpt: "Website price follows scope, risk and business value. Learn what changes the budget and how to compare proposals without hidden gaps.",
      keywords: ["business website cost", "how much does a website cost", "website design price", "cost of professional website"],
      tags: ["#website cost", "#project scope", "#ROI"],
      accent: "#f472b6",
      accentSoft: "rgba(244,114,182,0.17)",
      readingTime: "10 min",
      intro: ["The honest answer to ‘how much does a website cost?’ begins with another question: what must the website achieve? A five-page credibility site and a multilingual sales platform may look similar in a screenshot but carry very different work and risk.", "A useful estimate separates strategy, content, design, development, integrations, quality assurance and post-launch support. That makes proposals comparable and protects the project from expensive assumptions."],
      sections: [
        { id: "drivers", title: "The main factors that change website cost", paragraphs: ["Page count matters, but complexity matters more. Custom navigation, account areas, product catalogues, calculators, forms, CRM connections, language versions and content migration all change the production effort.", "The level of discovery also matters. Research, positioning and information architecture reduce the risk of building the wrong thing, while skipping them may only move the cost into later revisions."], bullets: ["Number and uniqueness of page templates", "Content and translation responsibility", "Custom functions and third-party integrations", "Design originality and motion", "SEO, accessibility, analytics and compliance"], tags: ["#scope", "#complexity"] },
        { id: "models", title: "Template, custom design or product platform", paragraphs: ["A template-led site can be appropriate for a simple local presence with standard content. It lowers initial design effort, but flexibility, differentiation and performance depend on the chosen system.", "Custom websites are planned around the brand, offer and customer journey. E-commerce and web applications add product logic, data, roles, payments or operational integrations and should be estimated as digital products rather than marketing pages."], tags: ["#template", "#custom design", "#web product"] },
        { id: "proposal", title: "What a professional proposal should include", paragraphs: ["A strong proposal describes outcomes, deliverables, responsibilities, revision rules, technical assumptions and launch criteria. It should be clear who writes content, provides media, configures analytics and maintains the system.", "Ask what is excluded as well as included. An attractive headline price can grow quickly when mobile design, CMS entry, redirects, cookie consent, testing or training are treated as surprises."], bullets: ["Discovery and project plan", "Sitemap, wireframes and content scope", "Responsive design and development", "Testing, launch and handover", "Warranty, maintenance and future rates"], tags: ["#transparent estimate", "#deliverables"] },
        { id: "value", title: "Evaluate cost against commercial value", paragraphs: ["A website that shortens sales conversations, improves lead quality or supports repeatable acquisition can create value long after launch. A cheap site that confuses buyers or cannot be measured can be more expensive in missed opportunities.", "Define the business metrics before choosing a proposal: qualified enquiries, bookings, sales, application starts, distributor requests or reduced support load. Then the website can be judged as an investment with a job, not a decorative expense."], tags: ["#business case", "#conversion"] },
        { id: "budget", title: "How to prepare a realistic website budget", paragraphs: ["Write down the primary audience, offer, required actions, content owner, integrations and deadline. Separate must-have launch requirements from a second phase so the core experience receives enough attention.", "Keep a contingency for discovered requirements and plan ongoing costs such as hosting, domains, licenses, updates, content production and optimisation. A good project leaves the business with a maintainable platform, not only a launch-day file."], bullets: ["Prioritise one measurable business goal", "Collect content and integration requirements early", "Plan phase two instead of overcrowding phase one", "Budget for maintenance and improvement"], tags: ["#budget planning", "#roadmap"] },
      ],
      faq: [
        { question: "Why do website quotes vary so much?", answer: "Providers may be pricing different scopes: a configured template, a custom marketing site or a complex digital product. Compare discovery, content, templates, integrations, testing, SEO, support and ownership — not only the final number." },
        { question: "What ongoing website costs should I expect?", answer: "Typical ongoing costs include hosting, domain renewal, software licenses, maintenance, security updates, backups and content or optimisation work. The exact mix depends on the platform and business needs." },
        { question: "Can a website be built in phases?", answer: "Yes. A well-planned first release can cover the most valuable customer journey and technical foundation, with additional content, languages or functions added later without rebuilding the whole platform." },
      ],
    },
  ],
  ru: [],
  uk: [],
  pl: [],
};

const translatedArticles: Record<Exclude<AppLocale, "en">, BlogArticle[]> = {
  ru: [
    {
      ...common, slug: "why-every-business-needs-a-website", category: "Сайты для бизнеса", title: "Почему каждому бизнесу нужен сайт: полное руководство 2026", shortTitle: "Почему бизнесу нужен собственный сайт", description: "Разбираем, как профессиональный сайт укрепляет доверие, приводит заявки и создаёт собственный канал роста даже при активных соцсетях.", excerpt: "Сайт — не цифровая визитка. Это место, где доверие, поиск, доказательства и конверсия работают вместе и находятся под вашим контролем.", keywords: ["зачем бизнесу сайт", "сайт для малого бизнеса", "преимущества сайта для бизнеса", "профессиональный сайт"], tags: ["#сайт для бизнеса", "#доверие", "#заявки"], accent: "#ccff00", accentSoft: "rgba(204,255,0,0.16)", readingTime: "9 мин",
      intro: ["Клиенты не отделяют компанию от её цифрового образа. До звонка, визита или запроса цены они проверяют, выглядит ли бизнес надёжным, актуальным и понятным в интернете.", "Профессиональный сайт становится точкой принятия решения: объясняет предложение, снимает возражения, подтверждает компетенции и превращает внимание из поиска, рекомендаций, рекламы и соцсетей в измеримые обращения."],
      sections: [
        { id: "owned-channel", title: "Сайт — цифровой канал, который действительно принадлежит вам", paragraphs: ["Соцсети, маркетплейсы и каталоги полезны, но их правила, охваты и форматы меняются без вашего разрешения. На собственном сайте вы управляете сообщением, маршрутом клиента, данными и следующим действием.", "Когда потенциальному клиенту мало короткого поста, страницы услуг, кейсы, контекст цены, FAQ и способы связи работают как единая система, а не конкурируют за внимание внутри чужой платформы."], bullets: ["Постоянная площадка для предложения", "Собственная аналитика и отслеживание конверсий", "Свобода улучшать путь клиента"], tags: ["#собственный канал", "#путь клиента"] },
        { id: "trust", title: "Профессиональная подача снижает риск в глазах клиента", paragraphs: ["Покупатель оценивает не только продукт. Он хочет понимать, ответит ли компания, выполнит ли обещание и останется ли на связи после оплаты. Понятная информация, реальные контакты, прозрачный процесс и последовательный дизайн уменьшают неопределённость.", "Доверие складывается из деталей: релевантных работ, простого языка, политик, отзывов, информации о команде и быстрой мобильной версии. Визуал привлекает, но продают доказательства и ясность."], tags: ["#репутация", "#доказательства"] },
        { id: "search", title: "Поиск создаёт спрос за пределами вашей аудитории", paragraphs: ["Полезный сайт появляется тогда, когда человек активно ищет услугу, товар или решение. В отличие от ленты соцсетей поиск соединяет вашу экспертизу с уже существующим вопросом или намерением купить.", "Сильное SEO начинается с полезных страниц под реальные задачи клиентов. Коммерческие страницы объясняют ценность услуг, а статьи отвечают на ранние вопросы и ведут читателя к подходящему предложению."], bullets: ["Выход на сервисные и локальные запросы", "Ответы на вопросы до разговора с отделом продаж", "Тематический авторитет через связанную систему контента"], tags: ["#SEO", "#органический рост"] },
        { id: "conversion", title: "Понятный маршрут превращает внимание в заявки", paragraphs: ["Трафик не имеет бизнес-ценности, пока посетитель не понимает, что делать дальше. Конверсионный сайт связывает обещание из рекламы, рекомендации или поиска с релевантной страницей, доказательствами и подходящим призывом к действию.", "Задача не в том, чтобы расставить кнопки повсюду. Нужно последовательно убрать вопросы: что вы делаете, для кого, чем отличаетесь, что произойдёт дальше и как начать."], tags: ["#конверсия", "#лидогенерация"] },
        { id: "minimum", title: "Что нужно полезному бизнес-сайту на старте", paragraphs: ["Даже небольшой сайт может быть сильным, если каждая страница выполняет свою работу. Нужны точная главная, отдельные страницы основных услуг, доказательства, раздел о компании и удобный путь к контакту.", "Основа должна быть mobile-first, безопасной, доступной, измеримой и готовой к расширению. Это ценнее большого сайта, заполненного общим текстом, который не нужен клиенту."], bullets: ["Позиционирование и структура услуг", "Быстрая адаптивная версия", "Техническое SEO, аналитика и ясные CTA", "Оригинальные кейсы, процесс и экспертиза"], tags: ["#mobile first", "#техническое SEO"] },
      ],
      faq: [
        { question: "Нужен ли сайт небольшому локальному бизнесу?", answer: "Да. Компактный сайт помогает проверить компанию, понять предложение, найти контакты и совершить действие из поиска или карт. Важно, чтобы информация была точной, а сайт — быстрым и удобным." },
        { question: "Могут ли соцсети заменить сайт?", answer: "Соцсети хорошо создают охват и диалог, но не заменяют собственную площадку. Лучший вариант: соцсети привлекают внимание, а сайт даёт глубину, доказательства, видимость в поиске и конверсию." },
        { question: "Сколько страниц должно быть на сайте компании?", answer: "Универсального числа нет. Создавайте отдельную сильную страницу под каждое важное намерение клиента: главную, ключевые услуги, кейсы, о компании и контакты." },
      ],
    },
    {
      ...common, slug: "seo-website-guide-for-business", category: "SEO-стратегия", title: "SEO для сайта компании: практическое руководство по устойчивому росту", shortTitle: "SEO для сайта бизнеса", description: "Практическое руководство по SEO: поисковый интент, страницы услуг, техническая основа, полезный контент, перелинковка и аналитика.", excerpt: "Сильное SEO объединяет техническое качество, полезный контент и понятное предложение — без гонки за сомнительными быстрыми схемами.", keywords: ["SEO для сайта бизнеса", "продвижение сайта компании", "как вывести сайт в Google", "SEO руководство"], tags: ["#SEO", "#контент", "#Core Web Vitals"], accent: "#8b5cf6", accentSoft: "rgba(139,92,246,0.18)", readingTime: "12 мин",
      intro: ["SEO — не слой, который добавляют после запуска. Видимость сайта формируют структура, язык, скорость, доверие и общая полезность.", "Устойчивая стратегия начинается с вопросов клиентов и коммерческих приоритетов. Она помогает поисковой системе понять сайт, но прежде всего помогает человеку принять уверенное решение."],
      sections: [
        { id: "intent", title: "Начните с намерения пользователя, а не со списка ключей", paragraphs: ["Ключевой запрос полезен только тогда, когда понятна задача за ним. Определение ищут ради обучения, а подрядчика сравнивают по доказательствам, объёму работ и понятному следующему шагу.", "Разделите запросы по этапам выбора: коммерческие страницы создавайте под готовый спрос, а статьи — под вопросы, которые возникают раньше."], bullets: ["Группируйте запросы по проблемам клиента", "Разделяйте информационный и коммерческий интент", "Назначьте одну основную страницу каждому важному намерению"], tags: ["#интент", "#структура сайта"] },
        { id: "service-pages", title: "Создавайте страницы услуг, которые заслуживают позиции", paragraphs: ["Сильная страница услуги — не абзац и форма. Она раскрывает результат, подходящих клиентов, процесс, состав работ, доказательства, возражения и следующий шаг на языке аудитории.", "Не размножайте тонкие страницы с одинаковым обещанием под разные города или ключи. Реальная уникальность полезнее искусственного объёма."], tags: ["#страницы услуг", "#people first"] },
        { id: "technical", title: "Сделайте сайт понятным роботам и удобным людям", paragraphs: ["Поиску нужны стабильные URL, уникальные title, понятные заголовки, доступные внутренние ссылки, canonical, языковые альтернативы и актуальная карта сайта. Посетителю та же структура даёт предсказуемость.", "Скорость — часть опыта. Оптимизируйте крупнейший видимый элемент, убирайте скачки макета и задержки взаимодействия. Проверяйте реальные страницы на реальных устройствах."], bullets: ["Индексируемый серверный контент", "Уникальные метаданные и canonical", "Адаптивные изображения и разумный JavaScript", "Мониторинг Core Web Vitals"], tags: ["#техническое SEO", "#скорость"] },
        { id: "content", title: "Публикуйте контент с опытом, позицией и задачей", paragraphs: ["Рекомендации Google делают акцент на полезном, надёжном контенте для людей. Это означает оригинальный опыт, понятное авторство, точные источники и достаточную глубину, чтобы решить вопрос читателя.", "Хорошая статья естественно ведёт к услуге, но не маскирует рекламу под совет. Покажите компромиссы, логику выбора и следующий шаг."], tags: ["#E-E-A-T", "#полезный контент"] },
        { id: "authority", title: "Укрепляйте тематический авторитет ссылками и доказательствами", paragraphs: ["Связывайте статьи с центральной страницей услуги и возвращайте с услуги на лучшие материалы. Так читатель и поисковый робот понимают, какая страница отвечает за основную коммерческую тему.", "Авторитет растёт через реальные проекты, экспертные материалы, релевантные упоминания и партнёрства. Покупка случайных ссылок не заменяет доверие."], tags: ["#перелинковка", "#авторитет"] },
        { id: "measurement", title: "Измеряйте бизнес-результат, а не только позиции", paragraphs: ["Следите за качественными органическими заявками, вспомогательными конверсиями, поведением на посадочных страницах и видимостью по группам приоритетных запросов. Первое место по ненужной фразе не создаёт продажи.", "Search Console показывает, как страницы находят, а аналитика — что происходит дальше. Обновляйте материал, когда меняется продукт, фактура или выдача, а не просто ради новой даты."], bullets: ["Квалифицированные обращения из поиска", "Конверсия по посадочным страницам", "Видимость по небрендовым темам", "Индексация и Core Web Vitals"], tags: ["#аналитика", "#лиды"] },
      ],
      faq: [
        { question: "Сколько времени занимает SEO-продвижение?", answer: "Технические изменения могут быть замечены быстро, но устойчивый рост обычно формируется месяцами. Срок зависит от конкуренции, истории домена, качества контента, авторитета и регулярности работы." },
        { question: "Можно ли гарантировать первое место в Google?", answer: "Ответственный подрядчик не может гарантировать конкретную органическую позицию. Выдача меняется в зависимости от запроса, географии, устройства, конкурентов и алгоритмов. Можно гарантировать только качественную системную работу и прозрачные метрики." },
        { question: "Нужно ли каждой статье отдельное ключевое слово?", answer: "Каждая статья должна решать конкретную задачу аудитории и раскрывать тему. Поисковый спрос помогает проверить потребность, но не оправдывает точное повторение фраз и создание дублей." },
      ],
    },
    {
      ...common, slug: "landing-page-vs-business-website", category: "Digital-стратегия", title: "Лендинг или сайт компании: что действительно нужно вашему бизнесу", shortTitle: "Лендинг или многостраничный сайт", description: "Сравниваем лендинг и корпоративный сайт по задаче, трафику, SEO, конверсии и стоимости, чтобы выбрать правильный формат.", excerpt: "Лендинг фокусирует одну кампанию. Сайт компании строит широкое присутствие. Выбор начинается с задачи, а не с модного формата.", keywords: ["лендинг или сайт", "лендинг и корпоративный сайт разница", "что выбрать для бизнеса", "одностраничный сайт"], tags: ["#лендинг", "#сайт компании", "#стратегия"], accent: "#22d3ee", accentSoft: "rgba(34,211,238,0.17)", readingTime: "8 мин",
      intro: ["Лендинг и сайт компании могут быть созданы на одной технологии, но решают разные задачи. Первый концентрирует внимание вокруг кампании, второй становится структурированной цифровой базой бизнеса.", "Выбор по тренду почти всегда ведёт к лишним расходам. Смотрите на аудиторию, источник трафика, сложность решения и количество вопросов клиента."],
      sections: [
        { id: "difference", title: "Главное различие — количество задач", paragraphs: ["Лендинг строится вокруг одной аудитории, одного предложения и одного главного действия. Из него убирают навигацию и второстепенные темы, способные отвлечь от кампании.", "Сайт компании обслуживает несколько намерений: познакомиться, сравнить услуги, проверить кейсы, найти информацию и связаться. Архитектура помогает каждому выбрать свой путь."], tags: ["#одна цель", "#архитектура"] },
        { id: "landing", title: "Выбирайте лендинг для сфокусированного привлечения", paragraphs: ["Лендинг особенно эффективен, когда трафик приходит с понятным контекстом: из Google Ads, соцсетей, рассылки или запуска. Обещание рекламы продолжается доказательствами и действием без лишних переходов.", "Формат подходит для одной услуги, события, лид-магнита, теста рынка или ограниченной кампании. Но ему нужны конкретное предложение и источник трафика."], bullets: ["Одно предложение и одна конверсия", "Сообщение под конкретную кампанию", "Быстрое тестирование позиционирования и CTA"], tags: ["#реклама", "#конверсия"] },
        { id: "website", title: "Выбирайте сайт для доверия и органического роста", paragraphs: ["Многостраничный сайт сильнее, когда клиенту нужно понять несколько услуг, оценить компанию и вернуться на разных этапах долгого выбора.", "Он поддерживает SEO: каждая важная тема получает отдельную страницу, а статьи, кейсы и экспертиза образуют связанную систему."], bullets: ["Несколько услуг или аудиторий", "Поисковая видимость по разным темам", "Длинный цикл сделки с высоким требованием к доверию"], tags: ["#авторитет", "#органика"] },
        { id: "both", title: "Для многих компаний правильный ответ — оба формата", paragraphs: ["Основной сайт формирует доверие и раскрывает предложение, а отдельные лендинги поддерживают рекламные кампании. Они используют общий бренд, аналитику и доказательства, но сохраняют отдельный фокус.", "Так платный трафик не попадает на слишком общую главную, а один лендинг не вынужден отвечать на все вопросы о компании."], tags: ["#система кампаний", "#аналитика"] },
        { id: "decision", title: "Используйте простую схему выбора", paragraphs: ["Если у вас одно предложение, одна аудитория и один источник трафика — начните с лендинга. Если услуг несколько, важен долгосрочный спрос из поиска и широкая экспертиза — нужен сайт компании.", "Если хороший сайт уже существует, но реклама конвертирует слабо, добавьте сфокусированные посадочные страницы вместо перестройки всего без данных."], bullets: ["Какое действие должен совершить посетитель?", "Откуда придёт трафик?", "Сколько доказательств нужно до контакта?", "Сколько разных услуг должны находиться в поиске?"], tags: ["#бриф", "#бизнес-цель"] },
      ],
      faq: [
        { question: "Может ли лендинг продвигаться в Google?", answer: "Да, но сфокусированная рекламная страница часто раскрывает меньше тем и имеет меньше внутренних связей. Для долгосрочной видимости по множеству запросов многостраничная архитектура обычно гибче." },
        { question: "Одностраничный сайт и лендинг — это одно?", answer: "Не всегда. Одностраничный сайт может сжать информацию о компании и услугах в длинную страницу, а настоящий лендинг обычно связан с одной аудиторией, источником и конверсией." },
        { question: "Что дешевле?", answer: "У сфокусированного лендинга обычно меньше объём, но стоимость зависит от стратегии, контента, интеграций и дизайна. Сравнивать нужно не только цену, а соответствие бизнес-задаче." },
      ],
    },
    {
      ...common, slug: "how-much-does-a-business-website-cost", category: "Бюджет проекта", title: "Сколько стоит сайт для бизнеса: понятное руководство по бюджету", shortTitle: "Сколько стоит сайт для бизнеса", description: "Что формирует стоимость сайта: стратегия, страницы, контент, дизайн, CMS, интеграции, SEO, поддержка и долгосрочная ценность.", excerpt: "Цена сайта зависит от объёма, рисков и бизнес-ценности. Разбираем бюджет и сравниваем предложения без скрытых пробелов.", keywords: ["сколько стоит сайт", "стоимость сайта для бизнеса", "цена разработки сайта", "заказать сайт цена"], tags: ["#стоимость сайта", "#объём проекта", "#ROI"], accent: "#f472b6", accentSoft: "rgba(244,114,182,0.17)", readingTime: "10 мин",
      intro: ["Честный ответ на вопрос о цене начинается с другого вопроса: что сайт должен дать бизнесу? Визитка на пять страниц и мультиязычная платформа продаж могут выглядеть похоже на скриншоте, но требуют совершенно разной работы.", "Полезная смета отдельно показывает стратегию, контент, дизайн, разработку, интеграции, тестирование и поддержку. Так предложения можно сравнить, а проект защищён от дорогих предположений."],
      sections: [
        { id: "drivers", title: "Что сильнее всего меняет стоимость", paragraphs: ["Количество страниц важно, но сложность важнее. Нестандартная навигация, личные кабинеты, каталоги, калькуляторы, формы, CRM, языки и перенос контента увеличивают объём.", "Глубина исследования тоже влияет на цену. Анализ, позиционирование и архитектура снижают риск сделать не то, а их отсутствие лишь переносит расходы в поздние переделки."], bullets: ["Количество уникальных шаблонов страниц", "Ответственность за контент и переводы", "Функции и внешние интеграции", "Уровень дизайна и анимации", "SEO, доступность, аналитика и compliance"], tags: ["#объём", "#сложность"] },
        { id: "models", title: "Шаблон, индивидуальный дизайн или цифровой продукт", paragraphs: ["Шаблон подходит для простой локальной задачи со стандартным контентом. Он уменьшает стартовые затраты, но гибкость, отличие от конкурентов и скорость зависят от выбранной системы.", "Индивидуальный сайт строится вокруг бренда, предложения и пути клиента. E-commerce и веб-приложения добавляют данные, роли, платежи и операционные интеграции — это уже цифровые продукты."], tags: ["#шаблон", "#custom", "#веб-продукт"] },
        { id: "proposal", title: "Что должно быть в профессиональном предложении", paragraphs: ["Хорошее предложение описывает результаты, состав работ, ответственность сторон, правила правок, технические допущения и критерии запуска. Должно быть ясно, кто пишет текст, даёт медиа, настраивает аналитику и поддерживает систему.", "Уточняйте не только включённое, но и исключённое. Низкая стартовая цена быстро растёт, если мобильный дизайн, заполнение CMS, редиректы, cookie consent, тесты и обучение оказываются сюрпризом."], bullets: ["Исследование и план", "Структура, прототипы и контент", "Адаптивный дизайн и разработка", "Тестирование, запуск и передача", "Гарантия, поддержка и будущие ставки"], tags: ["#прозрачная смета", "#результаты"] },
        { id: "value", title: "Сравнивайте цену с коммерческой ценностью", paragraphs: ["Сайт, который сокращает продажи, повышает качество лидов и создаёт повторяемое привлечение, работает долго после запуска. Дешёвый сайт, который путает клиентов и не измеряется, дороже из-за упущенных возможностей.", "Определите метрики заранее: качественные заявки, бронирования, продажи, запросы дилеров или снижение нагрузки на поддержку. Тогда сайт становится инвестиционным инструментом, а не украшением."], tags: ["#бизнес-кейс", "#конверсия"] },
        { id: "budget", title: "Как подготовить реалистичный бюджет", paragraphs: ["Опишите основную аудиторию, предложение, нужные действия, владельца контента, интеграции и срок. Разделите обязательное для запуска и второй этап, чтобы не ослабить главную часть.", "Оставьте резерв на найденные требования и запланируйте регулярные расходы: хостинг, домен, лицензии, обновления, контент и оптимизацию. Хороший проект заканчивается управляемой платформой, а не только файлом в день запуска."], bullets: ["Одна измеримая бизнес-цель", "Ранний сбор контента и интеграций", "Второй этап вместо перегруженного первого", "Бюджет на поддержку и развитие"], tags: ["#бюджет", "#roadmap"] },
      ],
      faq: [
        { question: "Почему цены на разработку так отличаются?", answer: "Подрядчики могут считать разные продукты: настроенный шаблон, индивидуальный маркетинговый сайт или сложную платформу. Сравнивайте исследование, контент, интеграции, тесты, SEO, поддержку и права, а не только итоговую цифру." },
        { question: "Какие постоянные расходы бывают у сайта?", answer: "Обычно это хостинг, домен, лицензии, обслуживание, безопасность, резервные копии, контент и оптимизация. Точный набор зависит от платформы и задач бизнеса." },
        { question: "Можно ли разрабатывать сайт этапами?", answer: "Да. Сильный первый релиз закрывает самый ценный путь клиента и техническую основу, а дополнительный контент, языки и функции добавляются позже без полной перестройки." },
      ],
    },
  ],
  uk: [],
  pl: [],
};

translatedArticles.uk = [
  {
    ...common, slug: "why-every-business-needs-a-website", category: "Сайти для бізнесу", title: "Чому кожному бізнесу потрібен сайт: повний посібник 2026", shortTitle: "Чому бізнесу потрібен власний сайт", description: "Пояснюємо, як професійний сайт зміцнює довіру, приводить заявки та створює власний канал зростання навіть за активних соцмереж.", excerpt: "Сайт — не цифрова візитівка. Це місце, де довіра, пошук, докази й конверсія працюють разом і перебувають під вашим контролем.", keywords: ["навіщо бізнесу сайт", "сайт для малого бізнесу", "переваги сайту для бізнесу", "професійний сайт"], tags: ["#сайт для бізнесу", "#довіра", "#заявки"], accent: "#ccff00", accentSoft: "rgba(204,255,0,0.16)", readingTime: "9 хв",
    intro: ["Клієнти не відокремлюють компанію від її цифрового образу. До дзвінка, візиту чи запиту ціни вони перевіряють, чи виглядає бізнес надійним, актуальним і зрозумілим в інтернеті.", "Професійний сайт стає точкою прийняття рішення: пояснює пропозицію, знімає заперечення, підтверджує компетентність і перетворює увагу з пошуку, рекомендацій, реклами та соцмереж на вимірювані звернення."],
    sections: [
      { id: "owned-channel", title: "Сайт — цифровий канал, який справді належить вам", paragraphs: ["Соцмережі, маркетплейси й каталоги корисні, але їхні правила, охоплення та формати змінюються без вашого дозволу. На власному сайті ви керуєте повідомленням, маршрутом клієнта, даними й наступною дією.", "Коли потенційному клієнту замало короткого допису, сторінки послуг, кейси, контекст ціни, FAQ і способи зв’язку працюють як єдина система, а не змагаються за увагу всередині чужої платформи."], bullets: ["Постійний майданчик для пропозиції", "Власна аналітика та відстеження конверсій", "Свобода покращувати шлях клієнта"], tags: ["#власний канал", "#шлях клієнта"] },
      { id: "trust", title: "Професійна подача зменшує ризик в очах клієнта", paragraphs: ["Покупець оцінює не лише продукт. Він хоче розуміти, чи відповість компанія, чи виконає обіцянку та чи залишиться на зв’язку після оплати. Зрозуміла інформація, реальні контакти, прозорий процес і послідовний дизайн зменшують невизначеність.", "Довіра складається з деталей: релевантних робіт, простої мови, політик, відгуків, інформації про команду та швидкої мобільної версії. Візуал привертає увагу, але продають докази й ясність."], tags: ["#репутація", "#докази"] },
      { id: "search", title: "Пошук створює попит за межами вашої аудиторії", paragraphs: ["Корисний сайт з’являється тоді, коли людина активно шукає послугу, товар або рішення. На відміну від стрічки соцмереж, пошук поєднує вашу експертизу з уже наявним запитанням чи наміром купити.", "Сильне SEO починається з корисних сторінок під реальні завдання клієнтів. Комерційні сторінки пояснюють цінність послуг, а статті відповідають на ранні запитання та ведуть читача до доречної пропозиції."], bullets: ["Вихід на сервісні й локальні запити", "Відповіді до розмови з відділом продажів", "Тематичний авторитет через пов’язаний контент"], tags: ["#SEO", "#органічне зростання"] },
      { id: "conversion", title: "Зрозумілий маршрут перетворює увагу на заявки", paragraphs: ["Трафік не має бізнес-цінності, доки відвідувач не розуміє, що робити далі. Конверсійний сайт поєднує обіцянку з реклами, рекомендації чи пошуку з релевантною сторінкою, доказами й доречним закликом до дії.", "Завдання не в тому, щоб розставити кнопки всюди. Потрібно послідовно прибрати запитання: що ви робите, для кого, чим відрізняєтеся, що буде далі та як розпочати."], tags: ["#конверсія", "#лідогенерація"] },
      { id: "minimum", title: "Що потрібно корисному бізнес-сайту на старті", paragraphs: ["Навіть невеликий сайт може бути сильним, якщо кожна сторінка виконує свою роботу. Потрібні точна головна, окремі сторінки основних послуг, докази, розділ про компанію та зручний шлях до контакту.", "Основа має бути mobile-first, безпечною, доступною, вимірюваною й готовою до розширення. Це цінніше за великий сайт із загальними текстами, яких не потребує клієнт."], bullets: ["Позиціювання та структура послуг", "Швидка адаптивна версія", "Технічне SEO, аналітика й чіткі CTA", "Оригінальні кейси, процес та експертиза"], tags: ["#mobile first", "#технічне SEO"] },
    ],
    faq: [
      { question: "Чи потрібен сайт невеликому локальному бізнесу?", answer: "Так. Компактний сайт допомагає перевірити компанію, зрозуміти пропозицію, знайти контакти та виконати дію з пошуку або карт. Важливо, щоб інформація була точною, а сайт — швидким і зручним." },
      { question: "Чи можуть соцмережі замінити сайт?", answer: "Соцмережі добре створюють охоплення й діалог, але не замінюють власний майданчик. Найкраща модель: соцмережі привертають увагу, а сайт дає глибину, докази, видимість у пошуку та конверсію." },
      { question: "Скільки сторінок має бути на сайті компанії?", answer: "Універсальної кількості немає. Створюйте окрему сильну сторінку під кожен важливий намір клієнта: головну, ключові послуги, кейси, про компанію та контакти." },
    ],
  },
  {
    ...common, slug: "seo-website-guide-for-business", category: "SEO-стратегія", title: "SEO для сайту компанії: практичний посібник зі сталого зростання", shortTitle: "SEO для сайту бізнесу", description: "Практичний посібник із SEO: пошуковий намір, сторінки послуг, технічна основа, корисний контент, внутрішні посилання й аналітика.", excerpt: "Сильне SEO поєднує технічну якість, корисний контент і зрозумілу пропозицію — без гонитви за сумнівними швидкими схемами.", keywords: ["SEO для сайту бізнесу", "просування сайту компанії", "як вивести сайт у Google", "SEO посібник"], tags: ["#SEO", "#контент", "#Core Web Vitals"], accent: "#8b5cf6", accentSoft: "rgba(139,92,246,0.18)", readingTime: "12 хв",
    intro: ["SEO — не шар, який додають після запуску. Видимість сайту формують структура, мова, швидкість, довіра та загальна корисність.", "Стала стратегія починається із запитань клієнтів і комерційних пріоритетів. Вона допомагає пошуковій системі зрозуміти сайт, але насамперед допомагає людині прийняти впевнене рішення."],
    sections: [
      { id: "intent", title: "Почніть із наміру користувача, а не зі списку ключів", paragraphs: ["Ключовий запит корисний лише тоді, коли зрозуміле завдання за ним. Визначення шукають заради навчання, а підрядника порівнюють за доказами, обсягом робіт і зрозумілим наступним кроком.", "Розділіть запити за етапами вибору: комерційні сторінки створюйте під готовий попит, а статті — під запитання, що виникають раніше."], bullets: ["Групуйте запити за проблемами клієнта", "Розділяйте інформаційний і комерційний намір", "Призначте одну основну сторінку кожному важливому наміру"], tags: ["#пошуковий намір", "#структура сайту"] },
      { id: "service-pages", title: "Створюйте сторінки послуг, які заслуговують на позиції", paragraphs: ["Сильна сторінка послуги — не абзац і форма. Вона розкриває результат, відповідних клієнтів, процес, склад робіт, докази, заперечення та наступний крок мовою аудиторії.", "Не множте тонкі сторінки з однаковою обіцянкою під різні міста чи ключі. Справжня унікальність корисніша за штучний обсяг."], tags: ["#сторінки послуг", "#people first"] },
      { id: "technical", title: "Зробіть сайт зрозумілим роботам і зручним людям", paragraphs: ["Пошуку потрібні стабільні URL, унікальні title, зрозумілі заголовки, доступні внутрішні посилання, canonical, мовні альтернативи й актуальна карта сайту. Відвідувачу та сама структура дає передбачуваність.", "Швидкість — частина досвіду. Оптимізуйте найбільший видимий елемент, прибирайте стрибки макета та затримки взаємодії. Перевіряйте реальні сторінки на реальних пристроях."], bullets: ["Індексований серверний контент", "Унікальні метадані та canonical", "Адаптивні зображення й розумний JavaScript", "Моніторинг Core Web Vitals"], tags: ["#технічне SEO", "#швидкість"] },
      { id: "content", title: "Публікуйте контент із досвідом, позицією та завданням", paragraphs: ["Рекомендації Google наголошують на корисному, надійному контенті для людей. Це означає оригінальний досвід, зрозуміле авторство, точні джерела й достатню глибину, щоб вирішити питання читача.", "Хороша стаття природно веде до послуги, але не маскує рекламу під пораду. Покажіть компроміси, логіку вибору та наступний крок."], tags: ["#E-E-A-T", "#корисний контент"] },
      { id: "authority", title: "Зміцнюйте тематичний авторитет посиланнями й доказами", paragraphs: ["Пов’язуйте статті з центральною сторінкою послуги та повертайте з послуги до найкращих матеріалів. Так читач і пошуковий робот розуміють, яка сторінка відповідає за головну комерційну тему.", "Авторитет зростає через реальні проєкти, експертні матеріали, релевантні згадки та партнерства. Купівля випадкових посилань не замінює довіру."], tags: ["#внутрішні посилання", "#авторитет"] },
      { id: "measurement", title: "Вимірюйте бізнес-результат, а не лише позиції", paragraphs: ["Стежте за якісними органічними заявками, допоміжними конверсіями, поведінкою на посадкових сторінках і видимістю за групами пріоритетних запитів. Перше місце за непотрібною фразою не створює продажів.", "Search Console показує, як сторінки знаходять, а аналітика — що відбувається далі. Оновлюйте матеріал, коли змінюється продукт, факти чи видача, а не просто заради нової дати."], bullets: ["Кваліфіковані звернення з пошуку", "Конверсія посадкових сторінок", "Видимість за небрендовими темами", "Індексація та Core Web Vitals"], tags: ["#аналітика", "#ліди"] },
    ],
    faq: [
      { question: "Скільки часу займає SEO-просування?", answer: "Технічні зміни можуть бути помічені швидко, але стале зростання зазвичай формується місяцями. Термін залежить від конкуренції, історії домену, якості контенту, авторитету й регулярності роботи." },
      { question: "Чи можна гарантувати перше місце в Google?", answer: "Відповідальний підрядник не може гарантувати конкретну органічну позицію. Видача змінюється залежно від запиту, географії, пристрою, конкурентів та алгоритмів. Можна гарантувати якісну системну роботу й прозорі метрики." },
      { question: "Чи потрібне кожній статті окреме ключове слово?", answer: "Кожна стаття має розв’язувати конкретне завдання аудиторії й розкривати тему. Пошуковий попит допомагає перевірити потребу, але не виправдовує точне повторення фраз і створення дублів." },
    ],
  },
  {
    ...common, slug: "landing-page-vs-business-website", category: "Digital-стратегія", title: "Лендинг чи сайт компанії: що насправді потрібно вашому бізнесу", shortTitle: "Лендинг чи багатосторінковий сайт", description: "Порівнюємо лендинг і сайт компанії за завданням, трафіком, SEO, конверсією та вартістю, щоб обрати правильний формат.", excerpt: "Лендинг фокусує одну кампанію. Сайт компанії будує ширшу присутність. Вибір починається із завдання, а не з модного формату.", keywords: ["лендинг чи сайт", "лендинг і корпоративний сайт різниця", "що обрати для бізнесу", "односторінковий сайт"], tags: ["#лендинг", "#сайт компанії", "#стратегія"], accent: "#22d3ee", accentSoft: "rgba(34,211,238,0.17)", readingTime: "8 хв",
    intro: ["Лендинг і сайт компанії можуть бути створені на одній технології, але розв’язують різні завдання. Перший концентрує увагу навколо кампанії, другий стає структурованою цифровою базою бізнесу.", "Вибір за трендом майже завжди веде до зайвих витрат. Дивіться на аудиторію, джерело трафіку, складність рішення та кількість запитань клієнта."],
    sections: [
      { id: "difference", title: "Головна різниця — кількість завдань", paragraphs: ["Лендинг будується навколо однієї аудиторії, однієї пропозиції та однієї головної дії. З нього прибирають навігацію й другорядні теми, здатні відвернути увагу від кампанії.", "Сайт компанії обслуговує кілька намірів: познайомитися, порівняти послуги, перевірити кейси, знайти інформацію та зв’язатися. Архітектура допомагає кожному обрати свій шлях."], tags: ["#одна ціль", "#архітектура"] },
      { id: "landing", title: "Обирайте лендинг для сфокусованого залучення", paragraphs: ["Лендинг особливо ефективний, коли трафік приходить зі зрозумілим контекстом: із Google Ads, соцмереж, розсилки чи запуску. Обіцянка реклами продовжується доказами та дією без зайвих переходів.", "Формат підходить для однієї послуги, події, лід-магніту, тесту ринку чи обмеженої кампанії. Але йому потрібні конкретна пропозиція та джерело трафіку."], bullets: ["Одна пропозиція й одна конверсія", "Повідомлення під конкретну кампанію", "Швидке тестування позиціювання та CTA"], tags: ["#реклама", "#конверсія"] },
      { id: "website", title: "Обирайте сайт для довіри й органічного зростання", paragraphs: ["Багатосторінковий сайт сильніший, коли клієнту потрібно зрозуміти кілька послуг, оцінити компанію та повернутися на різних етапах тривалого вибору.", "Він підтримує SEO: кожна важлива тема отримує окрему сторінку, а статті, кейси й експертиза утворюють пов’язану систему."], bullets: ["Кілька послуг або аудиторій", "Пошукова видимість за різними темами", "Довгий цикл угоди з високою потребою в довірі"], tags: ["#авторитет", "#органіка"] },
      { id: "both", title: "Для багатьох компаній правильна відповідь — обидва формати", paragraphs: ["Основний сайт формує довіру й розкриває пропозицію, а окремі лендинги підтримують рекламні кампанії. Вони використовують спільний бренд, аналітику й докази, але зберігають окремий фокус.", "Так платний трафік не потрапляє на надто загальну головну, а один лендинг не мусить відповідати на всі запитання про компанію."], tags: ["#система кампаній", "#аналітика"] },
      { id: "decision", title: "Скористайтеся простою схемою вибору", paragraphs: ["Якщо у вас одна пропозиція, одна аудиторія й одне джерело трафіку — почніть із лендингу. Якщо послуг кілька, важливий довгостроковий попит із пошуку та широка експертиза — потрібен сайт компанії.", "Якщо хороший сайт уже існує, але реклама конвертує слабко, додайте сфокусовані посадкові сторінки замість перебудови всього без даних."], bullets: ["Яку дію має виконати відвідувач?", "Звідки прийде трафік?", "Скільки доказів потрібно до контакту?", "Скільки різних послуг мають знаходитися в пошуку?"], tags: ["#бриф", "#бізнес-ціль"] },
    ],
    faq: [
      { question: "Чи може лендинг просуватися в Google?", answer: "Так, але сфокусована рекламна сторінка часто розкриває менше тем і має менше внутрішніх зв’язків. Для довгострокової видимості за багатьма запитами багатосторінкова архітектура зазвичай гнучкіша." },
      { question: "Односторінковий сайт і лендинг — це те саме?", answer: "Не завжди. Односторінковий сайт може стиснути інформацію про компанію та послуги в довгу сторінку, а справжній лендинг зазвичай пов’язаний з однією аудиторією, джерелом і конверсією." },
      { question: "Що дешевше?", answer: "Сфокусований лендинг зазвичай має менший обсяг, але вартість залежить від стратегії, контенту, інтеграцій і дизайну. Порівнювати слід не лише ціну, а відповідність бізнес-завданню." },
    ],
  },
  {
    ...common, slug: "how-much-does-a-business-website-cost", category: "Бюджет проєкту", title: "Скільки коштує сайт для бізнесу: зрозумілий посібник із бюджету", shortTitle: "Скільки коштує сайт для бізнесу", description: "Що формує вартість сайту: стратегія, сторінки, контент, дизайн, CMS, інтеграції, SEO, підтримка та довгострокова цінність.", excerpt: "Ціна сайту залежить від обсягу, ризиків і бізнес-цінності. Розбираємо бюджет і порівнюємо пропозиції без прихованих прогалин.", keywords: ["скільки коштує сайт", "вартість сайту для бізнесу", "ціна розробки сайту", "замовити сайт ціна"], tags: ["#вартість сайту", "#обсяг проєкту", "#ROI"], accent: "#f472b6", accentSoft: "rgba(244,114,182,0.17)", readingTime: "10 хв",
    intro: ["Чесна відповідь на запитання про ціну починається з іншого запитання: що сайт має дати бізнесу? Візитівка на п’ять сторінок і мультимовна платформа продажів можуть виглядати схоже на скриншоті, але потребують зовсім різної роботи.", "Корисний кошторис окремо показує стратегію, контент, дизайн, розробку, інтеграції, тестування й підтримку. Так пропозиції можна порівняти, а проєкт захищений від дорогих припущень."],
    sections: [
      { id: "drivers", title: "Що найбільше змінює вартість", paragraphs: ["Кількість сторінок важлива, але складність важливіша. Нестандартна навігація, особисті кабінети, каталоги, калькулятори, форми, CRM, мови й перенесення контенту збільшують обсяг.", "Глибина дослідження також впливає на ціну. Аналіз, позиціювання й архітектура зменшують ризик зробити не те, а їхня відсутність лише переносить витрати в пізні переробки."], bullets: ["Кількість унікальних шаблонів сторінок", "Відповідальність за контент і переклади", "Функції та зовнішні інтеграції", "Рівень дизайну й анімації", "SEO, доступність, аналітика й compliance"], tags: ["#обсяг", "#складність"] },
      { id: "models", title: "Шаблон, індивідуальний дизайн чи цифровий продукт", paragraphs: ["Шаблон підходить для простого локального завдання зі стандартним контентом. Він зменшує стартові витрати, але гнучкість, відмінність від конкурентів і швидкість залежать від обраної системи.", "Індивідуальний сайт будується навколо бренду, пропозиції та шляху клієнта. E-commerce і вебзастосунки додають дані, ролі, платежі й операційні інтеграції — це вже цифрові продукти."], tags: ["#шаблон", "#custom", "#вебпродукт"] },
      { id: "proposal", title: "Що має бути в професійній пропозиції", paragraphs: ["Хороша пропозиція описує результати, склад робіт, відповідальність сторін, правила правок, технічні припущення та критерії запуску. Має бути зрозуміло, хто пише текст, надає медіа, налаштовує аналітику й підтримує систему.", "Уточнюйте не лише включене, а й виключене. Низька стартова ціна швидко зростає, якщо мобільний дизайн, заповнення CMS, редиректи, cookie consent, тести й навчання стають сюрпризом."], bullets: ["Дослідження й план", "Структура, прототипи та контент", "Адаптивний дизайн і розробка", "Тестування, запуск і передача", "Гарантія, підтримка й майбутні ставки"], tags: ["#прозорий кошторис", "#результати"] },
      { id: "value", title: "Порівнюйте ціну з комерційною цінністю", paragraphs: ["Сайт, який скорочує продажі, підвищує якість лідів і створює повторюване залучення, працює довго після запуску. Дешевий сайт, який плутає клієнтів і не вимірюється, дорожчий через втрачені можливості.", "Визначте метрики заздалегідь: якісні заявки, бронювання, продажі, запити дилерів або зниження навантаження на підтримку. Тоді сайт стає інвестиційним інструментом, а не прикрасою."], tags: ["#бізнес-кейс", "#конверсія"] },
      { id: "budget", title: "Як підготувати реалістичний бюджет", paragraphs: ["Опишіть основну аудиторію, пропозицію, потрібні дії, власника контенту, інтеграції та термін. Розділіть обов’язкове для запуску й другий етап, щоб не послабити головну частину.", "Залиште резерв на знайдені вимоги й заплануйте регулярні витрати: хостинг, домен, ліцензії, оновлення, контент та оптимізацію. Хороший проєкт завершується керованою платформою, а не лише файлом у день запуску."], bullets: ["Одна вимірювана бізнес-ціль", "Ранній збір контенту й інтеграцій", "Другий етап замість перевантаженого першого", "Бюджет на підтримку й розвиток"], tags: ["#бюджет", "#roadmap"] },
    ],
    faq: [
      { question: "Чому ціни на розробку так відрізняються?", answer: "Підрядники можуть рахувати різні продукти: налаштований шаблон, індивідуальний маркетинговий сайт або складну платформу. Порівнюйте дослідження, контент, інтеграції, тести, SEO, підтримку й права, а не лише підсумкову цифру." },
      { question: "Які постійні витрати має сайт?", answer: "Зазвичай це хостинг, домен, ліцензії, обслуговування, безпека, резервні копії, контент та оптимізація. Точний набір залежить від платформи й завдань бізнесу." },
      { question: "Чи можна розробляти сайт етапами?", answer: "Так. Сильний перший реліз закриває найцінніший шлях клієнта й технічну основу, а додатковий контент, мови та функції додаються пізніше без повної перебудови." },
    ],
  },
];

translatedArticles.pl = [
  {
    ...common, slug: "why-every-business-needs-a-website", category: "Strony dla firm", title: "Dlaczego każda firma potrzebuje strony internetowej — poradnik 2026", shortTitle: "Dlaczego firma potrzebuje własnej strony", description: "Sprawdź, jak profesjonalna strona buduje zaufanie, pozyskuje zapytania i tworzy własny kanał wzrostu, nawet gdy social media już działają.", excerpt: "Strona nie jest cyfrową wizytówką. To miejsce, w którym zaufanie, wyszukiwarka, dowody i konwersja pracują razem — pod kontrolą firmy.", keywords: ["dlaczego firma potrzebuje strony", "strona dla małej firmy", "korzyści strony internetowej", "profesjonalna strona firmowa"], tags: ["#strona firmowa", "#zaufanie", "#lead generation"], accent: "#ccff00", accentSoft: "rgba(204,255,0,0.16)", readingTime: "9 min",
    intro: ["Klienci nie oddzielają firmy od jej obecności cyfrowej. Zanim zadzwonią, odwiedzą lokal lub poproszą o ofertę, sprawdzają, czy biznes wygląda wiarygodnie, aktualnie i zrozumiale w internecie.", "Profesjonalna strona daje tej decyzji bezpieczne miejsce. Wyjaśnia ofertę, odpowiada na obiekcje, pokazuje doświadczenie i zamienia uwagę z wyszukiwarki, poleceń, reklam oraz social mediów w mierzalne zapytania."],
    sections: [
      { id: "owned-channel", title: "Strona to kanał cyfrowy, który naprawdę należy do firmy", paragraphs: ["Profile społecznościowe, marketplace’y i katalogi są przydatne, lecz ich zasady, zasięg i format mogą zmienić się bez Twojej zgody. Na własnej stronie kontrolujesz przekaz, ścieżkę klienta, dane i następny krok.", "Gdy krótki post nie wystarcza, strony usług, realizacje, kontekst ceny, FAQ i kontakt mogą działać jako jeden system zamiast walczyć o uwagę na cudzej platformie."], bullets: ["Stałe miejsce dla oferty", "Własna analityka i pomiar konwersji", "Swoboda ulepszania ścieżki klienta"], tags: ["#owned media", "#customer journey"] },
      { id: "trust", title: "Profesjonalna prezentacja zmniejsza ryzyko w oczach klienta", paragraphs: ["Kupujący ocenia nie tylko produkt. Chce wiedzieć, czy firma odpowie, dowiezie obietnicę i będzie dostępna po płatności. Jasne informacje, prawdziwe dane kontaktowe, przejrzysty proces i spójny wygląd zmniejszają niepewność.", "Zaufanie budują szczegóły: właściwe realizacje, prosty język, polityki, opinie, zespół i szybka wersja mobilna. Atrakcyjny wygląd przyciąga, ale sprzedają dowody i jasność."], tags: ["#wiarygodność", "#dowody"] },
      { id: "search", title: "Widoczność w wyszukiwarce dociera poza obecną publiczność", paragraphs: ["Pomocna strona może pojawić się wtedy, gdy potencjalny klient aktywnie szuka usługi, produktu lub rozwiązania. W odróżnieniu od feedu wyszukiwarka łączy Twoją wiedzę z istniejącym pytaniem albo intencją zakupu.", "Dobre SEO zaczyna się od przydatnych stron odpowiadających na realne potrzeby. Strony usług wyjaśniają wartość, a artykuły rozwiązują wcześniejsze pytania i naturalnie kierują do odpowiedniej oferty."], bullets: ["Widoczność na zapytania usługowe i lokalne", "Odpowiedzi jeszcze przed rozmową sprzedażową", "Autorytet tematyczny dzięki połączonym treściom"], tags: ["#SEO", "#wzrost organiczny"] },
      { id: "conversion", title: "Jedna czytelna ścieżka zamienia uwagę w zapytania", paragraphs: ["Ruch nie ma wartości biznesowej, dopóki odwiedzający nie wie, co zrobić dalej. Strona nastawiona na konwersję łączy obietnicę z reklamy, polecenia lub wyników wyszukiwania z dowodami i właściwym wezwaniem do działania.", "Nie chodzi o umieszczenie przycisków wszędzie. Trzeba usunąć niepewność w odpowiedniej kolejności: co robicie, dla kogo, czym się różnicie, co wydarzy się dalej i jak zacząć."], tags: ["#konwersja", "#pozyskiwanie leadów"] },
      { id: "minimum", title: "Czego użyteczna strona potrzebuje od pierwszego dnia", paragraphs: ["Niewielka strona może być skuteczna, jeśli każda podstrona ma zadanie. Zacznij od precyzyjnej strony głównej, osobnych stron kluczowych usług, dowodów, sekcji o firmie i prostego kontaktu.", "Fundament powinien być mobile-first, bezpieczny, dostępny, mierzalny i gotowy na rozwój. To cenniejsze niż duży serwis wypełniony ogólnymi tekstami."], bullets: ["Jasne pozycjonowanie i architektura usług", "Szybkie doświadczenie responsywne", "Techniczne SEO, analityka i czytelne CTA", "Oryginalne realizacje, proces i wiedza"], tags: ["#mobile first", "#technical SEO"] },
    ],
    faq: [
      { question: "Czy mała lokalna firma naprawdę potrzebuje strony?", answer: "Tak. Skupiona strona pomaga lokalnym klientom zweryfikować firmę, zrozumieć ofertę, znaleźć kontakt i wykonać działanie z wyszukiwarki lub map. Może być kompaktowa, ale musi być aktualna, szybka i wygodna." },
      { question: "Czy social media wystarczą zamiast strony?", answer: "Social media są kanałem odkrywania i rozmowy, a nie pełnym zamiennikiem własnej strony. Najlepszy układ wykorzystuje je do budowania uwagi, a stronę do pogłębienia informacji, pokazania dowodów, SEO i konwersji." },
      { question: "Ile podstron powinna mieć strona firmowa?", answer: "Nie ma jednej liczby. Przygotuj mocną stronę dla każdej ważnej intencji: główną, kluczowe usługi, realizacje, o firmie i kontakt." },
    ],
  },
  {
    ...common, slug: "seo-website-guide-for-business", category: "Strategia SEO", title: "SEO strony firmowej: praktyczny przewodnik po trwałej widoczności", shortTitle: "SEO strony firmowej", description: "Praktyczny przewodnik po SEO: intencja wyszukiwania, strony usług, technikalia, pomocne treści, linkowanie i analityka.", excerpt: "Dobre SEO łączy jakość techniczną, pomocne treści i jasną ofertę. Tak buduje się system bez gonienia za skrótami.", keywords: ["SEO strony firmowej", "pozycjonowanie strony firmy", "jak wypozycjonować stronę", "poradnik SEO"], tags: ["#SEO", "#content strategy", "#Core Web Vitals"], accent: "#8b5cf6", accentSoft: "rgba(139,92,246,0.18)", readingTime: "12 min",
    intro: ["SEO nie jest osobną warstwą dodawaną po uruchomieniu. Widoczność kształtują struktura, język, szybkość, wiarygodność i użyteczność całej strony.", "Trwała strategia zaczyna się od pytań klientów i priorytetów handlowych. Pomaga wyszukiwarce zrozumieć serwis, ale jej pierwszym zadaniem jest pomoc człowiekowi w podjęciu pewnej decyzji."],
    sections: [
      { id: "intent", title: "Zacznij od intencji, nie od listy słów kluczowych", paragraphs: ["Fraza jest użyteczna tylko wtedy, gdy rozumiesz zadanie, które za nią stoi. Osoba szukająca definicji potrzebuje wiedzy; osoba porównująca wykonawców — dowodów, zakresu i jasnego kolejnego kroku.", "Przypisz zapytania do etapów decyzji. Twórz komercyjne strony usług dla wysokiej intencji i wspierające poradniki dla pytań pojawiających się wcześniej."], bullets: ["Grupuj frazy według problemu klienta", "Oddzielaj intencję informacyjną od komercyjnej", "Daj każdej ważnej intencji jedną stronę główną"], tags: ["#search intent", "#architektura informacji"] },
      { id: "service-pages", title: "Buduj strony usług, które zasługują na widoczność", paragraphs: ["Mocna strona usługi to nie akapit z formularzem. Powinna wyjaśnić rezultat, właściwego klienta, proces, zakres, dowody, typowe obiekcje i kolejny krok językiem odbiorcy.", "Nie twórz wielu cienkich stron, które powtarzają tę samą obietnicę z innym miastem lub frazą. Prawdziwa użyteczność jest silniejsza niż sztuczna objętość."], tags: ["#strony usług", "#people first"] },
      { id: "technical", title: "Ułatw indeksowanie i zapewnij dobre doświadczenie", paragraphs: ["Wyszukiwarka potrzebuje stabilnych URL-i, unikalnych tytułów, opisowych nagłówków, dostępnych linków, canonicali, wersji językowych i aktualnej mapy strony. Użytkownik potrzebuje tej samej przewidywalnej struktury.", "Wydajność również ma znaczenie. Optymalizuj największy widoczny element, unikaj przesunięć układu i dbaj o szybką reakcję interfejsu. Mierz prawdziwe podstrony na prawdziwych urządzeniach."], bullets: ["Indeksowalne treści renderowane na serwerze", "Unikalne metadane i canonical", "Responsywne obrazy i rozsądny JavaScript", "Monitoring Core Web Vitals"], tags: ["#technical SEO", "#wydajność"] },
      { id: "content", title: "Publikuj treści z punktem widzenia i celem", paragraphs: ["Aktualne wskazówki Google podkreślają pomocne, wiarygodne treści tworzone dla ludzi. To oznacza własne doświadczenie, jasne autorstwo, poprawne źródła i głębokość wystarczającą do rozwiązania problemu.", "Dobry artykuł naturalnie łączy się z usługą, ale nie udaje porady, gdy jest reklamą. Wyjaśnia kompromisy, pokazuje sposób podejmowania decyzji i pomaga wybrać następny krok."], tags: ["#E-E-A-T", "#helpful content"] },
      { id: "authority", title: "Buduj autorytet linkami wewnętrznymi i dowodami", paragraphs: ["Łącz artykuły z centralną stroną usługi, a stronę usługi z najlepszymi poradnikami. Dzięki temu czytelnik i robot rozumieją, która podstrona jest główną odpowiedzią na temat komercyjny.", "Autorytet rośnie dzięki realnym realizacjom, eksperckim publikacjom, trafnym wzmiankom, partnerstwom i zasobom wartym cytowania. Przypadkowe linki nie zastępują zaufania."], tags: ["#linkowanie wewnętrzne", "#autorytet"] },
      { id: "measurement", title: "Mierz wyniki biznesowe, nie same pozycje", paragraphs: ["Śledź jakościowe zapytania organiczne, konwersje wspomagane, zaangażowanie na stronach docelowych i widoczność grup istotnych fraz. Pierwsza pozycja na złą frazę nie buduje zdrowego pipeline’u.", "Search Console pokazuje, jak strony są odkrywane, a analityka — co użytkownicy robią dalej. Aktualizuj treść, gdy zmienia się oferta, dowody lub wyniki wyszukiwania, a nie wyłącznie po to, by zmienić datę."], bullets: ["Jakościowe leady z ruchu organicznego", "Konwersja stron docelowych", "Widoczność niebrandowych tematów", "Indeksacja i Core Web Vitals"], tags: ["#analityka", "#qualified leads"] },
    ],
    faq: [
      { question: "Jak długo trwa SEO strony firmowej?", answer: "Zmiany techniczne mogą zostać zauważone szybko, ale trwały wzrost zwykle rozwija się przez miesiące. Czas zależy od konkurencji, historii domeny, jakości treści, autorytetu i regularności pracy." },
      { question: "Czy można zagwarantować pierwsze miejsce w Google?", answer: "Odpowiedzialny wykonawca nie może zagwarantować konkretnej pozycji organicznej. Wyniki zmieniają się według zapytania, lokalizacji, urządzenia, konkurencji i aktualizacji algorytmu. Można zagwarantować rzetelny proces i przejrzyste wskaźniki." },
      { question: "Czy każdy artykuł powinien celować w słowo kluczowe?", answer: "Każdy artykuł powinien odpowiadać na wyraźną potrzebę i temat. Popyt w wyszukiwarce może potwierdzić potrzebę, ale wymuszanie dokładnych fraz lub tworzenie duplikatów nie jest strategią people-first." },
    ],
  },
  {
    ...common, slug: "landing-page-vs-business-website", category: "Strategia cyfrowa", title: "Landing page czy strona firmowa: czego naprawdę potrzebuje firma?", shortTitle: "Landing page czy strona firmowa", description: "Porównanie landing page i strony firmowej pod kątem celu, ruchu, SEO, konwersji i kosztu.", excerpt: "Landing page skupia jedną kampanię. Strona firmowa buduje szerszą obecność. Właściwy wybór zaczyna się od zadania, nie od formatu.", keywords: ["landing page czy strona", "landing page a strona firmowa", "różnica landing page strona", "jaka strona dla firmy"], tags: ["#landing page", "#strona firmowa", "#strategia"], accent: "#22d3ee", accentSoft: "rgba(34,211,238,0.17)", readingTime: "8 min",
    intro: ["Landing page i strona firmowa mogą korzystać z tej samej technologii, a mimo to rozwiązywać różne problemy. Pierwszy format zawęża uwagę do kampanii; drugi tworzy uporządkowany dom dla firmy.", "Wybór według mody zwykle generuje straty. Wybieraj według odbiorcy, źródła ruchu, złożoności zakupu i liczby decyzji, które odwiedzający musi podjąć."],
    sections: [
      { id: "difference", title: "Główna różnica to liczba zadań", paragraphs: ["Landing page jest projektowany wokół jednej grupy, jednej oferty i jednej głównej akcji. Usuwa nawigację i poboczne tematy, które mogłyby odciągać od kampanii.", "Strona firmowa obsługuje kilka intencji: poznanie firmy, porównanie usług, sprawdzenie dowodów, znalezienie informacji i kontakt. Architektura pomaga różnym osobom wybrać właściwą ścieżkę."], tags: ["#jeden cel", "#architektura"] },
      { id: "landing", title: "Wybierz landing page do skupionego pozyskiwania", paragraphs: ["Landing page działa najlepiej, gdy ruch przychodzi z jasnym kontekstem — z Google Ads, reklam społecznościowych, mailingu lub konkretnego launchu. Komunikat może płynnie przejść od obietnicy do dowodu i działania.", "Format sprawdza się przy jednej usłudze, wydarzeniu, lead magnecie, teście rynku lub kampanii czasowej. Jego skuteczność zależy od konkretnej oferty i źródła ruchu."], bullets: ["Jedna oferta i jedna konwersja", "Komunikat dopasowany do kampanii", "Szybkie testy pozycjonowania i CTA"], tags: ["#paid traffic", "#konwersja"] },
      { id: "website", title: "Wybierz stronę firmową dla autorytetu i wzrostu organicznego", paragraphs: ["Wielostronicowa witryna jest lepszą bazą, gdy klienci muszą zrozumieć kilka usług, ocenić firmę i wracać na różnych etapach dłuższej decyzji.", "Wspiera SEO, bo każdy istotny temat otrzymuje jasną stronę, a powiązane treści, realizacje i wiedza budują spójny system informacji."], bullets: ["Wiele usług lub grup odbiorców", "Widoczność na kilka obszarów tematycznych", "Dłuższy proces zakupu wymagający zaufania"], tags: ["#autorytet", "#wzrost organiczny"] },
      { id: "both", title: "Dla wielu firm najlepszą odpowiedzią są oba formaty", paragraphs: ["Główna strona może budować zaufanie i przedstawiać szeroką ofertę, a dedykowane landing page’e obsługiwać kampanie. Powinny dzielić styl, analitykę i dowody, lecz każda kampania zachowuje skupiony przekaz.", "Dzięki temu płatny ruch nie trafia na ogólną stronę główną, a pojedynczy landing nie musi odpowiadać na każde pytanie o firmę."], tags: ["#system kampanii", "#pomiar"] },
      { id: "decision", title: "Skorzystaj z prostego schematu decyzji", paragraphs: ["Jeśli masz jedną ofertę, jedną grupę i jedno źródło ruchu, zacznij od landing page. Jeśli prezentujesz wiele usług, chcesz budować popyt z wyszukiwarki lub udowadniać szerszą wiedzę, zacznij od strony firmowej.", "Jeśli firma ma już wiarygodną stronę, ale kampanie słabo konwertują, dodaj skupione landing page’e zamiast przebudowy wszystkiego bez danych."], bullets: ["Jaką dokładnie akcję ma wykonać odwiedzający?", "Skąd będzie pochodził ruch?", "Ile dowodów potrzeba przed kontaktem?", "Ile różnych usług ma być widocznych w wyszukiwarce?"], tags: ["#brief", "#cel biznesowy"] },
    ],
    faq: [
      { question: "Czy landing page może pozycjonować się w Google?", answer: "Tak, ale strona kampanijna często ma mniejszą głębię tematyczną i mniej połączeń wewnętrznych niż uporządkowany serwis. Dla długoterminowej widoczności na wiele zapytań architektura wielostronicowa jest zwykle bardziej elastyczna." },
      { question: "Czy one page to to samo co landing page?", answer: "Nie zawsze. One page może ścisnąć informacje o firmie, usługach i kontakcie na jednej długiej stronie, podczas gdy prawdziwy landing jest zwykle przypisany do jednej grupy, źródła i konwersji." },
      { question: "Która opcja jest tańsza?", answer: "Skupiony landing zwykle ma mniejszy zakres, ale cena zależy od strategii, treści, integracji i poziomu projektu. Lepszym porównaniem jest koszt wobec zadania, które strona ma wykonać." },
    ],
  },
  {
    ...common, slug: "how-much-does-a-business-website-cost", category: "Budżet projektu", title: "Ile kosztuje strona internetowa dla firmy? Przejrzysty przewodnik", shortTitle: "Ile kosztuje strona dla firmy?", description: "Poznaj elementy ceny strony firmowej: strategię, treści, projekt graficzny, CMS, integracje, SEO i późniejsze utrzymanie.", excerpt: "Cena strony wynika z zakresu, ryzyka i wartości biznesowej. Zobacz, co zmienia budżet i jak porównywać oferty bez ukrytych luk.", keywords: ["ile kosztuje strona internetowa", "koszt strony firmowej", "cena projektu strony", "profesjonalna strona cena"], tags: ["#koszt strony", "#zakres projektu", "#ROI"], accent: "#f472b6", accentSoft: "rgba(244,114,182,0.17)", readingTime: "10 min",
    intro: ["Uczciwa odpowiedź na pytanie „ile kosztuje strona?” zaczyna się od innego pytania: co strona ma osiągnąć? Pięciostronicowy serwis wizerunkowy i wielojęzyczna platforma sprzedażowa mogą wyglądać podobnie na jednym ekranie, ale wymagają innej pracy i odpowiedzialności.", "Dobra wycena oddziela strategię, treści, projekt graficzny, wdrożenie, integracje, testy oraz wsparcie po uruchomieniu. Dzięki temu oferty są porównywalne, a projekt chroniony przed kosztownymi założeniami."],
    sections: [
      { id: "drivers", title: "Najważniejsze czynniki zmieniające koszt strony", paragraphs: ["Liczba podstron ma znaczenie, lecz złożoność jeszcze większe. Niestandardowa nawigacja, konta, katalogi, kalkulatory, formularze, CRM, wersje językowe i migracja treści zwiększają nakład.", "Znaczenie ma też poziom analizy. Badania, pozycjonowanie i architektura zmniejszają ryzyko zbudowania niewłaściwego rozwiązania; ich pominięcie często tylko przesuwa koszt na późniejsze poprawki."], bullets: ["Liczba i unikalność szablonów", "Odpowiedzialność za treści i tłumaczenia", "Funkcje oraz integracje zewnętrzne", "Oryginalność warstwy wizualnej i animacji", "SEO, dostępność, analityka i zgodność"], tags: ["#zakres", "#złożoność"] },
      { id: "models", title: "Szablon, indywidualny projekt czy platforma produktowa", paragraphs: ["Strona oparta na szablonie może wystarczyć do prostej obecności lokalnej ze standardową treścią. Obniża początkowy nakład projektowy, ale elastyczność, wyróżnienie i wydajność zależą od wybranego systemu.", "Indywidualny projekt powstaje wokół marki, oferty i ścieżki klienta. E-commerce i aplikacje dodają logikę produktu, dane, role, płatności lub integracje operacyjne i powinny być wyceniane jak produkty cyfrowe."], tags: ["#szablon", "#indywidualny projekt", "#produkt cyfrowy"] },
      { id: "proposal", title: "Co powinna zawierać profesjonalna oferta", paragraphs: ["Mocna oferta opisuje cele, elementy zakresu, odpowiedzialności, zasady poprawek, założenia techniczne i kryteria startu. Powinna jasno mówić, kto tworzy treść, dostarcza media, konfiguruje analitykę i utrzymuje system.", "Pytaj o wyłączenia tak samo jak o elementy w cenie. Atrakcyjna kwota szybko rośnie, gdy wersja mobilna, uzupełnienie CMS, przekierowania, panel zgód cookie, testy lub szkolenie okazują się dodatkami."], bullets: ["Analiza i plan projektu", "Mapa strony, makiety i treść", "Responsywny projekt i wdrożenie", "Testy, start i przekazanie", "Gwarancja, utrzymanie i dalsze stawki"], tags: ["#przejrzysta wycena", "#zakres prac"] },
      { id: "value", title: "Oceniaj koszt względem wartości biznesowej", paragraphs: ["Strona, która skraca rozmowy sprzedażowe, poprawia jakość leadów lub wspiera powtarzalne pozyskiwanie, tworzy wartość długo po uruchomieniu. Tania strona, która dezorientuje i nie daje się mierzyć, może kosztować więcej w utraconych szansach.", "Zdefiniuj metryki przed wyborem oferty: jakościowe zapytania, rezerwacje, sprzedaż, aplikacje, kontakty dystrybutorów albo mniejsze obciążenie supportu. Wtedy strona jest inwestycją z konkretną pracą do wykonania."], tags: ["#business case", "#konwersja"] },
      { id: "budget", title: "Jak przygotować realistyczny budżet", paragraphs: ["Zapisz główną grupę odbiorców, ofertę, wymagane akcje, właściciela treści, integracje i termin. Oddziel wymagania konieczne do startu od drugiego etapu, aby najważniejsze doświadczenie otrzymało wystarczającą uwagę.", "Zachowaj rezerwę na odkryte wymagania i zaplanuj koszty stałe: hosting, domeny, licencje, aktualizacje, produkcję treści i optymalizację. Dobry projekt pozostawia firmę z platformą możliwą do utrzymania."], bullets: ["Jeden mierzalny cel biznesowy", "Wczesne zebranie treści i integracji", "Drugi etap zamiast przeładowanego pierwszego", "Budżet na utrzymanie i ulepszenia"], tags: ["#planowanie budżetu", "#roadmap"] },
    ],
    faq: [
      { question: "Dlaczego wyceny stron tak bardzo się różnią?", answer: "Wykonawcy mogą wyceniać inne zakresy: skonfigurowany szablon, indywidualną stronę marketingową albo złożony produkt. Porównuj analizę, treści, szablony, integracje, testy, SEO, wsparcie i własność — nie tylko końcową liczbę." },
      { question: "Jakie stałe koszty strony trzeba przewidzieć?", answer: "Najczęściej są to hosting, odnowienie domeny, licencje, utrzymanie, bezpieczeństwo, backupy oraz prace nad treścią i optymalizacją. Dokładny zestaw zależy od platformy i potrzeb firmy." },
      { question: "Czy stronę można budować etapami?", answer: "Tak. Dobrze zaplanowany pierwszy release może objąć najważniejszą ścieżkę klienta i fundament techniczny, a kolejne treści, języki lub funkcje można dodać bez przebudowy całej platformy." },
    ],
  },
];

BLOG_ARTICLES.ru = translatedArticles.ru;
BLOG_ARTICLES.uk = translatedArticles.uk;
BLOG_ARTICLES.pl = translatedArticles.pl;

BLOG_ARTICLES.en.push(...GROWTH_BLOG_ARTICLES.en as BlogArticle[]);
BLOG_ARTICLES.ru.push(...GROWTH_BLOG_ARTICLES.ru as BlogArticle[]);
BLOG_ARTICLES.uk.push(...GROWTH_BLOG_ARTICLES.uk as BlogArticle[]);
BLOG_ARTICLES.pl.push(...GROWTH_BLOG_ARTICLES.pl as BlogArticle[]);

export function getBlogArticle(locale: AppLocale, slug: string) {
  return BLOG_ARTICLES[locale].find((article) => article.slug === slug);
}

export const BLOG_SOURCES = [
  { label: "Google Search: people-first content", href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
  { label: "Google Search SEO Starter Guide", href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" },
  { label: "Google Search: Core Web Vitals", href: "https://developers.google.com/search/docs/appearance/core-web-vitals" },
  { label: "web.dev: Core Web Vitals for business", href: "https://web.dev/articles/optimize-cwv-business" },
  { label: "Google Ads: optimise ads and landing pages", href: "https://support.google.com/google-ads/answer/6238826?hl=en-GB" },
  { label: "Google Ads: website conversion tracking", href: "https://support.google.com/google-ads/answer/16560108?hl=en" },
  { label: "Meta Business: Conversions API", href: "https://www.facebook.com/business/help/AboutConversionsAPI" },
  { label: "Google Business Profile: local ranking", href: "https://support.google.com/business/answer/7091?hl=en" },
];
