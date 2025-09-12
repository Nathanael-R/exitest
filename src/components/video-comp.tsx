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
  const audioRef = useRef<HTMLAudioElement | null>(null)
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

      // Create a hidden audio element to drive WaveSurfer without touching the video
      const audio = new Audio(mediaSrc);
      audio.muted = true; // prevent double audio
      audio.preload = 'auto';
      if (import.meta.env.DEV) {
        try { (audio as any).crossOrigin = 'anonymous'; } catch {}
      }
      audioRef.current = audio;

      const ws = WaveSurfer.create({
        container,
        progressColor: '#8b5cf6',
        height: 15,
        backend: 'MediaElement',
        barGap: 1,
        barWidth: 2,
        normalize: import.meta.env.DEV,
        url: mediaSrc,
        media: audio,
      });

      ws.on('ready', () => {
        ws.setMuted(true);
      });
      ws.on('error', (e) => {
        console.error('WaveSurfer error', e);
      });

      // Clicking waveform seeks both video and audio
      const onWsInteract = () => {
        const t = ws.getCurrentTime();
        if (!Number.isNaN(t)) {
          video.currentTime = t;
          if (!Number.isNaN(audio.currentTime)) audio.currentTime = t;
        }
      };
      ws.on('click', onWsInteract);

      // Sync audio with video playback without affecting video source
      const onVideoPlay = () => {
        audio.currentTime = video.currentTime || 0;
        audio.play().catch(() => {});
      };
      const onVideoPause = () => {
        audio.pause();
      };
      const onVideoTime = () => {
        const diff = Math.abs((audio.currentTime || 0) - (video.currentTime || 0));
        if (diff > 0.25) audio.currentTime = video.currentTime || 0;
      };
      video.addEventListener('play', onVideoPlay);
      video.addEventListener('pause', onVideoPause);
      video.addEventListener('timeupdate', onVideoTime);

      const ro = new ResizeObserver(() => {
        ws.setOptions({ height: 15 });
      });
      ro.observe(container);

      wsRef.current = ws;

      // Cleanup
      return () => {
        ro.disconnect();
        ws.un('click', onWsInteract);
        ws.destroy();
        video.removeEventListener('play', onVideoPlay);
        video.removeEventListener('pause', onVideoPause);
        video.removeEventListener('timeupdate', onVideoTime);
        try {
          audio.pause();
          audio.src = '';
        } catch {}
        wsRef.current = null;
        audioRef.current = null;
      };
    };

    let cleanup: (() => void) | null = null;

    const startInit = () => {
      if (cleanup) return; // already initialized
      const res = ensureSizeAndInit();
      if (res === false) {
        const ro = new ResizeObserver(() => {
          if (!cleanup && (container as HTMLDivElement).offsetWidth) {
            ro.disconnect();
            cleanup = ensureSizeAndInit() as unknown as (() => void) | null;
          }
        });
        ro.observe(container);
        requestAnimationFrame(() => {
          if (!cleanup) cleanup = ensureSizeAndInit() as unknown as (() => void) | null;
        });
      } else {
        cleanup = res as unknown as (() => void) | null;
      }
    };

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

      <div className="relative rounded-xl overflow-hidden w-full">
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
                src={selected.url}
                controls
                playsInline
                className="w-full aspect-video bg-black object-contain"
              />
              {!loadingData && videos.length > 0 && (
                <div className="flex overflow-x-auto space-x-3 scrollbar-hide mt-5">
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
              <div className="absolute top-3 right-3 bg-black/70 text-white text-xs font-medium px-2 py-1 rounded flex items-center space-x-1">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span>REC</span>
              </div>
            </div>
              {/* Outer wrapper centers the inner 5px waveform */}
              <div className="mt-4 h-16 bg-black rounded-xl flex items-center justify-center">
                <div ref={waveformContainerRef} className="h-[15px] w-full" />
              </div>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-300">
            No videos available
          </div>
        )}
      </div>

    </div>
  );
}
