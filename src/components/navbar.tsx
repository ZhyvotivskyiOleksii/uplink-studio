"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "@/components/language-switcher";
import { FaViber, FaTelegram, FaFacebookMessenger, FaWhatsapp } from "react-icons/fa";
import { TELEGRAM_URL } from "@/lib/contact-links";
import { Layers, Monitor, ShoppingBag, Code2, LifeBuoy, Zap, Feather } from "lucide-react";

const SERVICE_LINKS = [
  { key: "landing", Icon: Layers,      color: "#6484f5", bg: "rgba(100,132,245,0.12)" },
  { key: "website", Icon: Monitor,     color: "#22d3ee", bg: "rgba(34,211,238,0.10)"  },
  { key: "store",   Icon: ShoppingBag, color: "#f472b6", bg: "rgba(244,114,182,0.10)" },
  { key: "webapp",  Icon: Code2,       color: "#a78bfa", bg: "rgba(167,139,250,0.10)" },
  { key: "support", Icon: LifeBuoy,    color: "#34d399", bg: "rgba(52,211,153,0.10)"  },
  { key: "integrations", Icon: Zap, color: "#22d3ee", bg: "rgba(34,211,238,0.10)" },
] as const;

function ServicesDropdown({
  label,
  open,
  active,
  onOpenChange,
  onCancelClose,
  onScheduleClose,
}: {
  label: string;
  open: boolean;
  active: boolean;
  onOpenChange: (v: boolean) => void;
  onCancelClose: () => void;
  onScheduleClose: () => void;
}) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-haspopup="menu"
      onMouseEnter={() => {
        onCancelClose();
        onOpenChange(true);
      }}
      onMouseLeave={onScheduleClose}
      onClick={() => onOpenChange(!open)}
      className={`group relative flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary ${active || open ? "text-primary" : "text-white"}`}
    >
      {label}
      <svg
        className="mt-0.5 transition-transform duration-200"
        style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
      <span className={`bg-primary/90 absolute -bottom-1 left-0 h-px w-full origin-left transition-transform duration-300 ${active || open ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
    </button>
  );
}

function AnimatedLabel({ locale, text }: { locale: string; text: string }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={`${locale}-${text}`}
        initial={{ opacity: 0, y: 3 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -3 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="inline-block"
      >
        {text}
      </motion.span>
    </AnimatePresence>
  );
}


export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [activeHash, setActiveHash] = useState("");
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== "undefined" ? window.scrollY > 40 : false
  );
  const megaRef = useRef<HTMLDivElement>(null);
  const servicesCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const locale = useLocale();
  const t = useTranslations("nav");
  const ts = useTranslations("navServices");
  const pathname = usePathname();
  const homePath = `/${locale}`;
  const servicesActive = pathname.startsWith(`${homePath}/services/`);
  const blogActive = pathname === `${homePath}/blog` || pathname.startsWith(`${homePath}/blog/`);
  const agenciesActive = pathname === `${homePath}/agencies` || pathname.startsWith(`${homePath}/agencies/`);
  const aboutActive = pathname === `${homePath}/about` || pathname.startsWith(`${homePath}/about/`);
  const contactActive = pathname === homePath && activeHash === "#contact";

  const cancelServicesClose = () => {
    if (servicesCloseTimer.current) {
      clearTimeout(servicesCloseTimer.current);
      servicesCloseTimer.current = null;
    }
  };

  const closeServices = () => {
    cancelServicesClose();
    setServicesOpen(false);
    setHoveredKey(null);
  };

  const scheduleServicesClose = () => {
    cancelServicesClose();
    servicesCloseTimer.current = setTimeout(closeServices, 120);
  };

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
        setHoveredKey(null);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  useEffect(() => () => cancelServicesClose(), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflowY = "scroll"; // keep scrollbar width to avoid layout shift
    } else {
      const scrollY = Math.abs(parseInt(document.body.style.top || "0"));
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflowY = "";
      window.scrollTo(0, scrollY);
    }
    return () => {
      const scrollY = Math.abs(parseInt(document.body.style.top || "0"));
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflowY = "";
      if (scrollY) window.scrollTo(0, scrollY);
    };
  }, [isMenuOpen]);

  return (
    <>
      <div
        ref={megaRef}
        onMouseLeave={scheduleServicesClose}
        className="fixed left-1/2 top-0 z-[97] w-full max-w-7xl md:top-4 md:w-[95%]"
        style={{ transform: "translateX(-50%)" }}
      >
      <nav>
        <motion.div
          initial={{
            backgroundColor: "rgba(7,7,13,0)",
            backdropFilter: "blur(0px)",
            borderColor: "rgba(255,255,255,0)",
            boxShadow: "0 0 0px rgba(0,0,0,0)",
          }}
          animate={scrolled || servicesOpen ? {
            backgroundColor: "rgba(7,7,13,0.88)",
            backdropFilter: "blur(20px)",
            borderColor: "rgba(255,255,255,0.07)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
          } : {
            backgroundColor: "rgba(7,7,13,0)",
            backdropFilter: "blur(0px)",
            borderColor: "rgba(255,255,255,0)",
            boxShadow: "0 0 0px rgba(0,0,0,0)",
          }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className={`flex h-20 items-center justify-between border border-transparent px-5 sm:px-8 transition-[border-radius] duration-300 ${servicesOpen ? "rounded-none md:rounded-t-2xl md:rounded-b-none" : "rounded-none md:rounded-2xl"}`}
        >
          <motion.div whileHover="hovered" initial="idle">
            <Link href={`/${locale}`} className="flex items-center gap-2.5">
              <motion.div
                variants={{
                  idle: { boxShadow: "0 0 0px rgba(168,85,247,0), inset 0 1px 0 rgba(255,255,255,0.06)" },
                  hovered: { boxShadow: "0 0 24px rgba(168,85,247,0.5), inset 0 1px 0 rgba(255,255,255,0.10)" },
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] md:h-14 md:w-14"
              >
                <span className="text-primary absolute top-[2px] right-[2px] select-none font-black font-display text-[38px] leading-none drop-shadow-[0_0_15px_rgba(168,85,247,0.6)] [clip-path:polygon(0%_0%,100%_0%,100%_45%,95%_50%,100%_55%,100%_100%,0%_100%,0%_55%,5%_50%,0%_45%)] md:text-5xl">
                  U
                </span>
                <span className="absolute bottom-[2px] left-[2px] select-none font-black font-display text-[38px] leading-none text-white mix-blend-difference [clip-path:polygon(0%_0%,100%_0%,100%_45%,95%_50%,100%_55%,100%_100%,0%_100%,0%_55%,5%_50%,0%_45%)] md:text-5xl">
                  S
                </span>
              </motion.div>

              <div className="flex h-11 flex-col justify-center gap-0.5 md:h-14">
                <motion.span
                  variants={{ idle: { color: "rgba(255,255,255,1)" }, hovered: { color: "rgba(168,85,247,1)" } }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="font-display text-[21px] leading-none font-bold tracking-tighter md:text-2xl"
                >
                  UPLINK
                </motion.span>
                <motion.span
                  variants={{ idle: { opacity: 0.2 }, hovered: { opacity: 0.55 } }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="font-display text-[21px] leading-none font-bold tracking-tighter text-white md:text-2xl"
                >
                  STUDIO
                </motion.span>
              </div>
            </Link>
          </motion.div>

          <div className="hidden items-center gap-8 lg:flex">
            <ServicesDropdown
              label={t("services")}
              open={servicesOpen}
              active={servicesActive}
              onOpenChange={setServicesOpen}
              onCancelClose={cancelServicesClose}
              onScheduleClose={scheduleServicesClose}
            />
            <Link
              href={`/${locale}/blog`}
              aria-current={blogActive ? "page" : undefined}
              onMouseEnter={closeServices}
              onClick={closeServices}
              className={`group relative flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-primary ${blogActive ? "text-primary" : "text-white"}`}
            >
              <Feather size={14} strokeWidth={1.8} className="text-[#CCFF00]/70 transition-transform duration-300 group-hover:-rotate-12 group-hover:text-[#CCFF00]" />
              <AnimatedLabel locale={locale} text={t("blog")} />
              <span className={`bg-primary/90 absolute -bottom-1 left-0 h-px w-full origin-left transition-transform duration-300 ${blogActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
            </Link>
            <Link
              href={`/${locale}/about`}
              aria-current={aboutActive ? "page" : undefined}
              onMouseEnter={closeServices}
              onClick={closeServices}
              className={`group relative text-sm font-medium transition-colors hover:text-primary ${aboutActive ? "text-primary" : "text-white"}`}
            >
              <AnimatedLabel locale={locale} text={t("about")} />
              <span className={`bg-primary/90 absolute -bottom-1 left-0 h-px w-full origin-left transition-transform duration-300 ${aboutActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
            </Link>
            <motion.a
              href={`/${locale}#contact`}
              onMouseEnter={closeServices}
              onClick={() => {
                closeServices();
                setActiveHash("#contact");
              }}
              initial="rest"
              whileHover="hover"
              className="relative overflow-hidden rounded-full px-5 py-2 text-sm font-bold text-dark"
              style={{
                background: "white",
                boxShadow: contactActive ? "0 0 24px rgba(168,85,247,0.72)" : "0 0 16px rgba(255,255,255,0.12)",
              }}
            >
              <motion.span
                variants={{
                  rest: { clipPath: "ellipse(0% 120% at 0% 50%)" },
                  hover: { clipPath: "ellipse(150% 120% at 0% 50%)" },
                }}
                transition={{ duration: 0.42, ease: "easeInOut" }}
                className="absolute inset-0 rounded-[inherit]"
                style={{ background: "#a855f7" }}
              />
              <span className="relative z-10">
                <AnimatedLabel locale={locale} text={t("contact")} />
              </span>
            </motion.a>
            <Link
              href={`/${locale}/agencies`}
              aria-current={agenciesActive ? "page" : undefined}
              onMouseEnter={closeServices}
              onClick={closeServices}
              className={`group flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-bold tracking-wide transition-all hover:border-[#CCFF00]/50 hover:bg-[#CCFF00]/12 hover:text-[#CCFF00] ${agenciesActive ? "border-[#CCFF00]/60 bg-[#CCFF00]/12 text-[#CCFF00] shadow-[0_0_18px_rgba(204,255,0,0.14)]" : "border-[#CCFF00]/25 bg-[#CCFF00]/6 text-[#CCFF00]/80"}`}
            >
              <span className="flex h-4 w-4 items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M5 0L6.5 3.5L10 5L6.5 6.5L5 10L3.5 6.5L0 5L3.5 3.5L5 0Z" fill="currentColor" />
                </svg>
              </span>
              <AnimatedLabel locale={locale} text={t("agencies")} />
            </Link>
            <div onMouseEnter={closeServices}>
              <LanguageSwitcher />
            </div>
          </div>

          {/* Burger button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((v) => !v)}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/75 transition-colors hover:bg-white/10 hover:text-white"
            >
              <span className="relative block h-4 w-5">
                <span
                  className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ease-out ${
                    isMenuOpen ? "translate-y-[7px] rotate-45" : "translate-y-0 rotate-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition-all duration-200 ease-out ${
                    isMenuOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
                  }`}
                />
                <span
                  className={`absolute left-0 top-[14px] h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ease-out ${
                    isMenuOpen ? "-translate-y-[7px] -rotate-45" : "translate-y-0 rotate-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </motion.div>
      </nav>

      {/* ── Mega menu — full width below navbar ── */}
      <AnimatePresence>
        {servicesOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-b-2xl border border-t-0 border-white/[0.07] bg-[#0a0a15]/95 backdrop-blur-xl"
            style={{ boxShadow: "0 20px 48px rgba(0,0,0,0.55)" }}
            onMouseEnter={cancelServicesClose}
            onMouseLeave={closeServices}
          >
            <div className="grid grid-cols-3 gap-px bg-white/[0.05] lg:grid-cols-6">
              {SERVICE_LINKS.map((s) => {
                const serviceHref = `/${locale}/services/${s.key}`;
                const serviceActive = pathname === serviceHref;

                return (
                  <Link
                    key={s.key}
                    href={serviceHref}
                    aria-current={serviceActive ? "page" : undefined}
                    onClick={closeServices}
                    onMouseEnter={() => {
                      cancelServicesClose();
                      setHoveredKey(s.key);
                    }}
                    onMouseLeave={() => setHoveredKey(null)}
                    className="group flex flex-col items-start gap-3 bg-[#0a0a15] px-5 py-5 transition-colors duration-150"
                    style={{
                      background: hoveredKey === s.key || serviceActive ? s.bg : "#0a0a15",
                      boxShadow: serviceActive ? `inset 0 -2px 0 ${s.color}` : "none",
                    }}
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-110"
                      style={{ background: s.bg }}
                    >
                      <s.Icon size={17} color={s.color} strokeWidth={1.8} />
                    </span>
                    <div>
                      <p className={`mb-0.5 text-[14px] font-semibold transition-colors group-hover:text-white ${serviceActive ? "text-white" : "text-white/85"}`}>
                        {ts(s.key)}
                      </p>
                      <p className="text-[14px] leading-snug text-white/30">{ts(`${s.key}Desc`)}</p>
                    </div>
                    <div
                      className={`h-px transition-all duration-300 group-hover:w-full ${serviceActive ? "w-full" : "w-0"}`}
                      style={{ background: s.color, opacity: serviceActive ? 0.9 : 0.5 }}
                    />
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      </div>

      {/* Mobile menu — slides from under the navbar, z-[96] sits above cookie/scroll buttons (z-[95]) */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.44, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-[96] overflow-hidden lg:hidden"
          >
            {/* Background */}
            <div className="absolute inset-0 bg-[#07070d]" />
            {/* Ambient glows */}
            <div className="pointer-events-none absolute -left-20 top-16 h-72 w-72 rounded-full bg-primary/8 blur-[110px]" />
            <div className="pointer-events-none absolute -right-10 bottom-20 h-56 w-56 rounded-full bg-[#f0b819]/6 blur-[90px]" />

            {/* Full-height layout — no scroll, everything fits */}
            <div className="absolute inset-x-0 top-[96px] bottom-0 flex flex-col px-6">

              {/* Socials — top */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.08, duration: 0.3 }}
                className="flex items-center gap-2 pt-4 pb-3"
              >
                {[
                  { label: "Viber",     Icon: FaViber,            color: "#7360F2", href: `/${locale}#contact` },
                  { label: "Telegram",  Icon: FaTelegram,         color: "#2AABEE", href: TELEGRAM_URL },
                  { label: "Messenger", Icon: FaFacebookMessenger, color: "#0084FF", href: `/${locale}#contact` },
                  { label: "WhatsApp",  Icon: FaWhatsapp,         color: "#25D366", href: `/${locale}#contact` },
                ].map(({ label, Icon, color, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={label === "Telegram" ? "_blank" : undefined}
                    rel={label === "Telegram" ? "noopener noreferrer" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-all hover:bg-white/[0.08]"
                  >
                    <Icon size={17} color={color} />
                  </a>
                ))}
              </motion.div>

              {/* Divider */}
              <div className="h-px w-full bg-white/[0.07]" />

              {/* Nav items — flex-1, space distributed evenly */}
              <nav className="flex flex-1 flex-col justify-evenly py-1">
                {[
                  { href: `/${locale}/services/landing`, label: ts("landing"),  isAnchor: false },
                  { href: `/${locale}/services/website`, label: ts("website"),  isAnchor: false },
                  { href: `/${locale}/services/store`,   label: ts("store"),    isAnchor: false },
                  { href: `/${locale}/services/webapp`,  label: ts("webapp"),   isAnchor: false },
                  { href: `/${locale}/services/support`, label: ts("support"),  isAnchor: false },
                  { href: `/${locale}/blog`,             label: t("blog"),      isAnchor: false, blog: true },
                  { href: `/${locale}/about`,            label: t("about"),     isAnchor: false },
                  { href: `/${locale}#contact`,           label: t("contact"),   isAnchor: true,  accent: true },
                  { href: `/${locale}/services/integrations`, label: ts("integrations"), isAnchor: false, cyan: true },
                  { href: `/${locale}/agencies`,         label: t("agencies"),  isAnchor: false, lime: true   },
                ].map((item, i) => {
                  const itemHash = item.href.includes("#") ? `#${item.href.split("#")[1]}` : "";
                  const itemPath = item.href.split("#")[0];
                  const itemActive = item.isAnchor
                    ? pathname === itemPath && activeHash === itemHash
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  const textCls = itemActive
                    ? "text-primary"
                    : item.cyan
                    ? "text-[#22d3ee]/85"
                    : item.blog ? "text-[#CCFF00]/85"
                    : item.lime ? "text-[#CCFF00]/85"
                    : item.accent ? "text-primary"
                    : "text-white/55 group-hover:text-white";

                  const inner = (
                    <span className="block">
                      <span className={`flex items-center gap-3 text-[19px] font-bold leading-none tracking-tight transition-colors duration-150 ${textCls}`}>
                        <span className="w-4 shrink-0 font-mono text-[14px] font-normal tracking-widest text-white/15">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {item.cyan && <span className="text-[14px] text-[#22d3ee]/55">⚡</span>}
                        {item.blog && <Feather size={15} className="text-[#CCFF00]/65" />}
                        {item.lime && <span className="text-[14px] text-[#CCFF00]/50">✦</span>}
                        {item.label}
                      </span>
                      <span className={`ml-7 mt-2 block h-px origin-left bg-primary transition-all duration-300 ${itemActive ? "w-14 scale-x-100 opacity-100" : "w-0 scale-x-0 opacity-0"}`} />
                    </span>
                  );

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 + i * 0.055, duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {item.isAnchor ? (
                        <a href={item.href} aria-current={itemActive ? "location" : undefined} onClick={() => setIsMenuOpen(false)} className="group block">{inner}</a>
                      ) : (
                        <Link href={item.href} aria-current={itemActive ? "page" : undefined} onClick={() => setIsMenuOpen(false)} className="group block">{inner}</Link>
                      )}
                    </motion.div>
                  );
                })}
              </nav>

              {/* Divider */}
              <div className="h-px w-full bg-white/[0.07]" />

              {/* Language — bottom */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.3 }}
                className="flex items-center justify-end py-4"
              >
                <LanguageSwitcher compact />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
