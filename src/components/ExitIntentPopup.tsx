"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

const STORAGE_KEY = "exit-popup-ts";
const COOLDOWN_MS = 12 * 60 * 60 * 1000; // 12 годин

export default function ExitIntentPopup() {
  const t = useTranslations("exit");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const last = localStorage.getItem(STORAGE_KEY);
    if (last && Date.now() - Number(last) < COOLDOWN_MS) return;
    let triggered = false;
    function trigger() {
      if (triggered) return;
      triggered = true;
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
      setVisible(true);
    }
    let prevY = 9999;
    function onMouseMove(e: MouseEvent) {
      const dy = e.clientY - prevY;
      prevY = e.clientY;
      if (e.clientY < 25 && dy < -2) trigger();
    }
    let visTimer: ReturnType<typeof setTimeout> | null = null;
    function onVisibility() {
      if (document.visibilityState === "hidden") visTimer = setTimeout(trigger, 300);
      else if (visTimer) clearTimeout(visTimer);
    }
    const isMobile = "ontouchstart" in window;

    // Desktop: mouse exit-intent
    if (!isMobile) {
      document.addEventListener("mousemove", onMouseMove, { passive: true });
    }

    // Both: visibilitychange (switch app / minimize)
    document.addEventListener("visibilitychange", onVisibility);

    // Mobile: show after 25s of reading
    let mobileTimer: ReturnType<typeof setTimeout> | null = null;
    if (isMobile) mobileTimer = setTimeout(trigger, 25_000);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("visibilitychange", onVisibility);
      if (visTimer) clearTimeout(visTimer);
      if (mobileTimer) clearTimeout(mobileTimer);
    };
  }, []);

  function close() { setVisible(false); }
  function openContact() {
    close();
    setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 350);
  }

  return (
    <AnimatePresence>
      {visible && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[200] bg-black/75 backdrop-blur-md"
            onClick={close}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 32 }}
            animate={{ opacity: 1, scale: 1,   y: 0  }}
            exit={{   opacity: 0, scale: 0.93,  y: 16 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-1/2 z-[201] mx-auto -translate-y-1/2 pt-[70px] sm:pt-0"
            style={{ maxWidth: 520 }}
          >
            {/* Monster — outside the card, right side */}
            <motion.img
              src="/3D/colorful-monster.webp"
              alt=""
              initial={{ opacity: 0, x: 30, y: 20 }}
              animate={{ opacity: 1, x: 0,  y: 0 }}
              transition={{ delay: 0.25, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute hidden sm:block"
              style={{
                width: "380px", height: "380px",
                objectFit: "contain", objectPosition: "bottom center",
                right: "-130px", bottom: "100px",
                zIndex: 50,
                filter: "drop-shadow(8px 8px 32px rgba(0,0,0,0.6))",
              }}
            />

            {/* Mobile monster — top-right, peeking above card */}
            <motion.img
              src="/3D/colorful-monster.webp"
              alt=""
              initial={{ opacity: 0, x: 20, y: -10 }}
              animate={{ opacity: 1, x: 0,   y: 0  }}
              transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute block sm:hidden"
              style={{
                width: "160px", height: "160px",
                objectFit: "contain", objectPosition: "bottom center",
                right: "-12px", top: "-20px",
                zIndex: 50,
                filter: "drop-shadow(4px 4px 16px rgba(0,0,0,0.7))",
              }}
            />

            {/* Card */}
            <div
              className="relative overflow-hidden rounded-[28px]"
              style={{
                background: "linear-gradient(135deg, #0f0f1e 0%, #07070d 100%)",
                boxShadow: "0 32px 80px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.07)",
              }}
            >
            {/* Glow */}
            <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#7c3aed] opacity-[0.15] blur-[70px]" />
            <div className="pointer-events-none absolute -bottom-8 left-1/3 h-48 w-48 rounded-full bg-[#CCFF00] opacity-[0.07] blur-[60px]" />
            <div className="absolute inset-x-0 top-0 h-[2px]" style={{ background: "linear-gradient(90deg, transparent, #CCFF00 50%, transparent)" }} />


              {/* Content */}
              <div className="flex flex-1 flex-col justify-center px-8 py-8">

                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#CCFF00]/20 bg-[#CCFF00]/6 px-3 py-1"
                >
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#CCFF00]" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#CCFF00]/75 sm:text-[14px] sm:tracking-[0.18em]">{t("badge")}</span>
                </motion.div>

                {/* Discount */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", bounce: 0.3 }}
                  className="font-display mb-2 text-[96px] font-black leading-none"
                  style={{ color: "#CCFF00", letterSpacing: "-0.04em", textShadow: "0 0 40px rgba(204,255,0,0.4)" }}
                >
                  {t("discount")}
                </motion.div>

                {/* Title */}
                <motion.h2
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.26 }}
                  className="font-display mb-2 text-[22px] font-black uppercase leading-tight tracking-tight text-white"
                >
                  {t("title")}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mb-2 text-[14px] leading-snug text-white/38"
                >
                  {t("desc")}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ delay: 0.33 }}
                  className="mb-5 flex items-center gap-1.5"
                >
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
                  <span className="text-[14px] font-semibold text-orange-400">{t("urgency")}</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.37 }}
                  className="flex flex-col gap-2"
                >
                  <button
                    type="button"
                    onClick={openContact}
                    className="w-full rounded-xl py-3.5 text-[15px] font-black uppercase tracking-[0.1em] text-black transition-all hover:brightness-110"
                    style={{ background: "linear-gradient(90deg, #CCFF00, #b8e600)", boxShadow: "0 0 24px rgba(204,255,0,0.28)" }}
                  >
                    {t("cta")} →
                  </button>
                  <button
                    type="button"
                    onClick={close}
                    className="w-full py-2 text-[14px] text-white/25 transition-colors hover:text-white/55"
                  >
                    {t("skip")}
                  </button>
                </motion.div>

              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
