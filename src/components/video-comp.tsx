import { useVideoPlaylist } from "@/data/hooks/useVideoPlaylist";
import { useEffect, useMemo, useRef } from "react";
import WaveSurfer from "wavesurfer.js";

interface VideoCompProps {
  conversationId: string;
}

export function VideoComp({ conversationId }: VideoCompProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const waveformContainerRef = useRef<HTMLDivElement | null>(null)
  const wsRef = useRef<WaveSurfer | null>(null)
  const {
    videos,
    selected,
    setSelected,
    durations,
    loading: loadingData,
    error,
    helpers: { formatDuration },
  } = useVideoPlaylist({ conversationId });

  // Build a dev-proxied media URL to satisfy CORS for analysis
  const mediaSrc = useMemo(() => {
    const url = selected?.url || "";
    if (!url) return "";
    return import.meta.env.DEV ? `/media-proxy?url=${encodeURIComponent(url)}` : url;
  }, [selected?.url]);

  useEffect(() => {
    const container = waveformContainerRef.current;
    const video = videoRef.current;
    if (!container || !video || !mediaSrc) return;

    // Clean any previous instance
    if (wsRef.current) {
      wsRef.current.destroy();
      wsRef.current = null;
    }

    // Ensure the container has a measurable width before init
    const ensureSizeAndInit = () => {
      const width = (container as HTMLDivElement).offsetWidth;
      if (!width) return false;

      const ws = WaveSurfer.create({
        container,
        waveColor: '#ef4444',
        progressColor: '#8b5cf6',
        height: 80,
        backend: 'MediaElement',
        barGap: 1,
        barWidth: 3,
        normalize: import.meta.env.DEV, // Only normalize in dev
        ...(import.meta.env.DEV 
          ? { url: mediaSrc, media: video } // Dev: use proxy URL + sync with video
          : { media: video } // Prod: only sync with video element
        ),
      });

      ws.on('ready', () => {
        console.log('WaveSurfer ready');
        // Ensure WS doesn't interfere with video playback
        ws.setMuted(true);
      });
      ws.on('error', (e) => {
        console.error('WaveSurfer error', e);
      });

      // Only allow waveform clicking to seek video
      const onWsInteract = () => {
        const t = ws.getCurrentTime();
        if (!Number.isNaN(t)) {
          video.currentTime = t;
        }
      };
      ws.on('click', onWsInteract);

      // Handle container resizes (e.g., layout changes/tabs)
      const ro = new ResizeObserver(() => {
        // keep same options to trigger re-render
        ws.setOptions({ height: 80 });
      });
      ro.observe(container);

      wsRef.current = ws;

      // Cleanup
      return () => {
        ro.disconnect();
        ws.un('click', onWsInteract);
        ws.destroy();
        wsRef.current = null;
      };
    };

    // Try immediate init; if width is 0, wait for resize/next frame
    let cleanup: (() => void) | null = null;

    const startInit = () => {
      if (cleanup) return; // already initialized
      const res = ensureSizeAndInit();
      if (res === false) {
        // Observe size until available
        const ro = new ResizeObserver(() => {
          if (!cleanup && (container as HTMLDivElement).offsetWidth) {
            ro.disconnect();
            cleanup = ensureSizeAndInit() as unknown as (() => void) | null;
          }
        });
        ro.observe(container);
        // Fallback: also try on next animation frame
        requestAnimationFrame(() => {
          if (!cleanup) cleanup = ensureSizeAndInit() as unknown as (() => void) | null;
        });
      } else {
        cleanup = res as unknown as (() => void) | null;
      }
    };

    // Ensure the <video> has metadata before binding the MediaElement backend
    if (video.readyState >= 1) {
      startInit();
    } else {
      const onMeta = () => {
        startInit();
        video.removeEventListener('loadedmetadata', onMeta);
      };
      video.addEventListener('loadedmetadata', onMeta);
    }

    return () => {
      if (cleanup) cleanup();
    };
  }, [mediaSrc])

  return (
    <div className="md:p-6 p-2 bg-white/10 border border-white/20 rounded-2xl">
      
      <div className="relative rounded-xl overflow-hidden w-full bg-white/10">
        {loadingData ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-500"></div>
          </div>
        ) : error ? (
          <div className="absolute inset-0 flex items-center justify-center text-red-500">
            {error}
          </div>
        ) : selected ? (
          <div>
            <div className="relative w-full h-full">
              <video
                ref={videoRef}
                src={mediaSrc}
                controls
                playsInline
                {...(import.meta.env.DEV ? { crossOrigin: "anonymous" as const } : {})}
                className="w-full aspect-video bg-black object-contain"
              />
              <div className="absolute top-3 right-3 bg-black/70 text-white text-xs font-medium px-2 py-1 rounded flex items-center space-x-1">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span>REC</span>
              </div>
            </div>
            <div ref={waveformContainerRef} className="mt-4" style={{ height: '100px', zIndex: 100 }} />
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-300">
            No videos available
          </div>
        )}
      </div>

      {!loadingData && videos.length > 0 && (
        <div className="flex overflow-x-auto space-x-3 pb-2 scrollbar-hide mt-5">
          {videos.map((video, idx) => (
            <div
              key={idx}
              onClick={() => setSelected(video)}
              className={`shrink-0 w-20 cursor-pointer border rounded-lg overflow-hidden ${selected?.url === video.url
                ? "border-purple-500"
                : "border-gray-700"
                }`}
            >
              <div className="relative">
                <video
                  src={video.url}
                  className="w-20 h-10 object-cover bg-black"
                  muted
                  preload="metadata"
                />
              </div>
              <p className="text-xs text-center p-1 bg-black/50 text-white truncate">
                {durations[video.url]
                  ? formatDuration(durations[video.url])
                  : "--:--"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
