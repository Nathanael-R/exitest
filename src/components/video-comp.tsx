import { useVideoPlaylist } from "@/data/hooks/useVideoPlaylist";
import { useEffect, useRef } from "react";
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

  useEffect(() => {
    if (!waveformContainerRef.current || !videoRef.current || !selected?.url) return;
    if (wsRef.current) {
      wsRef.current.destroy();
      wsRef.current = null;
    }

    // Use a dev proxy to bypass CORS for audio decoding in WebAudio
    const proxied = `/media-proxy?url=${encodeURIComponent(selected.url)}`;

    const ws = WaveSurfer.create({
      container: waveformContainerRef.current,
      waveColor: '#ef4444',
      progressColor: '#8b5cf6',
      height: 80,
      backend: 'WebAudio',
      barGap: 1,
      barWidth: 3,
      normalize: true,
      url: proxied,
      media: videoRef.current, // keep sync with <video>
    });

    ws.on('ready', () => {
    });
    ws.on('error', (e) => {
      console.error('WaveSurfer error', e);
    });

    wsRef.current = ws;

    return () => {
      ws.destroy();
      wsRef.current = null;
    };
  }, [selected?.url])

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
