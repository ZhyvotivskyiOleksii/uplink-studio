import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Blocks,
  Braces,
  CheckCircle2,
  ChevronDown,
  CircleGauge,
  Clock3,
  FileCheck2,
  Globe2,
  Layers3,
  MousePointerClick,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  UsersRound,
  Workflow,
} from "lucide-react";
import {
  fillIndustry,
  getIndustryProfile,
  getIndustryUi,
  type IndustryKey,
} from "./industry-content";

export type { IndustryKey } from "./industry-content";

const INDUSTRY_META: Record<IndustryKey, { image: string; color: string; index: string }> = {
  ecommerce: { image: "/image/industries/ecommerce.webp", color: "#ccff00", index: "01" },
  food: { image: "/image/industries/food.webp", color: "#f59e0b", index: "02" },
  beauty: { image: "/image/industries/beauty.webp", color: "#f472b6", index: "03" },
  construction: { image: "/image/industries/construction.webp", color: "#fb923c", index: "04" },
  education: { image: "/image/industries/education.webp", color: "#60a5fa", index: "05" },
  healthcare: { image: "/image/industries/healthcare.webp", color: "#34d399", index: "06" },
  saas: { image: "/image/industries/saas.webp", color: "#a78bfa", index: "07" },
  finance: { image: "/image/industries/finance.webp", color: "#fbbf24", index: "08" },
};

const BENEFIT_ICONS = [Target, Smartphone, Search, Workflow, ShieldCheck, BarChart3] as const;
const AUDIENCE_ICONS = [UsersRound, Layers3, Globe2, CircleGauge] as const;
const MODULE_ICONS = [Blocks, MousePointerClick, FileCheck2, Workflow] as const;
const SECTION_TITLE = "font-display text-[34px] font-black uppercase leading-[0.94] tracking-tight sm:text-[42px] md:text-[54px]";
const BODY_TEXT = "text-[15px] font-semibold leading-relaxed md:text-[17px]";

function contrastText(hex: string) {
  const normalized = hex.replace("#", "");
  const red = Number.parseInt(normalized.slice(0, 2), 16);
  const green = Number.parseInt(normalized.slice(2, 4), 16);
  const blue = Number.parseInt(normalized.slice(4, 6), 16);
  const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;

  return luminance > 0.58 ? "#08080f" : "#ffffff";
}

function splitCopyIntoThree(text: string) {
  const words = text.split(" ");
  const first = Math.ceil(words.length / 3);
  const second = Math.ceil((words.length * 2) / 3);

  return [
    words.slice(0, first).join(" "),
    words.slice(first, second).join(" "),
    words.slice(second).join(" "),
  ] as const;
}

function InlineTag({
  children,
  color,
  dark = false,
  rotate = "-rotate-2",
}: {
  children: React.ReactNode;
  color: string;
  dark?: boolean;
  rotate?: string;
}) {
  return (
    <span
      className={`relative mx-1.5 inline-flex translate-y-[-0.08em] items-center whitespace-nowrap rounded-[18px] px-4 py-1.5 align-middle text-[0.56em] font-black leading-none shadow-[0_10px_28px_rgba(0,0,0,0.14)] ring-[6px] ring-white md:mx-2 md:rounded-[24px] md:px-5 md:py-2 ${rotate}`}
      style={{ backgroundColor: dark ? "#090910" : color, color: dark ? "#fff" : contrastText(color) }}
    >
      {children}
    </span>
  );
}

