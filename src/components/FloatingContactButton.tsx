"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useLocale, useTranslations } from "next-intl";
import { ChevronDown } from "lucide-react";
import { FaTelegramPlane, FaViber, FaWhatsapp } from "react-icons/fa";
import { submitContact } from "@/lib/submit-contact";
import { TELEGRAM_URL, VIBER_URL, WHATSAPP_URL } from "@/lib/contact-links";
import { pushToDataLayer } from "@/lib/gtm";
import { reloadPageFromStart } from "@/lib/scroll-to-page-start";

/* ── Countries (Europe, no Russia) ── */
const COUNTRIES = [
  { code: "+380", flag: "🇺🇦", name: "Ukraine" },
  { code: "+48",  flag: "🇵🇱", name: "Poland" },
  { code: "+49",  flag: "🇩🇪", name: "Germany" },
  { code: "+33",  flag: "🇫🇷", name: "France" },
  { code: "+44",  flag: "🇬🇧", name: "United Kingdom" },
  { code: "+39",  flag: "🇮🇹", name: "Italy" },
  { code: "+34",  flag: "🇪🇸", name: "Spain" },
  { code: "+31",  flag: "🇳🇱", name: "Netherlands" },
  { code: "+32",  flag: "🇧🇪", name: "Belgium" },
  { code: "+420", flag: "🇨🇿", name: "Czech Republic" },
  { code: "+421", flag: "🇸🇰", name: "Slovakia" },
  { code: "+43",  flag: "🇦🇹", name: "Austria" },
  { code: "+41",  flag: "🇨🇭", name: "Switzerland" },
  { code: "+46",  flag: "🇸🇪", name: "Sweden" },
  { code: "+47",  flag: "🇳🇴", name: "Norway" },
  { code: "+45",  flag: "🇩🇰", name: "Denmark" },
  { code: "+358", flag: "🇫🇮", name: "Finland" },
  { code: "+351", flag: "🇵🇹", name: "Portugal" },
  { code: "+30",  flag: "🇬🇷", name: "Greece" },
  { code: "+40",  flag: "🇷🇴", name: "Romania" },
  { code: "+359", flag: "🇧🇬", name: "Bulgaria" },
  { code: "+385", flag: "🇭🇷", name: "Croatia" },
  { code: "+386", flag: "🇸🇮", name: "Slovenia" },
  { code: "+36",  flag: "🇭🇺", name: "Hungary" },
  { code: "+370", flag: "🇱🇹", name: "Lithuania" },
  { code: "+371", flag: "🇱🇻", name: "Latvia" },
  { code: "+372", flag: "🇪🇪", name: "Estonia" },
  { code: "+353", flag: "🇮🇪", name: "Ireland" },
  { code: "+373", flag: "🇲🇩", name: "Moldova" },
  { code: "+381", flag: "🇷🇸", name: "Serbia" },
  { code: "+387", flag: "🇧🇦", name: "Bosnia" },
  { code: "+375", flag: "🇧🇾", name: "Belarus" },
  { code: "+995", flag: "🇬🇪", name: "Georgia" },
  { code: "+374", flag: "🇦🇲", name: "Armenia" },
  { code: "+994", flag: "🇦🇿", name: "Azerbaijan" },
  { code: "+352", flag: "🇱🇺", name: "Luxembourg" },
  { code: "+356", flag: "🇲🇹", name: "Malta" },
  { code: "+357", flag: "🇨🇾", name: "Cyprus" },
  { code: "+354", flag: "🇮🇸", name: "Iceland" },
  { code: "+382", flag: "🇲🇪", name: "Montenegro" },
  { code: "+355", flag: "🇦🇱", name: "Albania" },
  { code: "+389", flag: "🇲🇰", name: "N. Macedonia" },
  { code: "+383", flag: "🇽🇰", name: "Kosovo" },
  { code: "+7",   flag: "🇷🇺", name: "Russia" },
];


