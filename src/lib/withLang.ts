import i18n from "../lib/i18n";

const SUPPORTED_LANGUAGES = ["en", "es", "de"] as const;
const DEFAULT_LANGUAGE = "en";

type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export function resolveLanguage(): SupportedLanguage | undefined {
  const candidates = [
    i18n?.language,
    typeof navigator !== "undefined" ? navigator.language : undefined,
  ];

  for (const candidate of candidates) {
    if (!candidate) continue;
    const normalized = candidate.toLowerCase();
    const match = SUPPORTED_LANGUAGES.find((code) => normalized.startsWith(code));
    if (match) {
      return match;
    }
  }

  return undefined;
}

function getCurrentLanguage(): string {
  const explicit = typeof i18n?.language === "string" ? i18n.language : undefined;
  if (explicit && explicit.trim()) {
    return explicit.trim();
  }
  return resolveLanguage() ?? DEFAULT_LANGUAGE;
}

function headersToObject(headers?: HeadersInit): Record<string, string> {
  const result: Record<string, string> = {};
  if (!headers) return result;

  if (typeof Headers !== "undefined" && headers instanceof Headers) {
    headers.forEach((value, key) => {
      result[key] = value;
    });
    return result;
  }

  if (Array.isArray(headers)) {
    for (const [key, value] of headers) {
      result[key] = value;
    }
    return result;
  }

  const entries = Object.entries(headers as Record<string, unknown>);
  for (const [key, value] of entries) {
    if (value == null) continue;
    result[key] = Array.isArray(value)
      ? value.map(String).join(",")
      : String(value);
  }
  return result;
}

function setAcceptLanguageHeader(headers: HeadersInit | undefined, lang: string): HeadersInit {
  const normalized = headersToObject(headers);
  for (const key of Object.keys(normalized)) {
    if (key.toLowerCase() === "accept-language") {
      delete normalized[key];
    }
  }
  normalized["Accept-Language"] = lang;
  return normalized;
}

export function withLangInit(init?: RequestInit): RequestInit {
  const lang = getCurrentLanguage();
  if (!init) {
    return { headers: setAcceptLanguageHeader(undefined, lang) };
  }

  return {
    ...init,
    headers: setAcceptLanguageHeader(init.headers, lang),
  };
}

export function withLang(url: string) {
  try {
    const lang = resolveLanguage();

    if (lang && !/[?&]lang=/.test(url)) {
      const separator = url.includes("?") ? "&" : "?";
      return `${url}${separator}lang=${lang}`;
    }
  } catch {
    // noop
  }
  return url;
}

export default withLang;
