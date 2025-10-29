import i18n from "../lib/i18n";

const SUPPORTED_LANGUAGES = ["es", "de"] as const;

type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

function resolveLanguage(): SupportedLanguage | undefined {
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
