import { useCallback, useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchVideoPlaylist, VideoItem } from "../fetchers/video-playlist";
import { mediaUrl } from "@/lib/media";

interface UseVideoPlaylistOptions {
  conversationId: string | undefined;
  enabled?: boolean;
  fetchTimeoutMs?: number; // passthrough to fetcher
  apiUrl?: string;
}

export function useVideoPlaylist({
  conversationId,
  enabled = true,
  fetchTimeoutMs,
  apiUrl,
}: UseVideoPlaylistOptions) {
  const [selected, setSelected] = useState<VideoItem | null>(null);
  const [durations, setDurations] = useState<Record<string, number>>({});

  const {
    data: videos = [],
    isLoading,
    isFetching,
    error,
  } = useQuery<VideoItem[]>({
    queryKey: ["video-playlist", conversationId],
    enabled: !!conversationId && enabled,
    staleTime: 60_000,
    queryFn: () => {
      if (!conversationId) return Promise.resolve([]);
      return fetchVideoPlaylist(conversationId, apiUrl, fetchTimeoutMs);
    },
  });

  useEffect(() => {
    if (!videos.length) {
      setSelected(null);
      return;
    }
    setSelected((prev) =>
      prev && videos.some((v) => v.url === prev.url) ? prev : videos[0]
    );
  }, [videos]);

  // duration helpers
  const getVideoDuration = useCallback(async (url: string): Promise<number> => {
    return new Promise((resolve) => {
      const video = document.createElement("video");
      video.preload = "metadata";
      video.onloadedmetadata = () => resolve(video.duration || 0);
      video.onerror = () => resolve(0);
      video.src = mediaUrl(url);
    });
  }, []);

  useEffect(() => {
    if (!videos.length) return;
    const missing = videos.filter((v) => durations[v.url] == null);
    if (!missing.length) return;
    let cancelled = false;
    (async () => {
      const entries = await Promise.all(
        missing.map(
          async (v) => [v.url, await getVideoDuration(v.url)] as const
        )
      );
      if (!cancelled) {
        setDurations((prev) => {
          const next = { ...prev };
          for (const [u, d] of entries) next[u] = d;
          return next;
        });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [videos, durations, getVideoDuration]);

  const select = useCallback((v: VideoItem) => setSelected(v), []);

  const formatDuration = useCallback((seconds?: number) => {
    if (!seconds || Number.isNaN(seconds)) return "--:--";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }, []);

  const helpers = useMemo(() => ({ formatDuration }), [formatDuration]);

  return {
    videos,
    selected,
    durations,
    setSelected: select,
    loading: isLoading || isFetching,
    error: error ? (error as Error).message : null,
    helpers,
  };
}
