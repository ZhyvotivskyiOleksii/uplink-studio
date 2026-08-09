import type { AppLocale } from "@/i18n/routing";
import { GROWTH_TRANSLATIONS } from "./blog-growth-translations";

export const GROWTH_BLOG_SLUGS = [
  "white-label-web-development-for-agencies",
  "outsource-web-development-marketing-agency",
  "small-business-website-guide",
  "corporate-website-development-guide",
  "google-ads-landing-page-guide",
  "meta-ads-landing-page-guide",
  "google-ads-vs-meta-ads-small-business",
  "local-seo-website-guide",
  "website-redesign-conversion-guide",
  "ecommerce-website-development-guide",
] as const;

export type GrowthBlogSlug = (typeof GROWTH_BLOG_SLUGS)[number];

type GrowthSection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  tags?: string[];
};

export type GrowthBlogArticle = {
  slug: GrowthBlogSlug;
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
  sections: GrowthSection[];
  faq: Array<{ question: string; answer: string }>;
};

const common = { published: "2026-07-23", updated: "2026-07-23" };

export const GROWTH_BLOG_ARTICLES: Record<AppLocale, GrowthBlogArticle[]> = {
  en: [
    {
      ...common,
      slug: "white-label-web-development-for-agencies",
      category: "Agency partnerships",
      title: "White-Label Web Development for Agencies: Scale Delivery Without Growing Payroll",
      shortTitle: "White-label web development for agencies",
      description: "A practical guide to white-label web development for marketing, branding and advertising agencies: margins, process, quality control and client ownership.",
      excerpt: "Add reliable website delivery behind your agency brand, protect the client relationship and turn development into a scalable revenue line.",
      keywords: ["white label web development", "white label web design", "web development partner for agencies", "website fulfillment for agencies", "white label website agency"],
      tags: ["#white label", "#agency growth", "#web development"],
      accent: "#ccff00",
      accentSoft: "rgba(204,255,0,0.16)",
      readingTime: "10 min",
      intro: [
        "Clients increasingly expect one agency to connect brand, campaigns and the website that converts demand. White-label web development lets an agency own that full journey without carrying a permanent engineering team between projects.",
        "The model works when it is built around clear ownership, invisible delivery, shared quality standards and predictable commercial rules — not last-minute outsourcing after a proposal has already been sold.",
      ],
      sections: [
        { id: "value", title: "Why white-label delivery is valuable to an agency", paragraphs: ["A specialist production partner expands capacity while the agency keeps strategy, account leadership and the client relationship. The agency can pitch larger scopes, reduce recruitment risk and earn margin on a service that complements branding, SEO, PPC and content."], bullets: ["More services without fixed payroll", "One accountable client experience", "Margin on design and development", "Capacity for campaign peaks"], tags: ["#agency margin", "#capacity"] },
        { id: "model", title: "Choose the right partnership model", paragraphs: ["Some agencies need build-only execution from approved Figma files; others need discovery, UX, copy structure, development and post-launch care. Define what stays client-facing, who joins calls, whose tools are used and whether the partner is fully invisible or introduced as a specialist."], bullets: ["Build-only production", "Design and development pod", "Dedicated monthly capacity", "Project-by-project partnership"], tags: ["#delivery model", "#white label"] },
        { id: "quality", title: "Protect quality, deadlines and your reputation", paragraphs: ["Use one acceptance checklist for responsive behaviour, accessibility, speed, SEO basics, analytics, forms and browser testing. Require a staging review before the client sees work, record decisions and make change-control rules visible before development begins."], tags: ["#quality assurance", "#Core Web Vitals"] },
        { id: "economics", title: "Price for margin instead of forwarding hours", paragraphs: ["Package the result around business value and controlled scope. Include discovery, project management, revisions, QA, launch and warranty in the agency price; keep an agreed rate card for integrations and later changes. Track gross margin, revision cycles and delivery time by project type."], bullets: ["Separate base scope from add-ons", "Reserve contingency for discovery", "Measure gross margin by project", "Offer recurring support after launch"], tags: ["#profitability", "#retainer"] },
      ],
      faq: [
        { question: "Will clients know that a white-label partner is involved?", answer: "That depends on the agreement. Delivery can be completely invisible, presented as part of the agency team or introduced as a specialist. Decide this before client communication begins." },
        { question: "Who owns the website and source code?", answer: "The contract should assign intellectual property, repository access, licences and handover responsibilities clearly. The normal goal is clean client ownership after final payment." },
        { question: "How should an agency test a development partner?", answer: "Start with a controlled pilot, review code and QA standards, test communication under real deadlines and compare estimated versus actual scope before selling larger retainers." },
      ],
    },
    {
      ...common,
      slug: "outsource-web-development-marketing-agency",
      category: "Agency operations",
      title: "How Marketing Agencies Can Outsource Web Development Without Losing Control",
      shortTitle: "Outsourcing web development for marketing agencies",
      description: "A complete operating model for outsourcing website projects from a marketing agency: brief, roles, workflow, QA, handover and recurring support.",
      excerpt: "Outsourcing succeeds when the brief, checkpoints and definition of done are stronger than the distance between the teams.",
      keywords: ["outsource web development", "web development outsourcing for agencies", "website development partner", "agency web development outsourcing", "outsourced web design team"],
      tags: ["#outsourcing", "#agency operations", "#delivery"],
      accent: "#22d3ee",
      accentSoft: "rgba(34,211,238,0.17)",
      readingTime: "11 min",
      intro: ["Outsourcing is not handing a folder to a developer and hoping for a launch date. It is a production system that translates a campaign promise into requirements, design, tested code and measurable conversion events.", "A strong external team should increase the agency’s control: fewer unknowns, visible progress, documented decisions and a reliable route from brief to post-launch optimisation."],
      sections: [
        { id: "brief", title: "Start with a brief developers can actually build", paragraphs: ["State the business goal, audiences, traffic sources, required actions, content owner, languages, integrations, analytics events, approval chain and fixed launch constraints. Link every requested feature to a customer or operational need."], bullets: ["Business goal and conversion", "Page and content ownership", "Integrations and data flows", "Acceptance criteria"], tags: ["#project brief", "#scope"] },
        { id: "workflow", title: "Use checkpoints instead of one final reveal", paragraphs: ["Approve the sitemap before wireframes, wireframes before visual design, and responsive behaviour before full content entry. Weekly demos and a written decision log expose risks while changes are still inexpensive."], tags: ["#milestones", "#visibility"] },
        { id: "handoff", title: "Design handoff must describe behaviour, not only pixels", paragraphs: ["A production-ready design system includes components, states, mobile layouts, content rules, animations and error conditions. It also identifies reusable patterns so the developer is not forced to invent the product while estimating it."], bullets: ["Desktop and mobile states", "Component and token library", "Form and error states", "Asset and font licences"], tags: ["#design system", "#handoff"] },
        { id: "launch", title: "Plan launch, ownership and support before coding", paragraphs: ["Agree who controls domains, hosting, repositories, analytics and third-party accounts. Define redirects, backups, monitoring, warranty and the response process after launch. A clean handover prevents the agency from becoming permanent unpaid support."], tags: ["#launch", "#maintenance"] },
      ],
      faq: [
        { question: "Should an agency outsource design and development together?", answer: "It can, especially when the partner owns UX and responsive behaviour. If design stays internal, involve development early so feasibility and component reuse shape the work." },
        { question: "How can an agency prevent missed deadlines?", answer: "Use realistic dependencies, named approvers, milestone acceptance and change control. Track blocked content and integrations separately from development progress." },
        { question: "What should remain inside the agency?", answer: "Usually client strategy, relationship ownership, commercial decisions and final approval. Production responsibilities can move, but accountability should stay explicit." },
      ],
    },
    {
      ...common,
      slug: "small-business-website-guide",
      category: "Small business",
      title: "Small Business Website Guide: What to Build, What It Costs and How It Wins Customers",
      shortTitle: "Small business website guide",
      description: "Plan a professional small business website around local search, trust, enquiries and a realistic budget — without paying for pages you do not need.",
      excerpt: "A small business does not need a small idea. It needs a focused website that proves trust and makes the next step easy.",
      keywords: ["small business website design", "web design services for small business", "affordable web design for small businesses", "professional website for local business", "small business website cost"],
      tags: ["#small business", "#local website", "#lead generation"],
      accent: "#facc15",
      accentSoft: "rgba(250,204,21,0.17)",
      readingTime: "10 min",
      intro: ["A useful small business website answers the questions that stop a customer from calling: what exactly do you offer, is it right for me, can I trust you, how much should I expect and what happens next?", "Start with the shortest structure that answers those questions well. Invest in real proof, mobile speed and local discoverability before decorative features that do not improve a decision."],
      sections: [
        { id: "pages", title: "Build one strong page for each customer intention", paragraphs: ["Most small firms need a precise homepage, dedicated pages for core services, proof or reviews, an honest about page and a frictionless contact route. Location pages are useful only when each one contains genuinely local information."], bullets: ["Homepage with a clear promise", "Core service pages", "Reviews and real work", "Contact, location and opening details"], tags: ["#site structure", "#service pages"] },
        { id: "trust", title: "Use evidence that only your business can provide", paragraphs: ["Show real projects, products, premises, process, qualifications and customer outcomes. Generic stock copy makes a small company look interchangeable; specific evidence explains why a local buyer should choose you."], tags: ["#trust", "#social proof"] },
        { id: "local", title: "Connect the website with local search", paragraphs: ["Keep business name, address, phone, categories and hours accurate across the site and Google Business Profile. Create service content around how customers search, earn reviews naturally and make calling or directions effortless on mobile."], bullets: ["Consistent business information", "Complete Business Profile", "Local service language", "Fast mobile contact actions"], tags: ["#local SEO", "#near me"] },
        { id: "budget", title: "Spend first on the parts that create confidence", paragraphs: ["Prioritise strategy, useful copy, responsive design, performance, analytics and reliable forms. A phased plan can launch the core buying journey first and add case studies, languages, booking or automation after real demand is measured."], tags: ["#website budget", "#MVP"] },
      ],
      faq: [
        { question: "How much does a small business website cost?", answer: "Cost depends on content, unique page layouts, booking or commerce functions, integrations and who produces media. Compare scope and business outcome, not only the page count." },
        { question: "Can a small business use a one-page website?", answer: "Yes for one simple offer, but separate service pages usually provide clearer answers and more search opportunities as the business grows." },
        { question: "What should be measured after launch?", answer: "Track qualified calls, forms, bookings, directions and the pages that assist them. Traffic alone does not show whether the website is helping the business." },
      ],
    },
    {
      ...common,
      slug: "corporate-website-development-guide",
      category: "Corporate web",
      title: "Corporate Website Development: Strategy, Architecture, CMS and Enterprise Integrations",
      shortTitle: "Corporate website development guide",
      description: "A strategic guide to corporate website development for B2B and growing organisations: information architecture, governance, CMS, SEO, security and integrations.",
      excerpt: "A corporate website must make complex expertise easy to understand while remaining secure, governable and ready to grow.",
      keywords: ["corporate website development", "corporate web design", "B2B website development", "enterprise website design", "corporate website agency"],
      tags: ["#corporate website", "#CMS", "#B2B"],
      accent: "#38bdf8",
      accentSoft: "rgba(56,189,248,0.17)",
      readingTime: "12 min",
      intro: ["Corporate websites serve buyers, recruits, partners, investors and internal content teams at the same time. The challenge is not adding more pages; it is creating an architecture in which every audience can reach reliable information quickly.", "The strongest projects connect positioning, editorial governance and technical architecture before visual design begins. That reduces duplicated content and keeps the platform manageable after launch."],
      sections: [
        { id: "architecture", title: "Design information architecture around decisions", paragraphs: ["Group services by customer need rather than internal departments. Use buyer research, search demand and sales questions to define navigation, page hierarchy and the relationship between expertise, sectors, solutions and proof."], bullets: ["Audience and task mapping", "Scalable service taxonomy", "Search-led content clusters", "Clear proof paths"], tags: ["#information architecture", "#buyer journey"] },
        { id: "cms", title: "Choose a CMS that supports governance", paragraphs: ["Editors need structured content, reusable modules, preview, permissions and safe publishing workflows. Define content owners, review dates and localisation rules so the website remains accurate without depending on developers for ordinary updates."], tags: ["#CMS", "#content governance"] },
        { id: "integrations", title: "Treat integrations as business systems", paragraphs: ["CRM forms, marketing automation, recruitment, product data, consent and analytics need documented data flows, fallbacks and owners. Integrate only where it reduces work or improves measurement; avoid connecting tools simply because they have an API."], bullets: ["CRM and lead routing", "Marketing automation", "PIM or product data", "Recruitment and investor systems"], tags: ["#API", "#CRM"] },
        { id: "quality", title: "Make performance, security and accessibility release criteria", paragraphs: ["Enterprise credibility is damaged by slow pages, inaccessible interfaces and inconsistent translations. Set measurable budgets, secure headers, privacy requirements, browser support and accessibility acceptance before procurement ends."], tags: ["#accessibility", "#security", "#performance"] },
      ],
      faq: [
        { question: "How long does a corporate website project take?", answer: "A focused corporate site often takes several months; complex content migration, approvals, languages and integrations extend the timeline. Discovery should confirm the real critical path." },
        { question: "Headless CMS or traditional CMS?", answer: "Choose based on publishing workflow, channels, integration needs and team capability. Headless is not automatically faster or easier; the operational model matters more than the label." },
        { question: "How should a corporate redesign be measured?", answer: "Use qualified enquiries, task completion, content findability, organic visibility, editorial speed, accessibility and performance — not only stakeholder preference." },
      ],
    },
    {
      ...common,
      slug: "google-ads-landing-page-guide",
      category: "Google Ads",
      title: "Google Ads Landing Page Guide: Match Search Intent and Turn Clicks Into Leads",
      shortTitle: "Google Ads landing page guide",
      description: "Build Google Ads landing pages that align keywords, ad promise, mobile experience, proof, tracking and conversion-focused forms.",
      excerpt: "The best landing page continues the exact conversation that began with the search query and the ad.",
      keywords: ["Google Ads landing page", "landing page for Google Ads", "PPC landing page design", "Google Ads conversion rate", "high converting landing page"],
      tags: ["#Google Ads", "#landing page", "#PPC"],
      accent: "#60a5fa",
      accentSoft: "rgba(96,165,250,0.18)",
      readingTime: "11 min",
      intro: ["A paid click arrives with a specific expectation. If the landing page changes the language, hides the promised offer or asks the visitor to search again, the campaign pays for confusion.", "Google’s own guidance emphasises relevance, useful original content, mobile friendliness, transparent information and an easy path to action. Build those principles into the page before increasing spend."],
      sections: [
        { id: "message", title: "Match keyword, ad and landing-page promise", paragraphs: ["Group ads by a real customer need and send each group to the closest relevant page. Repeat the outcome and context naturally in the headline, proof and CTA; do not send specific ads to a generic homepage."], bullets: ["One intent per page", "Visible promise above the fold", "Proof relevant to the query", "CTA that matches the ad"], tags: ["#message match", "#search intent"] },
        { id: "experience", title: "Make the mobile decision fast and obvious", paragraphs: ["Use a fast first screen, readable type, short forms and tap-friendly controls. Explain the offer before requesting data, keep important proof close to the decision and remove navigation that does not help the campaign goal."], tags: ["#mobile first", "#UX"] },
        { id: "tracking", title: "Track meaningful conversions, not button clicks", paragraphs: ["Configure the Google tag or an appropriate analytics setup, test form success and call events, and distinguish qualified outcomes from micro-actions. Use consistent campaign parameters and verify data before making bidding decisions."], bullets: ["Form success events", "Qualified phone calls", "Booked appointments or purchases", "Consent-aware measurement"], tags: ["#conversion tracking", "#Google tag"] },
        { id: "testing", title: "Test the largest uncertainty first", paragraphs: ["Start with offer, audience-message match, proof and form friction before testing decorative details. Run one meaningful hypothesis at a time and judge it with conversion quality, volume and cost — not just click-through rate."], tags: ["#A/B testing", "#CPL"] },
      ],
      faq: [
        { question: "Should Google Ads send traffic to the homepage?", answer: "Only when the homepage directly answers that exact intent. A dedicated page usually gives better message match, focus and measurement for specific campaigns." },
        { question: "What improves landing page experience?", answer: "Relevance, original useful information, transparency, mobile usability, speed and an easy next step all contribute to a stronger visitor experience." },
        { question: "How long should a Google Ads landing page be?", answer: "Long enough to resolve the risk of the decision. Simple offers may need little copy; expensive or unfamiliar services need more proof, detail and FAQs." },
      ],
    },
    {
      ...common,
      slug: "meta-ads-landing-page-guide",
      category: "Meta Ads",
      title: "Meta Ads Landing Pages: From Scroll-Stopping Creative to Measurable Conversion",
      shortTitle: "Meta Ads landing page guide",
      description: "Connect Facebook and Instagram ad creative with fast landing pages, clear offers, Meta Pixel, Conversions API and useful lead-quality measurement.",
      excerpt: "Social traffic did not search for your offer. The landing page must carry the story from interruption to confidence.",
      keywords: ["Meta Ads landing page", "Facebook Ads landing page", "Instagram Ads landing page", "Meta Pixel landing page", "Conversions API setup"],
      tags: ["#Meta Ads", "#Facebook Ads", "#Conversions API"],
      accent: "#a78bfa",
      accentSoft: "rgba(167,139,250,0.18)",
      readingTime: "11 min",
      intro: ["Search traffic expresses a need; social traffic is usually interrupted by a relevant idea. That means the Meta ad, landing page and follow-up must work as one narrative rather than three disconnected assets.", "The page should confirm the creative immediately, explain why the offer matters now and create enough trust for a person who may not know the brand."],
      sections: [
        { id: "continuity", title: "Continue the creative instead of restarting the pitch", paragraphs: ["Use the same core visual, promise, audience language and offer on the first screen. If the ad promises a guide, consultation or specific product, the page must show that exact item without a detour."], bullets: ["Same promise and visual cues", "One primary action", "Clear audience relevance", "No surprise conditions"], tags: ["#creative continuity", "#offer"] },
        { id: "trust", title: "Build confidence for a colder audience", paragraphs: ["Show the mechanism, outcome, real evidence, delivery details and risk-reducing information in a logical sequence. For lead generation, explain what happens after the form and ask only for fields the sales process truly uses."], tags: ["#social proof", "#lead quality"] },
        { id: "measurement", title: "Use Pixel and Conversions API as one measurement system", paragraphs: ["Browser events provide fast behavioural data, while Conversions API can send server-side events and improve resilience. Deduplicate matching events, respect consent and test event quality before relying on automated optimisation."], bullets: ["ViewContent and landing views", "Lead, purchase or booking", "Event deduplication", "CRM quality feedback"], tags: ["#Meta Pixel", "#CAPI"] },
        { id: "optimise", title: "Optimise toward revenue quality, not cheap forms", paragraphs: ["A low cost per lead can hide poor intent. Connect campaigns to CRM outcomes, compare creative and audience by qualified rate, and feed stronger events back to the platform when the volume and privacy setup allow it."], tags: ["#qualified leads", "#ROAS"] },
      ],
      faq: [
        { question: "Do Meta ads need a separate landing page?", answer: "A dedicated page is valuable when the campaign has a specific promise, audience or offer. It creates continuity and cleaner measurement than a broad homepage." },
        { question: "Do I need both Meta Pixel and Conversions API?", answer: "Meta recommends using Conversions API alongside browser tools where appropriate. The correct setup depends on consent, platform architecture and events that matter to the business." },
        { question: "Why are Meta leads low quality?", answer: "Common causes include a vague offer, broad creative, too little qualification, frictionless forms with no intent signals and optimisation toward volume rather than downstream outcomes." },
      ],
    },
    {
      ...common,
      slug: "google-ads-vs-meta-ads-small-business",
      category: "Paid acquisition",
      title: "Google Ads vs Meta Ads for Small Business: Where Should You Invest First?",
      shortTitle: "Google Ads vs Meta Ads for small business",
      description: "Compare Google Ads and Meta Ads by intent, demand, creative, budget, landing pages and measurement to choose the right first channel for a small business.",
      excerpt: "Google captures existing demand. Meta helps create and shape demand. The best first channel depends on how customers discover the problem.",
      keywords: ["Google Ads vs Meta Ads", "Google Ads or Facebook Ads for small business", "best ads for small business", "Meta Ads vs Google Ads", "small business PPC"],
      tags: ["#Google Ads", "#Meta Ads", "#small business"],
      accent: "#f472b6",
      accentSoft: "rgba(244,114,182,0.17)",
      readingTime: "10 min",
      intro: ["The platforms are not interchangeable. Google usually reaches people who are actively describing a need, while Meta can introduce an offer to a well-defined audience before they search for it.", "Choose according to demand, buying cycle, creative strength and measurement capability — then build a landing page that continues the behaviour of that channel."],
      sections: [
        { id: "intent", title: "Google Ads is strongest when demand already exists", paragraphs: ["Search campaigns are useful for urgent, local or clearly named needs. Keyword and location control can be precise, but competitive clicks require a relevant page, strong economics and reliable conversion tracking."], bullets: ["Services people actively search for", "High-intent local demand", "Clear commercial keywords", "Fast lead response"], tags: ["#search demand", "#PPC"] },
        { id: "discovery", title: "Meta Ads is strongest when creative can create interest", paragraphs: ["Meta can demonstrate a product, show transformation or reach a niche audience based on signals and content engagement. Success depends heavily on creative volume, an understandable offer and a page that builds trust from a colder start."], tags: ["#social discovery", "#creative testing"] },
        { id: "economics", title: "Compare customer economics, not platform averages", paragraphs: ["Estimate gross profit, close rate, repeat value and acceptable acquisition cost. A cheaper click is not better if it creates weak leads; a more expensive lead can be profitable when intent and sales follow-up are stronger."], bullets: ["Cost per qualified lead", "Lead-to-sale rate", "Customer acquisition cost", "Payback and lifetime value"], tags: ["#CAC", "#lead quality"] },
        { id: "plan", title: "Use one channel to learn before splitting a small budget", paragraphs: ["Start where the strongest evidence exists, track the whole funnel and run enough volume to learn. Add the second platform when the first journey is understood; then use search, social and remarketing as complementary roles."], tags: ["#media plan", "#measurement"] },
      ],
      faq: [
        { question: "Which platform is cheaper for a small business?", answer: "There is no universal winner. Costs change by market, audience and offer. Compare qualified acquisition cost and customer value, not average click prices." },
        { question: "Can Google and Meta use the same landing page?", answer: "They can, but channel-specific versions often perform better because search and social visitors arrive with different context and awareness." },
        { question: "How much budget is enough to test?", answer: "Enough to generate a meaningful number of target events for your market. Set a learning budget from expected conversion rate and cost, not an arbitrary daily number." },
      ],
    },
    {
      ...common,
      slug: "local-seo-website-guide",
      category: "Local SEO",
      title: "Local SEO Website Guide: Win More Nearby Searches, Calls and Visits",
      shortTitle: "Local SEO website guide",
      description: "Improve local search visibility with a strong website, Google Business Profile, service and location pages, reviews, structured data and consistent business information.",
      excerpt: "Local visibility grows when the website, business profile and real-world reputation tell one accurate story.",
      keywords: ["local SEO website", "local SEO for small business", "Google Business Profile optimization", "website for local business", "rank in local search"],
      tags: ["#local SEO", "#Google Business Profile", "#near me"],
      accent: "#84cc16",
      accentSoft: "rgba(132,204,22,0.17)",
      readingTime: "11 min",
      intro: ["Local customers often decide from a map result, review, service page and phone action within minutes. Your website must reinforce the same facts and make that decision easy on a small screen.", "Google describes local ranking mainly through relevance, distance and prominence. You cannot change every factor, but you can make the business easier to understand, trust and contact."],
      sections: [
        { id: "profile", title: "Complete and maintain the Business Profile", paragraphs: ["Use the correct primary category, accurate address or service area, hours, phone, services, photos and website link. Update exceptional hours and respond to reviews so customers receive current information."], bullets: ["Accurate categories and services", "Current hours and contact details", "Useful real photos", "Consistent review responses"], tags: ["#Business Profile", "#maps"] },
        { id: "website", title: "Build local service pages with real substance", paragraphs: ["Explain what is available, where it is delivered, typical questions, process and local proof. Avoid duplicating the same paragraph across dozens of city pages; each location page should help a customer in that place."], tags: ["#location pages", "#service area"] },
        { id: "signals", title: "Keep identity and technical signals consistent", paragraphs: ["Use the same business name, address and phone across important directories and the website. Add LocalBusiness structured data where accurate, clear contact links, crawlable internal links and a mobile experience that loads quickly."], bullets: ["Consistent NAP information", "LocalBusiness schema", "Directions and click-to-call", "Fast mobile pages"], tags: ["#structured data", "#technical SEO"] },
        { id: "reputation", title: "Grow prominence through useful work and reputation", paragraphs: ["Ask real customers for honest reviews without incentives, publish local case studies and earn relevant mentions from partners, associations and community sources. Reputation cannot be manufactured sustainably; it must reflect service quality."], tags: ["#reviews", "#local authority"] },
      ],
      faq: [
        { question: "How can a business rank higher on Google Maps?", answer: "Improve relevance with complete information, maintain accurate details, earn genuine reviews and build prominence. Distance is also a factor and cannot be optimised away." },
        { question: "Do near-me keywords need to appear everywhere?", answer: "No. Search engines understand location context. Use natural service and place language where it helps the user; forced repetition reduces quality." },
        { question: "Should every city have a separate page?", answer: "Only when the page contains meaningful local information and serves a real area. Thin duplicate pages can confuse users and dilute the site." },
      ],
    },
    {
      ...common,
      slug: "website-redesign-conversion-guide",
      category: "Website redesign",
      title: "Website Redesign for Better Conversion: What to Fix Before Changing the Visuals",
      shortTitle: "Website redesign and conversion guide",
      description: "Plan a website redesign around analytics, customer journeys, content, SEO preservation, performance and measurable conversion — not subjective trends.",
      excerpt: "A redesign should remove business friction. New colours alone will not repair a weak offer, confusing structure or broken measurement.",
      keywords: ["website redesign", "website redesign agency", "improve website conversion rate", "conversion focused web design", "website redesign checklist"],
      tags: ["#website redesign", "#CRO", "#UX"],
      accent: "#8b5cf6",
      accentSoft: "rgba(139,92,246,0.18)",
      readingTime: "12 min",
      intro: ["Redesign projects often begin with visual dissatisfaction, but the costly problems usually sit deeper: unclear positioning, duplicated pages, weak proof, slow templates, poor mobile forms and missing analytics.", "Treat the redesign as a measured business change. Preserve what already earns traffic or trust, redesign the paths that underperform and define evidence of improvement before launch."],
      sections: [
        { id: "audit", title: "Audit the current website before deleting anything", paragraphs: ["Combine analytics, search data, sales feedback, support questions, recordings, accessibility checks and content inventory. Identify pages that attract qualified traffic, assist conversion or hold valuable links so the new architecture protects them."], bullets: ["Top landing and conversion paths", "Organic pages and backlinks", "Mobile and form friction", "Content accuracy and ownership"], tags: ["#website audit", "#analytics"] },
        { id: "strategy", title: "Fix the proposition and journey before styling", paragraphs: ["Clarify who the site is for, which problem each service solves, what proof reduces risk and which action fits each stage. Wireframes expose missing information more cheaply than polished design."], tags: ["#positioning", "#wireframes"] },
        { id: "migration", title: "Protect SEO and measurement during migration", paragraphs: ["Map every valuable old URL to the best new destination, retain useful content, update internal links, metadata, canonicals and language alternates, and monitor indexing after launch. Test analytics and consent before traffic is switched."], bullets: ["URL and redirect map", "Metadata and structured data", "Analytics event QA", "Post-launch crawl and monitoring"], tags: ["#SEO migration", "#redirects"] },
        { id: "experiments", title: "Launch a foundation for continuous improvement", paragraphs: ["Compare qualified conversion, task completion, speed and search visibility against the baseline. Use post-launch evidence to improve offers, proof and forms in controlled iterations instead of beginning another full redesign."], tags: ["#CRO", "#continuous improvement"] },
      ],
      faq: [
        { question: "How often should a website be redesigned?", answer: "There is no fixed cycle. Redesign when business strategy, customer needs, technology or performance create measurable limitations — not simply because a calendar date passed." },
        { question: "Will redesigning a website hurt SEO?", answer: "It can if valuable URLs and content are removed carelessly. A documented migration, redirects, QA and monitoring greatly reduce that risk." },
        { question: "What is the most important redesign metric?", answer: "Choose the metric closest to the website’s job: qualified leads, purchases, bookings or task completion. Support it with speed, engagement and search indicators." },
      ],
    },
    {
      ...common,
      slug: "ecommerce-website-development-guide",
      category: "E-commerce",
      title: "E-commerce Website Development: A Practical Guide to Catalog, Checkout and Growth",
      shortTitle: "E-commerce website development guide",
      description: "Plan an e-commerce website around product data, search and filters, mobile checkout, payments, analytics, SEO, inventory and order automation.",
      excerpt: "A successful store is not a catalogue with a payment button. It is a connected system from product discovery to fulfilment and repeat purchase.",
      keywords: ["ecommerce website development", "ecommerce web design", "online store development", "custom ecommerce development", "ecommerce website agency"],
      tags: ["#ecommerce", "#checkout", "#product UX"],
      accent: "#f472b6",
      accentSoft: "rgba(244,114,182,0.17)",
      readingTime: "13 min",
      intro: ["E-commerce combines customer experience with operations. Product information, inventory, pricing, payments, shipping, returns, analytics and marketing all meet in one interface — and a weakness in any layer can lose the order.", "Start with the commercial model and product data, then choose technology. A platform should fit catalogue complexity, team workflow and growth plans rather than win a feature checklist."],
      sections: [
        { id: "catalog", title: "Turn product data into a useful catalogue", paragraphs: ["Define attributes, variants, categories, filters, search synonyms, media and comparison needs before importing products. Clean structured data improves navigation, SEO, feeds, merchandising and future integrations at the same time."], bullets: ["Consistent product attributes", "Useful filters and search", "Original media and descriptions", "Scalable category structure"], tags: ["#product data", "#catalog UX"] },
        { id: "checkout", title: "Remove uncertainty from product page to checkout", paragraphs: ["Show price, availability, delivery, returns, payment and trust information before the buyer must ask. Keep mobile checkout short, allow appropriate guest purchase and make validation errors easy to recover from."], tags: ["#checkout UX", "#mobile commerce"] },
        { id: "operations", title: "Connect payments, inventory and fulfilment reliably", paragraphs: ["Document the source of truth for stock, orders, customers and pricing. Test payment outcomes, overselling, refunds, tax, shipping exceptions and notification failures — not only the happy path."], bullets: ["Payment and fraud flows", "Inventory synchronisation", "Shipping and tax rules", "Order status automation"], tags: ["#integrations", "#operations"] },
        { id: "growth", title: "Build measurement and organic growth into the platform", paragraphs: ["Implement product and purchase events, consent, campaign attribution, merchant feeds and search-friendly product/category pages. Measure margin, checkout completion, repeat purchase and returns alongside revenue."], tags: ["#ecommerce SEO", "#analytics"] },
      ],
      faq: [
        { question: "Which e-commerce platform is best?", answer: "The best fit depends on catalogue size, markets, integrations, editing workflow, custom logic, ownership and team capability. Requirements should choose the platform." },
        { question: "How long does e-commerce development take?", answer: "A focused store can launch in weeks or months; complex migration, product data, custom pricing and operational integrations take longer and need staged testing." },
        { question: "What should an online store measure?", answer: "Track product discovery, add-to-cart, checkout completion, payment failures, acquisition cost, gross margin, repeat purchase and returns — not revenue alone." },
      ],
    },
  ],
  ru: [],
  uk: [],
  pl: [],
};

GROWTH_BLOG_ARTICLES.ru = GROWTH_TRANSLATIONS.ru;
GROWTH_BLOG_ARTICLES.uk = GROWTH_TRANSLATIONS.uk;
GROWTH_BLOG_ARTICLES.pl = GROWTH_TRANSLATIONS.pl;
