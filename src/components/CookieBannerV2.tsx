"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const STORAGE_KEY = "cookie-consent";

function readVisible() {
  if (typeof window === "undefined") return false;
  return !window.localStorage.getItem(STORAGE_KEY);
}

function save(all: boolean) {
  const data = { necessary: true, preferences: all, statistics: all, marketing: all };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export default function CookieBanner() {
  const t = useTranslations("cookies");
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setVisible(readVisible());
  }, []);

  const accept = (all: boolean) => {
    save(all);
    setVisible(false);
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 z-[999]"
        >
          {/* Desktop */}
          <div
            className="mx-auto hidden w-full md:block"
            style={{
              background: "rgba(255,255,255,0.97)",
              backdropFilter: "blur(16px)",
              borderTop: "1px solid rgba(0,0,0,0.08)",
              boxShadow: "0 -8px 40px rgba(0,0,0,0.12)",
            }}
          >
            <div className="mx-auto flex max-w-[900px] items-center justify-between gap-10 px-8 py-3.5">
              <div className="max-w-[480px]">
                <p className="text-[15px] font-bold text-[#0a0a0a]">{t("bannerTitle")}</p>
                <p className="text-[14px] leading-snug text-[#0a0a0a]/55">{t("bannerDesc")}</p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <button
                  onClick={() => accept(false)}
                  className="whitespace-nowrap rounded-2xl border border-black/15 px-5 py-2.5 text-[14px] font-semibold text-[#0a0a0a]/70 transition-colors hover:border-black/30 hover:text-[#0a0a0a]"
                >
                  {t("acceptNecessary")}
                </button>
                <button
                  onClick={() => accept(true)}
                  className="whitespace-nowrap rounded-2xl px-5 py-2.5 text-[14px] font-bold text-white transition-opacity hover:opacity-90"
                  style={{ background: "#7c3aed" }}
                >
                  {t("acceptAll")}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile */}
          <div
            className="md:hidden"
            style={{
              background: "rgba(255,255,255,0.97)",
              backdropFilter: "blur(16px)",
              borderRadius: "24px 24px 0 0",
              boxShadow: "0 -8px 40px rgba(0,0,0,0.15)",
            }}
          >
            <div className="flex flex-col gap-3 px-5 pb-6 pt-5">
              <div>
                <p className="text-[15px] font-bold text-[#0a0a0a]">{t("bannerTitle")}</p>
                <p className="mt-1 text-[14px] leading-snug text-[#0a0a0a]/55">{t("bannerDesc")}</p>
              </div>
              <button
                onClick={() => accept(true)}
                className="w-full rounded-[18px] py-4 text-[15px] font-bold text-white transition-opacity hover:opacity-90"
                style={{ background: "#7c3aed" }}
              >
                {t("acceptAll")}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
