export interface CookiePreferences {
  analytics: boolean;
  functional: boolean;
  marketing: boolean;
}

export const NO_OPTIONAL_COOKIES: CookiePreferences = {
  analytics: false,
  functional: false,
  marketing: false,
};

const STORAGE_KEY = "sash_cookie_preferences_v1";
const CHANGE_EVENT = "sash:cookie-preferences-changed";
export const MANAGE_COOKIES_EVENT = "sash:manage-cookies";
let sessionPreference: string | undefined;

export function parseCookiePreferences(raw: string | null | undefined): CookiePreferences | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<CookiePreferences> | null;
    if (
      typeof value?.analytics === "boolean" &&
      typeof value.functional === "boolean" &&
      typeof value.marketing === "boolean"
    ) {
      return { analytics: value.analytics, functional: value.functional, marketing: value.marketing };
    }
  } catch {
    return null;
  }
  return null;
}

export function readCookiePreferences(): string | null {
  if (typeof window === "undefined") return null;
  if (sessionPreference !== undefined) return sessionPreference;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function applyAnalyticsPreference() {
  const measurementId = process.env.NEXT_PUBLIC_GA_ID;
  if (measurementId) {
    const permitted = parseCookiePreferences(readCookiePreferences())?.analytics === true;
    Reflect.set(window, `ga-disable-${measurementId}`, !permitted);
  }
}

export function subscribeCookiePreferences(onChange: () => void) {
  function update(event?: StorageEvent) {
    if (event && event.key !== STORAGE_KEY && event.key !== null) return;
    applyAnalyticsPreference();
    onChange();
  }
  function onSameTabChange() {
    update();
  }

  window.addEventListener("storage", update);
  window.addEventListener(CHANGE_EVENT, onSameTabChange);
  update();
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(CHANGE_EVENT, onSameTabChange);
  };
}

export function saveCookiePreferences(preferences: CookiePreferences) {
  const serialized = JSON.stringify(preferences);
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
    sessionPreference = undefined;
  } catch {
    sessionPreference = serialized;
  }
  applyAnalyticsPreference();
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
