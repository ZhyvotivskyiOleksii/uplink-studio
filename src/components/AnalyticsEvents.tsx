"use client";

import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { pushToDataLayer } from "@/lib/gtm";

export default function AnalyticsEvents() {
  const locale = useLocale();
  const pathname = usePathname();
  const startedForms = useRef<Set<string>>(new Set());
  const pricingViewedForPath = useRef<string | null>(null);

  useEffect(() => {
    startedForms.current.clear();
    pricingViewedForPath.current = null;
  }, [pathname]);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;

      const href = link.href || "";
      if (!href.includes("t.me/up_techsupport")) return;

      pushToDataLayer("telegram_click", {
        locale,
        location: pathname,
      });
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [locale, pathname]);

  useEffect(() => {
    function handleFocusIn(event: FocusEvent) {
      const target = event.target as Element | null;
      const form = target?.closest<HTMLFormElement>("form[data-contact-form]");
      if (!form) return;

      const formName = form.dataset.contactForm || "contact_form";
      const key = `${pathname}:${formName}`;
      if (startedForms.current.has(key)) return;
      startedForms.current.add(key);

      pushToDataLayer("contact_form_start", {
        form_name: formName,
        locale,
      });
    }

    document.addEventListener("focusin", handleFocusIn);
    return () => document.removeEventListener("focusin", handleFocusIn);
  }, [locale, pathname]);

  useEffect(() => {
    const pricing = document.getElementById("pricing");
    if (!pricing || pricingViewedForPath.current === pathname) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || pricingViewedForPath.current === pathname) return;
        pricingViewedForPath.current = pathname;
        pushToDataLayer("pricing_view", { locale });
        observer.disconnect();
      },
      { threshold: 0.35 }
    );

    observer.observe(pricing);
    return () => observer.disconnect();
  }, [locale, pathname]);

  return null;
}
