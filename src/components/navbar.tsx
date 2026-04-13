"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "@/components/language-switcher";
import { FaViber, FaTelegram, FaFacebookMessenger, FaWhatsapp } from "react-icons/fa";
import { Layers, Monitor, ShoppingBag, Code2, LifeBuoy, Diamond, Menu, X } from "lucide-react";

const SERVICE_LINKS = [
  { key: "landing", Icon: Layers,      color: "#6484f5", bg: "rgba(100,132,245,0.12)" },
  { key: "website", Icon: Monitor,     color: "#22d3ee", bg: "rgba(34,211,238,0.10)"  },
  { key: "store",   Icon: ShoppingBag, color: "#f472b6", bg: "rgba(244,114,182,0.10)" },
  { key: "webapp",  Icon: Code2,       color: "#a78bfa", bg: "rgba(167,139,250,0.10)" },
  { key: "support", Icon: LifeBuoy,    color: "#34d399", bg: "rgba(52,211,153,0.10)"  },
  { key: "igaming", Icon: Diamond,     color: "#f0b819", bg: "rgba(240,184,25,0.10)"  },
] as const;

function ServicesDropdown({ locale, label, open, onOpenChange }: {
  locale: string; label: string; open: boolean; onOpenChange: (v: boolean) => void;
}) {
  return (
    <button
      onMouseEnter={() => onOpenChange(true)}
      onClick={() => onOpenChange(!open)}
      className="group relative flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary"
    >
      {label}
      <svg
        className="mt-0.5 transition-transform duration-200"
        style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
      <span className="bg-primary/90 absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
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

function MenuIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      {isOpen ? (
        <motion.span
          key="x"
          initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center"
        >
          <X size={18} strokeWidth={2.5} />
        </motion.span>
      ) : (
        <motion.span
          key="menu"
          initial={{ opacity: 0, rotate: 90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: -90, scale: 0.6 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center"
        >
          <Menu size={18} strokeWidth={2} />
        </motion.span>
      )}
    </AnimatePresence>
  );
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== "undefined" ? window.scrollY > 40 : false
  );
  const megaRef = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const t = useTranslations("nav");
  const ts = useTranslations("navServices");
  void usePathname();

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
        className="fixed left-1/2 z-[97] w-[95%] max-w-7xl -translate-x-1/2"
        style={{
          top: "max(1rem, env(safe-area-inset-top))",
          willChange: "transform",
          transform: "translateX(-50%) translateZ(0)",
        }}
      >
      <nav>
        <motion.div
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
          className={`flex h-20 items-center justify-between border border-transparent px-4 sm:px-8 transition-[border-radius] duration-300 ${servicesOpen ? "rounded-t-2xl rounded-b-none" : "rounded-2xl"}`}
        >
          <motion.div whileHover="hovered" initial="idle">
            <Link href={`/${locale}`} className="flex items-center gap-2.5">
              <motion.div
                variants={{
                  idle: { boxShadow: "0 0 0px rgba(168,85,247,0), inset 0 1px 0 rgba(255,255,255,0.06)" },
                  hovered: { boxShadow: "0 0 24px rgba(168,85,247,0.5), inset 0 1px 0 rgba(255,255,255,0.10)" },
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"
              >
                <span className="text-primary absolute top-[2px] right-[2px] select-none font-black font-display text-5xl leading-none drop-shadow-[0_0_15px_rgba(168,85,247,0.6)] [clip-path:polygon(0%_0%,100%_0%,100%_45%,95%_50%,100%_55%,100%_100%,0%_100%,0%_55%,5%_50%,0%_45%)]">
                  U
                </span>
                <span className="absolute bottom-[2px] left-[2px] select-none font-black font-display text-5xl leading-none text-white mix-blend-difference [clip-path:polygon(0%_0%,100%_0%,100%_45%,95%_50%,100%_55%,100%_100%,0%_100%,0%_55%,5%_50%,0%_45%)]">
                  S
                </span>
              </motion.div>

              <div className="flex h-14 flex-col justify-center gap-0.5">
                <motion.span
                  variants={{ idle: { color: "rgba(255,255,255,1)" }, hovered: { color: "rgba(168,85,247,1)" } }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="font-display text-2xl leading-none font-bold tracking-tighter"
                >
                  UPLINK
                </motion.span>
                <motion.span
                  variants={{ idle: { opacity: 0.2 }, hovered: { opacity: 0.55 } }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="font-display text-2xl leading-none font-bold tracking-tighter text-white"
                >
                  STUDIO
                </motion.span>
              </div>
            </Link>
          </motion.div>

          <div className="hidden items-center gap-8 md:flex">
            <ServicesDropdown locale={locale} label={t("services")} open={servicesOpen} onOpenChange={setServicesOpen} />
            <a href="#portfolio" className="group relative text-sm font-medium transition-colors hover:text-primary">
              <AnimatedLabel locale={locale} text={t("portfolio")} />
              <span className="bg-primary/90 absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
            <a href="#about" className="group relative text-sm font-medium transition-colors hover:text-primary">
              <AnimatedLabel locale={locale} text={t("about")} />
              <span className="bg-primary/90 absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
            <motion.a
              href="#contact"
              initial="rest"
              whileHover="hover"
              className="relative overflow-hidden rounded-full px-5 py-2 text-sm font-bold text-dark"
              style={{ background: "white", boxShadow: "0 0 16px rgba(255,255,255,0.12)" }}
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
              className="group flex items-center gap-2 rounded-full border border-[#CCFF00]/25 bg-[#CCFF00]/6 px-3.5 py-2 text-sm font-bold tracking-wide text-[#CCFF00]/80 transition-all hover:border-[#CCFF00]/50 hover:bg-[#CCFF00]/12 hover:text-[#CCFF00]"
            >
              <span className="flex h-4 w-4 items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M5 0L6.5 3.5L10 5L6.5 6.5L5 10L3.5 6.5L0 5L3.5 3.5L5 0Z" fill="currentColor" />
                </svg>
              </span>
              <AnimatedLabel locale={locale} text={t("agencies")} />
            </Link>
            <LanguageSwitcher />
          </div>

          {/* Burger button */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setIsMenuOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <MenuIcon isOpen={isMenuOpen} />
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
            onMouseLeave={() => { setServicesOpen(false); setHoveredKey(null); }}
          >
            <div className="grid grid-cols-3 gap-px bg-white/[0.05] lg:grid-cols-6">
              {SERVICE_LINKS.map((s) => (
                <Link
                  key={s.key}
                  href={`/${locale}/services/${s.key}`}
                  onClick={() => { setServicesOpen(false); setHoveredKey(null); }}
                  onMouseEnter={() => setHoveredKey(s.key)}
                  onMouseLeave={() => setHoveredKey(null)}
                  className="group flex flex-col items-start gap-3 bg-[#0a0a15] px-5 py-5 transition-colors duration-150"
                  style={{
                    background: hoveredKey === s.key ? "rgba(255,255,255,0.04)" : "#0a0a15",
                  }}
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-110"
                    style={{ background: s.bg }}
                  >
                    <s.Icon size={17} color={s.color} strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="mb-0.5 text-[14px] font-semibold text-white/85 transition-colors group-hover:text-white">
                      {ts(s.key)}
                    </p>
                    <p className="text-[14px] leading-snug text-white/30">{ts(`${s.key}Desc`)}</p>
                  </div>
                  <div
                    className="h-px w-0 transition-all duration-300 group-hover:w-full"
                    style={{ background: s.color, opacity: 0.5 }}
                  />
                </Link>
              ))}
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
            className="fixed inset-0 z-[96] overflow-hidden md:hidden"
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
                  { label: "Viber",     Icon: FaViber,            color: "#7360F2" },
                  { label: "Telegram",  Icon: FaTelegram,         color: "#2AABEE" },
                  { label: "Messenger", Icon: FaFacebookMessenger, color: "#0084FF" },
                  { label: "WhatsApp",  Icon: FaWhatsapp,         color: "#25D366" },
                ].map(({ label, Icon, color }) => (
                  <a
                    key={label}
                    href="#contact"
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
                  { href: "#contact",                    label: t("contact"),   isAnchor: true,  accent: true },
                  { href: `/${locale}/services/igaming`, label: t("igaming"),   isAnchor: false, gold: true   },
                  { href: `/${locale}/agencies`,         label: t("agencies"),  isAnchor: false, lime: true   },
                ].map((item, i) => {
                  const textCls = item.gold
                    ? "text-[#ffd968]"
                    : item.lime ? "text-[#CCFF00]/85"
                    : item.accent ? "text-primary"
                    : "text-white/55 group-hover:text-white";

                  const inner = (
                    <span className={`flex items-center gap-3 text-[19px] font-bold leading-none tracking-tight transition-colors duration-150 ${textCls}`}>
                      <span className="w-4 shrink-0 font-mono text-[14px] font-normal tracking-widest text-white/15">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {item.gold && <span className="text-[14px] text-[#f0b819]/55">♦</span>}
                      {item.lime && <span className="text-[14px] text-[#CCFF00]/50">✦</span>}
                      {item.label}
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
                        <a href={item.href} onClick={() => setIsMenuOpen(false)} className="group block">{inner}</a>
                      ) : (
                        <Link href={item.href} onClick={() => setIsMenuOpen(false)} className="group block">{inner}</Link>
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
