export function getTenantFromHostname(hostname: string): string | null {
  try {
    const hn = (hostname || "").trim().toLowerCase();
    if (!hn) return null;
    if (hn === "localhost" || hn.startsWith("127.")) return null;
    const clean = hn.startsWith("www.") ? hn.slice(4) : hn;
    const parts = clean.split(".").filter(Boolean);
    if (parts.length >= 3) {
      return parts[0];
    }
    return null;
  } catch {
    return null;
  }
}
