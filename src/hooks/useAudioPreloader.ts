import { useEffect, useMemo, useRef } from "react";

interface Entry {
  status: "pending" | "done" | "error";
  blobUrl?: string;
  abort?: AbortController;
}

/**
 * Preloads a small set of audio URLs via the dev proxy to avoid CORS and reduce waveform load latency.
 * Returns a resolver to get a preloaded blob URL when available; falls back to the proxied URL.
 */
export function useAudioPreloader(urls: string[], selectedUrl?: string, maxPrefetch = 3) {
  const cache = useRef<Map<string, Entry>>(new Map());

  const prioritized = useMemo(() => {
    const list = urls.filter(Boolean);
    if (!selectedUrl) return list.slice(0, maxPrefetch);
    const start = [selectedUrl, ...list.filter((u) => u !== selectedUrl)];
    return start.slice(0, maxPrefetch);
  }, [urls, selectedUrl, maxPrefetch]);

  useEffect(() => {
    let disposed = false;

    const prefetch = async (url: string) => {
      if (!url) return;
      const existing = cache.current.get(url);
      if (existing && (existing.status === "pending" || existing.status === "done")) return;

      const ctrl = new AbortController();
      cache.current.set(url, { status: "pending", abort: ctrl });
      try {
        const proxied = `/media-proxy?url=${encodeURIComponent(url)}`;
        const res = await fetch(proxied, { signal: ctrl.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const blob = await res.blob();
        if (disposed) return;
        const blobUrl = URL.createObjectURL(blob);
        cache.current.set(url, { status: "done", blobUrl });
      } catch (e) {
        if (disposed) return;
        cache.current.set(url, { status: "error" });
      }
    };

    prioritized.forEach(prefetch);

    return () => {
      disposed = true;
    };
  }, [prioritized]);

  useEffect(() => {
    // Cleanup on unmount: revoke all blob URLs and abort any in-flight
    return () => {
      cache.current.forEach((entry) => {
        try { entry.abort?.abort(); } catch {}
        if (entry.blobUrl) URL.revokeObjectURL(entry.blobUrl);
      });
      cache.current.clear();
    };
  }, []);

  const getPreloadedUrl = (url?: string) => {
    if (!url) return undefined;
    const entry = cache.current.get(url);
    if (entry?.status === "done" && entry.blobUrl) return entry.blobUrl;
    // Fallback to proxied URL so we still avoid CORS on first load
    return `/media-proxy?url=${encodeURIComponent(url)}`;
  };

  return { getPreloadedUrl };
}