function SectionLabel({
  children,
  color,
  dark = false,
}: {
  children: React.ReactNode;
  color: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="h-px w-8 opacity-55" style={{ backgroundColor: color }} />
      <span
        className={`text-[13px] font-black uppercase tracking-[0.28em] ${
          dark ? "text-white/45" : "text-black/42"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

function AccentLink({
  href,
  children,
  color,
  inverse = false,
}: {
  href: string;
  children: React.ReactNode;
  color: string;
  inverse?: boolean;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-14 items-center gap-4 rounded-full px-6 text-[12px] font-black uppercase tracking-[0.13em] transition-transform duration-300 hover:-translate-y-1 sm:px-7 sm:text-[13px]"
      style={{ backgroundColor: inverse ? "#fff" : color, color: inverse ? "#08080f" : contrastText(color) }}
    >
      <span>{children}</span>
      <span
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45"
        style={{ backgroundColor: inverse ? color : "rgba(8,8,15,0.1)" }}
      >
        <ArrowUpRight size={17} strokeWidth={2.7} />
      </span>
    </Link>
  );
}

export default async function IndustryPage({
  locale,
  industry,
}: {
  locale: string;
  industry: IndustryKey;
}) {
  const profile = getIndustryProfile(locale, industry);
  const ui = getIndustryUi(locale);
  const meta = INDUSTRY_META[industry];
  const contactHref = `/${locale}#contact`;
  const statementParts = splitCopyIntoThree(ui.statementText);
  const audienceParts = splitCopyIntoThree(ui.audienceText);
  const compactHeroTitle = `${profile.title} ${profile.accent}`.length > 46;
  const accentForeground = contrastText(meta.color);

  return (
    <main className="overflow-x-clip bg-[#08080f] text-white">
      <section className="relative isolate min-h-[760px] overflow-hidden pb-24 pt-32 sm:pt-36 lg:min-h-[820px] lg:pb-24 lg:pt-36">
        <div className="pointer-events-none absolute inset-0 bg-[#080812]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_68%_92%_at_100%_4%,rgba(68,31,192,0.92)_0%,rgba(41,18,112,0.74)_42%,rgba(17,8,48,0.38)_63%,transparent_78%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_42%_36%_at_88%_100%,rgba(184,21,225,0.68)_0%,rgba(104,24,174,0.44)_48%,transparent_76%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(7,9,14,0.98)_0%,rgba(7,8,16,0.92)_34%,rgba(12,7,30,0.46)_62%,rgba(24,10,72,0.08)_100%)]" />
        <div
          className="pointer-events-none absolute -left-36 top-28 h-[420px] w-[420px] rounded-full opacity-[0.16] blur-[100px]"
          style={{ backgroundColor: meta.color }}
        />
        <div
          className="pointer-events-none absolute right-[16%] top-[28%] h-[400px] w-[400px] rounded-full opacity-[0.16] blur-[110px]"
          style={{ backgroundColor: meta.color }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_74%_44%,transparent_0,rgba(8,8,15,0.04)_36%,rgba(8,8,15,0.72)_82%)]" />

        <div className="relative mx-auto grid w-full max-w-[1450px] items-center gap-16 px-5 sm:px-8 md:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 xl:px-12">
          <div className="relative z-10">
            <h1
              className={`font-display max-w-[680px] font-black uppercase tracking-[-0.045em] [overflow-wrap:normal] ${
                compactHeroTitle
                  ? "text-[clamp(2.5rem,4.25vw,3.75rem)] leading-[0.94]"
                  : "text-[clamp(2.65rem,4.8vw,4.35rem)] leading-[0.92]"
              }`}
            >
              {profile.title}
              <span className="mt-2 block" style={{ color: meta.color }}>
                {profile.accent}
              </span>
            </h1>

            <p className="mt-6 max-w-[580px] text-[14px] font-medium leading-[1.65] text-white/52 sm:text-[16px]">
              {profile.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {profile.tags.map((tag, index) => (
                <span
                  key={tag}
                  className="rounded-full border px-3.5 py-2 text-[10px] font-black uppercase tracking-[0.08em] sm:text-[11px]"
                  style={{
                    borderColor: index === 0 ? "transparent" : "rgba(255,255,255,0.12)",
                    backgroundColor: index === 0 ? meta.color : "rgba(255,255,255,0.045)",
                    color: index === 0 ? "#08080f" : "rgba(255,255,255,0.66)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <AccentLink href={contactHref} color={meta.color}>
                {ui.startProject}
              </AccentLink>
              <Link
                href="#industry-process"
                className="inline-flex min-h-14 items-center rounded-full border border-white/14 px-6 text-[12px] font-black uppercase tracking-[0.13em] text-white/72 transition-colors hover:border-white/35 hover:text-white"
              >
                {ui.discuss}
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[680px] pb-12 lg:max-w-[700px] lg:pb-0">
            <div
              className="pointer-events-none absolute -inset-10 rounded-full opacity-35 blur-3xl"
              style={{ backgroundColor: meta.color }}
            />
            <div className="relative -rotate-[8deg] overflow-hidden rounded-[20px] border-[7px] border-black bg-black p-1 shadow-[0_34px_120px_rgba(0,0,0,0.62),inset_0_0_0_1px_rgba(255,255,255,0.18)] sm:rotate-[7deg] sm:rounded-[38px] sm:border-[13px]">
              <div className="relative aspect-[1.5] overflow-hidden rounded-[14px] sm:rounded-[24px]">
                <Image
                  src={meta.image}
                  alt={profile.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02)_35%,rgba(3,3,8,0.82)_100%)]" />
                <div className="absolute inset-x-3 bottom-3 sm:inset-x-8 sm:bottom-8">
                  <div className="rounded-[14px] bg-white/[0.92] p-3 text-black shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:rounded-[20px] sm:p-5">
                    <p className="font-display max-w-[520px] text-[19px] font-black leading-none sm:text-[42px]">
                      {profile.heroCardTitle}
                    </p>
                    <p className="mt-1 max-w-[470px] text-[12px] font-bold text-black/58 sm:mt-2 sm:text-[16px]">
                      {profile.heroCardText}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="absolute left-[8%] top-[5%] z-20 -rotate-12 rounded-[12px] bg-[linear-gradient(135deg,#a855f7,#6d28d9)] px-3.5 py-2.5 text-white shadow-[0_24px_70px_rgba(139,92,246,0.28)] sm:-left-4 sm:-top-10 sm:rounded-[18px] sm:px-5 sm:py-4"
            >
              <p className="font-display text-[25px] font-black leading-none sm:text-[36px]">+42%</p>
              <p className="mt-1 hidden text-[10px] font-black uppercase tracking-[0.12em] text-white/70 sm:block">
                {profile.tags[0]}
              </p>
            </div>
            <div
              className="absolute bottom-[16%] left-[8%] z-20 min-w-[128px] -rotate-[8deg] rounded-[16px] px-4 py-3 shadow-[0_18px_70px_rgba(204,255,0,0.3)] sm:-bottom-12 sm:left-[4%] sm:min-w-[260px] sm:-rotate-[7deg] sm:rounded-[28px] sm:px-7 sm:py-6"
              style={{ backgroundColor: meta.color, color: accentForeground }}
            >
              <p className="whitespace-nowrap font-display text-[31px] font-black leading-none sm:text-[70px]">100%</p>
              <p className="mt-0.5 whitespace-nowrap text-[9px] font-black opacity-65 sm:text-[17px]">
                {ui.mobileFirst}
              </p>
            </div>
            <div className="absolute bottom-[11%] right-[24%] z-20 rounded-[14px] bg-black p-3 text-[#25A7F2] shadow-[0_24px_80px_rgba(0,0,0,0.5)] sm:-bottom-12 sm:right-[18%] sm:rounded-[28px] sm:p-7">
              <Braces className="h-8 w-8 sm:h-[74px] sm:w-[74px]" strokeWidth={1.8} />
            </div>
            <div
              className="absolute bottom-[14%] right-[8%] z-30 hidden rounded-[24px] bg-black p-5 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:-right-7 sm:bottom-[18%] sm:block"
              style={{ color: meta.color }}
            >
              <Sparkles className="h-14 w-14" strokeWidth={1.7} />
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10 -mt-12 h-24 bg-white [clip-path:ellipse(78%_52%_at_50%_100%)] sm:-mt-16 sm:h-28" />

      <section className="relative bg-white px-5 pb-24 pt-16 text-[#08080f] sm:px-8 sm:pb-32 sm:pt-20 lg:px-12">
        <div className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 font-display text-[clamp(5rem,17vw,14rem)] font-black uppercase leading-none text-black/[0.025]">
          DIGITAL
        </div>
        <div className="relative mx-auto max-w-[1240px] text-center">
          <SectionLabel color={meta.color}>{ui.statementLabel}</SectionLabel>
          <h2 className={`mx-auto max-w-[900px] ${SECTION_TITLE}`}>
            {ui.statementTitle}
          </h2>
          <div className="relative mx-auto mt-10 max-w-[1120px] text-[16px] font-semibold leading-[1.76] text-black sm:text-[18px] md:text-[20px] md:leading-[1.68]">
            <p className="[text-wrap:balance]">
              {statementParts[0]}{" "}
              <InlineTag color="#8b5cf6" rotate="-rotate-6">{profile.tags[0]}</InlineTag>{" "}
              {statementParts[1]}{" "}
              <InlineTag color={meta.color} rotate="rotate-3">{profile.tags[1]}</InlineTag>{" "}
              {statementParts[2]}
            </p>
            <p className="mt-8 [text-wrap:balance]">
              {audienceParts[0]}{" "}
              <InlineTag color={meta.color} dark rotate="rotate-3">{profile.tags[2]}</InlineTag>{" "}
              {audienceParts[1]}{" "}
              <InlineTag color={meta.color} rotate="-rotate-3">{ui.mobileFirst}</InlineTag>{" "}
              {audienceParts[2]}
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-[1030px] items-end gap-8 text-left md:grid-cols-[0.65fr_1.35fr]">
            <div className="relative min-h-[190px] overflow-hidden rounded-[20px] bg-[#f1f2f5] p-5 shadow-[0_20px_55px_rgba(0,0,0,0.10)] sm:min-h-[220px] sm:rounded-[24px] sm:p-7">
              <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-25 blur-2xl" style={{ backgroundColor: meta.color }} />
              <p className="font-display text-[46px] font-black leading-none tracking-tight text-black sm:text-[64px]">3×</p>
              <p className="mt-2 max-w-[130px] text-[12px] font-semibold leading-snug text-black/50 sm:text-[13px]">
                {profile.heroCardTitle}
              </p>
            </div>
            <p className="pb-2 text-[15px] font-semibold leading-[1.75] text-black/52 sm:text-[18px]">
              {ui.statementText} {ui.audienceText}
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#08080f] pb-24 pt-40 sm:pb-32 sm:pt-52">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-white [clip-path:ellipse(76%_72%_at_50%_0%)] sm:h-40" />
        <div
          className="absolute left-[16%] top-8 z-10 w-[180px] rotate-3 overflow-hidden rounded-[20px] p-5 shadow-[0_20px_55px_rgba(0,0,0,0.10)] sm:left-[22%] sm:top-12 sm:w-[210px] sm:rounded-[24px] sm:p-7"
          style={{ backgroundColor: meta.color, color: accentForeground }}
        >
          <p className="font-display text-[46px] font-black leading-none tracking-tight sm:text-[64px]">100%</p>
          <p className="mt-2 max-w-[130px] text-[12px] font-semibold leading-snug opacity-55 sm:text-[13px]">
            {profile.tags[0]}
          </p>
        </div>
        <div
          className="pointer-events-none absolute -right-48 top-10 h-[560px] w-[560px] rounded-full opacity-[0.12] blur-[120px]"
          style={{ backgroundColor: meta.color }}
        />
        <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">
          <SectionLabel dark color={meta.color}>{ui.audienceLabel}</SectionLabel>
          <div className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <h2 className={`max-w-[720px] ${SECTION_TITLE}`}>
              {ui.audienceTitle}
            </h2>
            <p className={`max-w-[680px] text-white/46 lg:justify-self-end ${BODY_TEXT}`}>
              {ui.audienceText}
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-[1450px] snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-5 [scrollbar-width:none] sm:px-8 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-12 [&::-webkit-scrollbar]:hidden">
          {profile.audiences.map((item, index) => {
            const Icon = AUDIENCE_ICONS[index];
            const active = index === 1;
            return (
              <article
                key={item}
                className={`group relative min-h-[248px] w-[66vw] max-w-[264px] shrink-0 snap-center overflow-hidden rounded-[22px] border p-5 transition-transform duration-500 hover:-translate-y-2 md:min-h-[304px] md:w-[288px] md:max-w-none md:p-6 lg:w-auto ${
                  active ? "" : "border-white/10 bg-[#11111b] text-white"
                }`}
                style={active ? { backgroundColor: meta.color, borderColor: meta.color, color: accentForeground } : undefined}
              >
                {!active && index === 0 && (
                  <>
                    <div className="absolute -bottom-24 right-[-26%] h-[270px] w-[270px] rounded-full bg-[radial-gradient(circle_at_36%_34%,#ffb12e_0%,#b54a24_38%,rgba(139,47,40,0.38)_61%,transparent_72%)] opacity-90 blur-[2px] transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute -bottom-10 right-2 h-44 w-44 rounded-full bg-[#f2a62a]/30 blur-3xl" />
                  </>
                )}
                {active && (
                  <>
                    <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/24 blur-2xl" />
                    <div className="absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-[#fff700]/32 blur-3xl" />
                    <div className="absolute bottom-12 right-[-9%] h-28 w-28 rotate-12 rounded-[2rem] border border-black/8 bg-white/16" />
                  </>
                )}
                {!active && index === 2 && (
                  <>
                    <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,#ffe82d_0%,rgba(255,214,28,0.8)_22%,rgba(152,119,17,0.2)_55%,transparent_72%)] blur-[4px]" />
                    <div className="absolute -bottom-24 right-[-15%] h-72 w-60 rounded-full bg-[radial-gradient(circle_at_35%_35%,#ef54d8_0%,#7d2bc3_42%,rgba(79,26,127,0.24)_68%,transparent_76%)] opacity-90" />
                  </>
                )}
                {!active && index === 3 && (
                  <>
                    <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_40%_46%,#3258b8_0%,#49227e_43%,rgba(42,22,78,0.18)_68%,transparent_76%)]" />
                    <div className="absolute -bottom-32 right-[-18%] h-64 w-64 rounded-full bg-[radial-gradient(circle_at_40%_35%,#829d34_0%,rgba(78,96,30,0.56)_40%,transparent_72%)] opacity-80" />
                  </>
                )}

                <div
                  className={`absolute inset-0 ${
                    active
                      ? "bg-[linear-gradient(180deg,transparent_35%,rgba(255,255,255,0.04)_100%)]"
                      : "bg-[linear-gradient(180deg,transparent_25%,rgba(6,6,12,0.04)_48%,rgba(6,6,12,0.38)_100%)]"
                  }`}
                />

                <span className="relative z-10 font-display text-[13px] font-black opacity-55">#{index + 1}</span>
                <div
                  className={`absolute right-5 top-5 z-10 grid h-[58px] w-[58px] rotate-[8deg] place-items-center rounded-[15px] border shadow-[0_15px_40px_rgba(0,0,0,0.22)] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-105 md:h-[70px] md:w-[70px] ${
                    active ? "border-white/50 bg-white/75" : "border-white/5 bg-[#090914]/90 shadow-[0_16px_35px_rgba(0,0,0,0.32)]"
                  }`}
                >
                  <Icon size={43} strokeWidth={1.7} style={{ color: active ? accentForeground : meta.color }} />
                </div>
                <div className="relative z-10 mt-8 md:mt-10">
                  <h3 className="max-w-[260px] font-display text-[20px] font-black leading-[1.03] tracking-tight md:text-[27px]">
                    {item}
                  </h3>
                  <p className={`mt-4 max-w-[280px] text-[13px] font-semibold leading-[1.45] opacity-75 md:text-[14px]`}>
                    {ui.benefits[index].description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-[#08080f] px-5 pb-28 sm:px-8 sm:pb-36 lg:px-12">
        <div className="mx-auto max-w-[1450px]">
          <SectionLabel dark color={meta.color}>{ui.benefitsLabel}</SectionLabel>
          <h2 className={`max-w-[950px] ${SECTION_TITLE}`}>
            {ui.benefitsTitle}
          </h2>
          <div className="mt-11 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {ui.benefits.map((benefit, index) => {
              const Icon = BENEFIT_ICONS[index];
              const active = index === 0;
              return (
                <article
                  key={benefit.title}
                  className={`relative min-h-[142px] overflow-hidden rounded-[14px] border p-4 transition-transform duration-300 hover:-translate-y-1 md:min-h-[190px] md:rounded-[16px] md:p-6 ${
                    active ? "" : "border-white/10 bg-[#15151c] text-white"
                  }`}
                  style={active ? { backgroundColor: meta.color, borderColor: meta.color, color: accentForeground } : undefined}
                >
                  <div className={`grid h-8 w-8 place-items-center rounded-full md:h-10 md:w-10 ${active ? "bg-black/15" : "bg-white/10"}`}>
                    <Icon size={20} />
                  </div>
                  <span className="absolute right-4 top-4 font-display text-[28px] font-black leading-none opacity-[0.1] md:right-6 md:top-5 md:text-[40px]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 text-[15px] font-black leading-snug md:text-[17px]">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-[12px] font-semibold leading-[1.45] opacity-55 md:text-[13px]">
                    {benefit.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <div className="h-14 bg-white [clip-path:ellipse(72%_62%_at_50%_100%)] sm:h-24" />

      <section className="relative bg-white px-5 pb-28 pt-16 text-[#08080f] sm:px-8 sm:pb-36 sm:pt-20 lg:px-12">
        <div className="mx-auto max-w-[1360px]">
          <SectionLabel color={meta.color}>{ui.modulesLabel}</SectionLabel>
          <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <h2 className={`max-w-[900px] ${SECTION_TITLE}`}>
              {fillIndustry(ui.modulesTitle, profile.title)}
            </h2>
            <p className="max-w-[570px] text-[14px] font-medium leading-[1.7] text-black/52 lg:justify-self-end lg:text-[16px]">
              {ui.moduleDescription}
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {profile.features.map((feature, index) => {
              const Icon = MODULE_ICONS[index];
              const dark = index === 0 || index === 3;
              return (
                <article
                  key={feature}
                  className={`relative min-h-[230px] overflow-hidden rounded-[1.7rem] p-6 sm:min-h-[270px] sm:p-8 ${
                    dark ? "bg-[#0b0b12] text-white" : "bg-[#eef0f3] text-[#08080f]"
                  }`}
                  style={index === 1 ? { backgroundColor: meta.color, color: accentForeground } : undefined}
                >
                  <div className="flex items-start justify-between gap-5">
                    <span className="font-display text-[13px] font-black opacity-38">0{index + 1}</span>
                    <div className={`grid h-12 w-12 place-items-center rounded-[0.95rem] ${dark ? "bg-white/8" : "bg-white/65"}`}>
                      <Icon size={22} />
                    </div>
                  </div>
                  <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8">
                    <h3 className="font-display text-[25px] font-black leading-[1.02] tracking-[-0.025em] [overflow-wrap:anywhere] sm:text-[30px]">
                      {feature}
                    </h3>
                    <p className={`mt-3 max-w-[520px] text-[12px] font-medium leading-relaxed ${dark ? "text-white/42" : index === 1 ? "opacity-60" : "text-black/48"}`}>
                      {ui.moduleDescription}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 pb-20 sm:px-7 sm:pb-28">
        <div className="relative mx-auto grid max-w-[1450px] overflow-hidden rounded-[2rem] bg-[#08080f] text-white shadow-[0_35px_90px_rgba(10,10,20,0.16)] sm:rounded-[3rem] lg:grid-cols-[0.88fr_1.12fr]">
          <div
            className="pointer-events-none absolute -bottom-64 -right-40 h-[720px] w-[720px] rounded-full opacity-40 blur-[115px]"
            style={{ backgroundColor: meta.color }}
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_80%_at_100%_80%,rgba(118,28,206,0.62)_0%,rgba(59,17,116,0.34)_47%,transparent_76%)]" />

          <div className="relative z-10 px-6 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
            <SectionLabel dark color={meta.color}>{ui.benefitsLabel}</SectionLabel>
            <h2 className={`max-w-[620px] ${SECTION_TITLE}`}>
              {ui.benefitsTitle}
            </h2>
            <p className={`mt-6 max-w-[580px] text-white/48 ${BODY_TEXT}`}>
              {ui.statementText}
            </p>

            <div className="mt-8 space-y-3">
              {ui.benefits.slice(0, 3).map((benefit) => (
                <div key={benefit.title} className="flex items-center gap-3 text-[13px] font-bold text-white/72 sm:text-[14px]">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full" style={{ backgroundColor: meta.color, color: accentForeground }}>
                    <CheckCircle2 size={14} strokeWidth={3} />
                  </span>
                  {benefit.title}
                </div>
              ))}
            </div>

            <div className="mt-9">
              <AccentLink href={contactHref} color={meta.color} inverse>
                {ui.discuss}
              </AccentLink>
            </div>
          </div>

          <div className="relative min-h-[430px] px-5 pb-16 sm:min-h-[560px] sm:px-10 lg:min-h-0 lg:px-8 lg:py-20">
            <div className="absolute left-4 top-4 z-20 -rotate-6 rounded-[1rem] bg-[#8650ea] px-5 py-4 text-white shadow-2xl sm:left-7 sm:top-16">
              <p className="font-display text-[28px] font-black leading-none sm:text-[38px]">−0</p>
              <p className="mt-2 text-[8px] font-black uppercase tracking-[0.18em] text-white/68">{profile.tags[2]}</p>
            </div>

            <div className="relative mx-auto mt-14 w-full max-w-[680px] rotate-2 overflow-hidden rounded-[2rem] border-[10px] border-black bg-black shadow-[0_38px_80px_rgba(0,0,0,0.5)] sm:mt-10 lg:mt-12">
              <div className="relative aspect-[16/11]">
                <Image
                  src={meta.image}
                  alt={profile.heroCardTitle}
                  fill
                  sizes="(max-width: 1024px) 88vw, 48vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(5,5,10,0.62)_100%)]" />
                <div className="absolute inset-x-5 bottom-5 -rotate-1 rounded-[1.35rem] bg-white/[0.91] p-5 text-black backdrop-blur-xl sm:inset-x-7 sm:bottom-7 sm:p-7">
                  <p className="font-display text-[25px] font-black leading-[0.96] tracking-[-0.03em] sm:text-[34px]">
                    {profile.heroCardTitle}
                  </p>
                  <p className="mt-3 text-[12px] font-semibold leading-relaxed text-black/52 sm:text-[14px]">
                    {profile.heroCardText}
                  </p>
                </div>
              </div>
            </div>

            <div
              className="absolute bottom-8 right-5 z-20 rotate-3 rounded-[1rem] px-5 py-4 shadow-2xl sm:bottom-12 sm:right-8 sm:px-7"
              style={{ backgroundColor: meta.color, color: accentForeground }}
            >
              <p className="font-display text-[27px] font-black leading-none sm:text-[38px]">1</p>
              <p className="mt-1 text-[8px] font-black uppercase tracking-[0.16em] opacity-60">{profile.tags[1]}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="industry-process" className="relative overflow-hidden bg-[#08080f] px-5 py-28 sm:px-8 sm:py-36 lg:px-12">
        <div
          className="pointer-events-none absolute -left-48 top-1/4 h-[620px] w-[620px] rounded-full opacity-[0.1] blur-[130px]"
          style={{ backgroundColor: meta.color }}
        />
        <div className="pointer-events-none absolute -right-52 top-[12%] h-[620px] w-[620px] rounded-full bg-[#6f2ae8]/20 blur-[135px]" />
        <div className="pointer-events-none absolute left-1/2 top-16 -translate-x-1/2 font-display text-[clamp(5rem,14vw,12rem)] font-black uppercase leading-none text-white/[0.035]">
          PROCESS
        </div>
        <div className="relative mx-auto max-w-[1280px]">
          <SectionLabel dark color={meta.color}>{ui.processLabel}</SectionLabel>
          <h2 className={`max-w-[980px] ${SECTION_TITLE}`}>
            {ui.processTitle}
          </h2>

          <div className="relative mt-14 space-y-5 sm:mt-20">
            <div
              className="absolute bottom-10 left-[1.38rem] top-8 w-px sm:left-1/2"
              style={{ background: `linear-gradient(${meta.color}, rgba(255,255,255,0.08))` }}
            />
            {ui.process.map((step, index) => (
              <div
                key={step.title}
                className={`relative flex pl-16 sm:w-[calc(50%+1px)] sm:pl-0 ${
                  index % 2 === 0 ? "sm:ml-auto sm:justify-start sm:pl-10" : "sm:mr-auto sm:justify-end sm:pr-10"
                }`}
              >
                <span
                  className={`absolute left-[1.03rem] top-8 h-3 w-3 rounded-full shadow-[0_0_20px_currentColor] sm:left-auto ${
                    index % 2 === 0 ? "sm:-left-[6px]" : "sm:-right-[6px]"
                  }`}
                  style={{ backgroundColor: meta.color, color: meta.color }}
                />
                <article className="w-full rounded-[1.5rem] border border-white/9 bg-white/[0.045] p-6 sm:max-w-[520px] sm:p-8">
                  <div className="flex items-start justify-between gap-5">
                    <span
                      className="inline-flex -rotate-3 rounded-[0.65rem] px-3 py-2 font-display text-[15px] font-black"
                      style={{
                        backgroundColor: index === 1 ? "#a78bfa" : meta.color,
                        color: index === 1 ? contrastText("#a78bfa") : accentForeground,
                      }}
                    >
                      #{index + 1}
                    </span>
                    <Clock3 className="text-white/15" size={23} />
                  </div>
                  <h3 className="mt-6 font-display text-[24px] font-black leading-[1.03] tracking-[-0.02em] sm:text-[29px]">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-[13px] font-medium leading-[1.7] text-white/43 sm:text-[14px]">
                    {step.description}
                  </p>
                  <div className="mt-6 border-t border-white/9 pt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white/34">
                    {ui.result}:{" "}
                    <span className="ml-2 rounded-full px-3 py-1.5" style={{ backgroundColor: meta.color, color: accentForeground }}>
                      {step.result}
                    </span>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-24 text-[#08080f] sm:px-8 sm:py-32 lg:px-12">
        <div className="mx-auto max-w-[1360px]">
          <SectionLabel color={meta.color}>{ui.resultLabel}</SectionLabel>
          <h2 className={`max-w-[980px] ${SECTION_TITLE}`}>
            {ui.resultsTitle}
          </h2>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ui.results.map((result, index) => (
              <article
                key={result}
                className={`min-h-[190px] rounded-[1.4rem] p-6 ${
                  index === 0 ? "" : index === 2 ? "bg-[#08080f] text-white" : "bg-[#eff0f3] text-[#08080f]"
                }`}
                style={index === 0 ? { backgroundColor: meta.color, color: accentForeground } : undefined}
              >
                <CheckCircle2 size={22} className="opacity-55" />
                <p className="mt-12 font-display text-[21px] font-black leading-[1.06] tracking-[-0.02em] [overflow-wrap:anywhere]">
                  {result}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 pb-28 text-[#08080f] sm:px-8 sm:pb-36 lg:px-12">
        <div className="mx-auto max-w-[1120px]">
          <SectionLabel color={meta.color}>{ui.faqLabel}</SectionLabel>
          <h2 className={`max-w-[900px] ${SECTION_TITLE}`}>
            {ui.faqTitle}
          </h2>
          <div className="mt-10 border-t border-black/10">
            {ui.faq.map((item, index) => (
              <details key={item.question} className="group border-b border-black/10" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-[19px] font-black leading-tight marker:hidden sm:py-7 sm:text-[23px]">
                  <span>{item.question}</span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#eff0f3] transition-transform duration-300 group-open:rotate-180">
                    <ChevronDown size={18} />
                  </span>
                </summary>
                <p className="max-w-[850px] pb-7 pr-10 text-[14px] font-medium leading-[1.75] text-black/55 sm:text-[16px]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 pb-5 sm:px-6 sm:pb-7">
        <div className="relative mx-auto max-w-[1450px] overflow-hidden rounded-[2rem] bg-[#08080f] px-5 py-20 text-center text-white sm:rounded-[2.8rem] sm:px-10 sm:py-28">
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[120px]"
            style={{ backgroundColor: meta.color }}
          />
          <div className="relative mx-auto max-w-[1050px]">
            <p className="text-[10px] font-black uppercase tracking-[0.28em]" style={{ color: meta.color }}>
              {ui.ctaLabel}
            </p>
            <h2 className="font-display mt-5 text-[34px] font-black uppercase leading-[0.92] tracking-[-0.04em] [overflow-wrap:anywhere] sm:text-[48px] md:text-[62px]">
              {ui.ctaTitle}
            </h2>
            <p className="mx-auto mt-6 max-w-[720px] text-[14px] font-medium leading-[1.7] text-white/48 sm:text-[16px]">
              {ui.ctaText}
            </p>
            <div className="mt-9">
              <AccentLink href={contactHref} color={meta.color} inverse>
                {ui.startProject}
              </AccentLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
