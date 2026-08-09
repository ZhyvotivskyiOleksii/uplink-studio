"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  readCookieConsent,
  saveCookieConsent,
  updateConsentMode,
} from "@/lib/gtm";

export default function CookieBanner() {
  const t = useTranslations("cookies");
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [hasSavedChoice, setHasSavedChoice] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const saved = readCookieConsent();
      setMounted(true);
      setHasSavedChoice(Boolean(saved));
      if (saved) updateConsentMode(saved);
      setVisible(!saved);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const accept = (all: boolean) => {
    saveCookieConsent(all);
    setHasSavedChoice(true);
    setVisible(false);
  };

  if (!mounted) return null;

  return createPortal(
    <>
      {visible && (
        <div className="fixed bottom-4 left-1/2 z-[999] w-full max-w-[520px] -translate-x-1/2 px-4 md:bottom-6 md:px-0">
            <div
              style={{
                background: "rgba(14,14,20,0.92)",
                backdropFilter: "blur(24px) saturate(160%)",
                WebkitBackdropFilter: "blur(24px) saturate(160%)",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 8px 40px rgba(0,0,0,0.55), 0 0 0 0.5px rgba(255,255,255,0.04) inset",
                borderRadius: 20,
              }}
            >
              <div className="flex items-start gap-3 px-4 py-3 md:px-5">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#ccff00] shadow-[0_0_14px_rgba(204,255,0,0.72)]" />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-white">{t("bannerTitle")}</p>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-white/45">{t("bannerDesc")}</p>
                </div>
              </div>

              {/* Divider */}
              <div className="mx-4 h-px bg-white/[0.06] md:mx-5" />

              {/* Buttons */}
              <div className="flex gap-2 px-4 py-3 md:px-5">
                <button
                  type="button"
                  onClick={() => accept(false)}
                  className="flex-1 rounded-xl py-2.5 text-[13px] font-semibold text-white/45 transition-colors duration-200 hover:bg-white/[0.06] hover:text-white/70"
                >
                  {t("acceptNecessary")}
                </button>
                <button
                  type="button"
                  onClick={() => accept(true)}
                  className="flex-1 rounded-xl py-2.5 text-[13px] font-bold text-white transition-opacity duration-200 hover:opacity-90"
                  style={{
                    background: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
                    boxShadow: "0 2px 12px rgba(124,58,237,0.4)",
                  }}
                >
                  {t("acceptAll")}
                </button>
              </div>
            </div>
        </div>
      )}

      {hasSavedChoice && !visible && (
        <button
          type="button"
          onClick={() => setVisible(true)}
          className="fixed bottom-4 left-4 z-[94] rounded-full border border-white/10 bg-[#0e0e18]/80 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white/55 shadow-[0_12px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-colors hover:text-white md:bottom-5"
          aria-label={t("settings_button")}
        >
          {t("settings_button")}
        </button>
      )}
    </>,
    document.body
  );
}
