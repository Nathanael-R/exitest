import { useVideoPlaylist } from "@/data/hooks/useVideoPlaylist";
import { useEffect, useRef, useState } from "react";
import { useAudioPreloader } from "@/hooks/useAudioPreloader";
import WaveSurfer from "wavesurfer.js";

interface VideoCompProps {
  conversationId: string;
}

export function VideoComp({ conversationId }: VideoCompProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const waveformContainerRef = useRef<HTMLDivElement | null>(null)
  const wsRef = useRef<WaveSurfer | null>(null)
  const [waveReady, setWaveReady] = useState(false)
  const {
    videos,
    selected,
    setSelected,
    durations,
    loading: loadingData,
    error,
    helpers: { formatDuration },
  } = useVideoPlaylist({ conversationId });

  const allUrls = videos.map(v => v.url);
  const { getPreloadedUrl } = useAudioPreloader(allUrls, selected?.url, 4);

  useEffect(() => {
    const video = videoRef.current;
    const container = waveformContainerRef.current;
    if (!container || !video || !selected?.url) return;

    // Create once and reuse
    if (!wsRef.current) {
      wsRef.current = WaveSurfer.create({
        container,
        waveColor: '#ef4444',
        progressColor: '#8b5cf6',
        height: 80,
        backend: 'WebAudio',
        barGap: 1,
        barWidth: 3,
        normalize: true,
      });

      wsRef.current.on('ready', () => setWaveReady(true));
      wsRef.current.on('error', (e) => console.error('WaveSurfer error', e));

      // Sync WS with video element without rebinding media
      const syncTime = () => {
        const ws = wsRef.current;
        if (!ws || !waveReady) return;
        const diff = Math.abs((ws.getCurrentTime?.() ?? 0) - video.currentTime);
        if (diff > 0.1) ws.setTime?.(video.currentTime);
      };
      const onPlay = () => wsRef.current?.play();
      const onPause = () => wsRef.current?.pause();
      const onSeeked = () => wsRef.current?.setTime?.(video.currentTime);

      video.addEventListener('timeupdate', syncTime);
      video.addEventListener('play', onPlay);
      video.addEventListener('pause', onPause);
      video.addEventListener('seeked', onSeeked);

      // Cleanup listeners on unmount
      const cleanup = () => {
        video.removeEventListener('timeupdate', syncTime);
        video.removeEventListener('play', onPlay);
        video.removeEventListener('pause', onPause);
        video.removeEventListener('seeked', onSeeked);
      };
      // Store cleanup on element for later use in the return below
      (video as any).__wsCleanup = cleanup;
    }

    // Load/replace audio without touching the <video> element
  const audioSrc = getPreloadedUrl(selected.url);
  setWaveReady(false);
  wsRef.current.load(audioSrc!);

    return () => {
      // When component unmounts or selected changes before ready, do nothing special
      // Cleanup when unmounting the component entirely
    };
  }, [selected?.url, waveReady])

  // Full cleanup on unmount
  useEffect(() => {
    return () => {
      try {
        const video = videoRef.current as any;
        if (video && video.__wsCleanup) video.__wsCleanup();
      } finally {
        wsRef.current?.destroy();
        wsRef.current = null;
      }
    };
  }, [])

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
                src={selected?.url}
                controls
                playsInline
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
