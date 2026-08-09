export const GTM_ID = "GTM-T2FGP55Q";
export const COOKIE_CONSENT_STORAGE_KEY = "cookie-consent";

export type CookieConsent = {
  necessary: true;
  preferences: boolean;
  statistics: boolean;
  marketing: boolean;
};

type ConsentValue = "granted" | "denied";
type ConsentModeUpdate = {
  ad_storage: ConsentValue;
  analytics_storage: ConsentValue;
  ad_user_data: ConsentValue;
  ad_personalization: ConsentValue;
  functionality_storage: "granted";
  security_storage: "granted";
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const BLOCKED_PARAMETER_KEYS = new Set([
  "name",
  "email",
  "phone",
  "messenger",
  "message",
  "text",
  "comment",
  "contact",
]);

function isSafeValue(value: unknown): value is string | number | boolean | null {
  return (
    value === null ||
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  );
}

function sanitizeParameters(parameters: Record<string, unknown> = {}) {
  return Object.fromEntries(
    Object.entries(parameters).filter(([key, value]) => {
      if (BLOCKED_PARAMETER_KEYS.has(key.toLowerCase())) return false;
      if (!isSafeValue(value)) return false;
      if (typeof value === "string" && /@|\+?\d[\d\s().-]{6,}/.test(value)) return false;
      return true;
    })
  );
}

export function getConsentMode(consent: CookieConsent): ConsentModeUpdate {
  const analytics: ConsentValue = consent.statistics ? "granted" : "denied";
  const ads: ConsentValue = consent.marketing ? "granted" : "denied";

  return {
    ad_storage: ads,
    analytics_storage: analytics,
    ad_user_data: ads,
    ad_personalization: ads,
    functionality_storage: "granted",
    security_storage: "granted",
  };
}

export function readCookieConsent(): CookieConsent | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsent>;

    return {
      necessary: true,
      preferences: Boolean(parsed.preferences),
      statistics: Boolean(parsed.statistics),
      marketing: Boolean(parsed.marketing),
    };
  } catch {
    return null;
  }
}

export function saveCookieConsent(all: boolean) {
  if (typeof window === "undefined") return;

  const consent: CookieConsent = {
    necessary: true,
    preferences: all,
    statistics: all,
    marketing: all,
  };

  window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(consent));
  updateConsentMode(consent);
}

export function updateConsentMode(consent: CookieConsent) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  const update = getConsentMode(consent);

  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", update);
    return;
  }

  window.dataLayer.push(["consent", "update", update]);
}

export function pushToDataLayer(eventName: string, parameters: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  if (!eventName || typeof eventName !== "string") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...sanitizeParameters(parameters),
  });
}
