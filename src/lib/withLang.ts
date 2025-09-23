import i18n from "../lib/i18n";

export function withLang(url: string) {
  try {
    const lang = i18n?.language || (typeof navigator !== "undefined" ? navigator.language : "en");
    if (lang && lang.startsWith("es")) {
      return url.includes("?") ? `${url}&lang=es` : `${url}?lang=es`;
    }
  } catch {
    // noop
  }
  return url;
}

export default withLang;