const TAG_STYLES = [
  { bg: "#9554e8", color: "#fff", top: 35,  left: -30, rotate: -5 },
  { bg: "#f26a4f", color: "#fff", top: 140, left: 15,  rotate:  4 },
  { bg: "#d9f143", color: "#000", top: 230, left: 170, rotate:  6 },
  { bg: "#fced5e", color: "#000", top: 350, left: 105, rotate: -3 },
];

function CountrySelector({ selected, onSelect }: {
  selected: typeof COUNTRIES[0];
  onSelect: (c: typeof COUNTRIES[0]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [dropPos, setDropPos] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      const t = e.target as Node;
      if (
        triggerRef.current && !triggerRef.current.contains(t) &&
        dropRef.current   && !dropRef.current.contains(t)
      ) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  function handleToggle() {
    if (!open && triggerRef.current) {
      const r = triggerRef.current.getBoundingClientRect();
      setDropPos({ top: r.bottom + 8, left: r.left });
    }
    setOpen(v => !v);
    setSearch("");
  }

  const filtered = COUNTRIES.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.code.includes(search)
  );

  return (
    <div className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        className="flex items-center gap-1.5 outline-none"
      >
        <span className="text-[22px] leading-none">{selected.flag}</span>
        <ChevronDown
          size={13}
          strokeWidth={2}
          className="text-gray-500 transition-transform duration-200"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        />
        <span className="text-[17px] font-medium text-black">{selected.code}</span>
      </button>

      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              ref={dropRef}
              initial={{ opacity: 0, y: 6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              style={{ position: "fixed", top: dropPos.top, left: dropPos.left, width: 240, zIndex: 99999 }}
              className="overflow-hidden rounded-2xl border border-black/8 bg-white shadow-[0_16px_40px_rgba(0,0,0,0.22)]"
            >
              <div className="border-b border-black/8 px-3 py-2.5">
                <input
                  autoFocus
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search..."
                  className="w-full bg-transparent text-[14px] text-black placeholder-gray-400 outline-none"
                />
              </div>
              <div className="custom-scrollbar max-h-[220px] overflow-y-auto">
                {filtered.map(c => (
                  <button
                    key={c.code + c.name}
                    type="button"
                    onClick={() => { onSelect(c); setOpen(false); }}
                    className="flex w-full items-center gap-2.5 px-3 py-2 text-left transition-colors hover:bg-black/[0.04]"
                    style={{ background: c.code === selected.code ? "rgba(0,0,0,0.05)" : undefined }}
                  >
                    <span className="text-[18px] leading-none">{c.flag}</span>
                    <span className="flex-1 text-[13px] font-medium text-black">{c.name}</span>
                    <span className="text-[13px] text-gray-400">{c.code}</span>
                  </button>
                ))}
                {filtered.length === 0 && (
                  <p className="px-3 py-4 text-center text-[13px] text-gray-400">Not found</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}

function SocialBtn({ Icon, brandColor, href, label }: {
  Icon: React.ComponentType<{ size: number }>;
  brandColor: string;
  href: string;
  label: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      aria-label={label}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        width: 64, height: 64,
        borderRadius: 22,
        background: "#f4f4f6",
        display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        flexShrink: 0,
      }}
    >
      <motion.span
        animate={{ clipPath: hovered
          ? "ellipse(140% 150% at 50% 0%)"
          : "ellipse(140% 0%   at 50% 0%)" }}
        transition={{ duration: 0.85, ease: "easeInOut" }}
        style={{
          position: "absolute", inset: 0,
          background: brandColor,
          borderRadius: "inherit",
        }}
      />
      <span
        style={{
          position: "relative", zIndex: 1,
          color: hovered ? "#fff" : "#000",
          transition: "color 0.65s ease",
          display: "flex",
        }}
      >
        <Icon size={26} />
      </span>
    </a>
  );
}

function BtnGroup({ sending, label }: { sending: boolean; label: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="flex gap-3"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.button
        type="submit"
        disabled={sending}
        animate={{ y: hovered ? -3 : 0, boxShadow: hovered ? "0 8px 24px rgba(0,0,0,0.22)" : "0 0px 0px rgba(0,0,0,0)" }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 rounded-[18px] bg-black py-[18px] text-[16px] font-medium text-white disabled:opacity-50"
      >
        {label}
      </motion.button>
      <motion.button
        type="submit"
        disabled={sending}
        animate={{ y: hovered ? -3 : 0, boxShadow: hovered ? "0 8px 24px rgba(0,0,0,0.22)" : "0 0px 0px rgba(0,0,0,0)" }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[18px] bg-black text-white disabled:opacity-50"
      >
        <motion.svg
          width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.2"
          strokeLinecap="round" strokeLinejoin="round"
          animate={{ rotate: hovered ? 0 : -45 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </motion.svg>
      </motion.button>
    </div>
  );
}

export default function FloatingContactButton() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const tags = [t("tag1"), t("tag2"), t("tag3"), t("tag4")];
  const [open, setOpen] = useState(false);
  const [country, setCountry] = useState(() => COUNTRIES.find(c => c.code === "+48") ?? COUNTRIES[0]);
  const [name, setName]   = useState("");
  const [phone, setPhone] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [hideForPricing, setHideForPricing] = useState(false);
  const successTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const formStartedAtRef = useRef(0);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
    return () => {
      if (successTimerRef.current) clearTimeout(successTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const pricing = document.getElementById("pricing");
    if (!pricing) return;

    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const observer = new IntersectionObserver(
      ([entry]) => setHideForPricing(mobileQuery.matches && entry.isIntersecting),
      { rootMargin: "-12% 0px -18% 0px", threshold: 0.08 }
    );
    const handleViewportChange = () => {
      if (!mobileQuery.matches) setHideForPricing(false);
    };

    observer.observe(pricing);
    mobileQuery.addEventListener("change", handleViewportChange);

    return () => {
      observer.disconnect();
      mobileQuery.removeEventListener("change", handleViewportChange);
    };
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (open) {
      const y = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${y}px`;
      document.body.style.width = "100%";
    } else {
      const y = Math.abs(parseInt(document.body.style.top || "0"));
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      window.scrollTo(0, y);
    }
    return () => {
      const y = Math.abs(parseInt(document.body.style.top || "0"));
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      if (y) window.scrollTo(0, y);
    };
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      await submitContact({
        name,
        phone: `${country.code} ${phone}`.trim(),
        source: "floating-contact-form",
        locale,
        website,
        formStartedAt: formStartedAtRef.current,
        consent: agreed,
      });
      pushToDataLayer("generate_lead", {
        form_name: "floating_contact_form",
        locale,
        project_type: "quick_contact",
      });
      setStatus("done");
      successTimerRef.current = setTimeout(reloadPageFromStart, 8000);
    } catch {
      setStatus("error");
    }
  }

  function handleClose() {
    setOpen(false);
    setTimeout(() => { setStatus("idle"); setName(""); setPhone(""); setWebsite(""); setAgreed(false); }, 400);
  }

  return (
    <>
      {/* ── Blob button ── */}
      <button
        type="button"
        onClick={() => {
          formStartedAtRef.current = Date.now();
          setOpen(true);
        }}
        aria-label="Contact"
        className={`fixed bottom-10 right-10 z-[95] flex h-[76px] w-[76px] items-center justify-center transition-all duration-300 hover:scale-110 ${
          hideForPricing ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
        style={{
          background: "#CCFF00",
          border: "8px solid #7c3aed",
          borderRadius: "42% 58% 55% 45% / 48% 44% 56% 52%",
          boxShadow: "0 4px 28px rgba(124,58,237,0.5), 0 2px 8px rgba(0,0,0,0.3)",
        }}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" fill="#000" />
        </svg>
      </button>

      {/* ── Modal ── */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[98] bg-black/55 backdrop-blur-sm"
              onClick={handleClose}
            />

            <motion.div
              initial={{ y: 64, opacity: 0, scale: 0.97 }}
              animate={{ y: 0,  opacity: 1, scale: 1 }}
              exit={{   y: 48, opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-[99] sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:h-[min(680px,88dvh)] sm:w-[min(1040px,96vw)]"
            >
              {/* White card */}
              <div
                className="relative h-full overflow-hidden sm:rounded-[32px]"
                style={{ background: "#fff", boxShadow: "0 25px 60px rgba(0,0,0,0.45)" }}
              >
                {/* SVG curved gradient left panel */}
                <svg viewBox="0 0 1040 680" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
                  <defs>
                    <radialGradient id="rg1" cx="70%" cy="30%" r="50%"><stop offset="0%" stopColor="#3b82f6" /><stop offset="100%" stopColor="#3b82f600" /></radialGradient>
                    <radialGradient id="rg2" cx="30%" cy="90%" r="80%"><stop offset="0%" stopColor="#d9f95d" /><stop offset="60%" stopColor="#4ade80" /><stop offset="100%" stopColor="#4ade8000" /></radialGradient>
                    <radialGradient id="rg3" cx="0%" cy="0%" r="90%"><stop offset="0%" stopColor="#a855f7" /><stop offset="100%" stopColor="#6d28d9" /></radialGradient>
                  </defs>
                  <path d="M 0,0 L 520,0 C 720,250 220,450 480,680 L 0,680 Z" fill="#5a10d6" />
                  <path d="M 0,0 L 520,0 C 720,250 220,450 480,680 L 0,680 Z" fill="url(#rg3)" />
                  <path d="M 0,0 L 520,0 C 720,250 220,450 480,680 L 0,680 Z" fill="url(#rg1)" />
                  <path d="M 0,0 L 520,0 C 720,250 220,450 480,680 L 0,680 Z" fill="url(#rg2)" />
                </svg>

                {/* Right form panel */}
                <div className="absolute bottom-0 right-0 top-0 flex w-full flex-col justify-center px-8 py-12 sm:w-[500px] sm:px-12">
                  <button type="button" onClick={handleClose} className="absolute right-7 top-7 text-black/30 transition-colors hover:text-black/60">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
                      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>

                  {status === "done" ? (
                    <div className="flex flex-col items-center justify-center gap-4 py-8 text-center" role="status" aria-live="polite">
                      <div className="relative h-[118px] w-[118px]">
                        <Image
                          src="/3D/Smiling.png"
                          alt=""
                          fill
                          sizes="118px"
                          className="object-contain"
                        />
                      </div>
                      <p className="max-w-[360px] text-[18px] font-bold leading-snug text-[#0a0a0a]">{t("success")}</p>
                      <div className="w-full max-w-[380px] rounded-2xl border-[3px] border-[#9fc900] bg-white px-5 py-5 text-left shadow-[0_12px_38px_rgba(117,145,0,0.22),0_0_0_6px_rgba(204,255,0,0.16)]">
                        <span className="inline-flex rounded-full bg-[#CCFF00] px-3 py-1 text-[10px] font-black uppercase tracking-[0.15em] text-black">
                          {t("successEmailTitle")}
                        </span>
                        <p className="mt-3 text-[14px] font-bold leading-relaxed text-black">{t("successEmailHint")}</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="mb-2 flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-orange-400" />
                        <span className="text-[13px] font-medium text-gray-700">{t("modalQuestion")}</span>
                      </div>
                      <h2 className="mb-2 text-[32px] font-bold leading-[1.05] tracking-tight text-black sm:text-[40px]">{t("modalTitle")}</h2>
                      <p className="mb-8 text-[14px] font-medium leading-relaxed text-gray-400">{t("modalSubtitle")}</p>

                      <form onSubmit={handleSubmit} data-contact-form="floating_contact_form" className="flex flex-col">
                        <input
                          type="text"
                          name="website"
                          value={website}
                          onChange={(event) => setWebsite(event.target.value)}
                          tabIndex={-1}
                          autoComplete="off"
                          aria-hidden="true"
                          className="pointer-events-none absolute -left-[10000px] h-px w-px opacity-0"
                        />
                        <div className="mb-7">
                          <input
                            required minLength={2} maxLength={120} value={name} onChange={e => setName(e.target.value)}
                            autoComplete="name"
                            placeholder={t("namePh")}
                            className="w-full border-b border-black bg-transparent pb-3 text-[17px] font-medium text-black placeholder-black outline-none focus:border-b-2"
                          />
                        </div>

                        {/* Phone with country dropdown */}
                        <div className="mb-9 flex items-center gap-3 border-b border-black pb-3">
                          <CountrySelector
                            selected={country}
                            onSelect={(nextCountry) => {
                              setCountry(nextCountry);
                              const maxLength = 15 - nextCountry.code.replace(/\D/g, "").length;
                              setPhone((currentPhone) => currentPhone.slice(0, maxLength));
                            }}
                          />
                          <input
                            required
                            value={phone}
                            onChange={(event) => {
                              event.currentTarget.setCustomValidity("");
                              const maxLength = 15 - country.code.replace(/\D/g, "").length;
                              setPhone(event.target.value.replace(/\D/g, "").slice(0, maxLength));
                            }}
                            onInvalid={(event) => event.currentTarget.setCustomValidity(t("phoneInvalid"))}
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            pattern="[0-9]{6,14}"
                            minLength={6}
                            maxLength={14}
                            title={t("phoneInvalid")}
                            placeholder="00 000 00 00"
                            className="w-full bg-transparent text-[17px] font-medium text-black placeholder-black/30 outline-none"
                          />
                        </div>

                        <label className="mb-9 flex w-full cursor-pointer select-none items-start gap-3">
                          <div className="relative mt-[3px] flex shrink-0 items-center justify-center">
                            <input
                              type="checkbox" required checked={agreed} onChange={e => setAgreed(e.target.checked)}
                              className="peer h-[22px] w-[22px] cursor-pointer appearance-none rounded-[4px] border-[1.5px] border-gray-300 transition-colors checked:border-black checked:bg-black"
                            />
                            <svg className="pointer-events-none absolute h-3.5 w-3.5 text-white opacity-0 peer-checked:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </div>
                          <span className="text-[12px] font-medium leading-[1.4] select-none text-black">{t("consent")}</span>
                        </label>

                        <BtnGroup sending={status === "sending"} label={status === "sending" ? t("sending") : t("send")} />
                        {status === "error" && <p className="mt-3 text-center text-[13px] font-semibold text-red-600">{t("error")}</p>}
                      </form>
                    </>
                  )}
                </div>
              </div>

              {/* Tags */}
              <div className="hidden sm:block">
                {TAG_STYLES.map((style, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.75 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      position: "absolute", top: style.top, left: style.left,
                      background: style.bg, color: style.color,
                      border: "6px solid #fff", borderRadius: 30,
                      padding: "10px 28px", fontSize: 20, fontWeight: 700,
                      transform: `rotate(${style.rotate}deg)`,
                      boxShadow: "0 15px 30px rgba(0,0,0,0.15)",
                      userSelect: "none", whiteSpace: "nowrap",
                    }}
                  >
                    {tags[i]}
                  </motion.div>
                ))}

                {/* Social icons — original Uplink Studio buttons */}
                <div style={{ position: "absolute", bottom: 40, left: 40, display: "flex", gap: 16 }}>
                  <SocialBtn Icon={FaTelegramPlane} brandColor="#2AABEE" href={TELEGRAM_URL} label="Telegram" />
                  <SocialBtn Icon={FaWhatsapp} brandColor="#25D366" href={WHATSAPP_URL} label="WhatsApp" />
                  <SocialBtn Icon={FaViber} brandColor="#7360F2" href={VIBER_URL} label="Viber" />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
