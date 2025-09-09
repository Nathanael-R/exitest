import { useState, useEffect, useRef, useCallback } from "react";
import videojs from "video.js";
import "video.js/dist/video-js.css";
import "@/styles/video-overrides.css";
import { useVideoPlaylist } from "@/data/hooks/useVideoPlaylist";

interface VideoCompProps {
  conversationId: string;
}

export function VideoComp({ conversationId }: VideoCompProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  interface VjsPlayer {
    src: (source: { src: string; type: string }) => void;
    load: () => void;
    play: () => Promise<void> | undefined;
    on: (event: string, cb: () => void) => void;
    isDisposed: () => boolean;
    dispose: () => void;
  }
  const playerRef = useRef<VjsPlayer | null>(null);
  const [isVideoMounted, setIsVideoMounted] = useState(false);
  const [loadingVideo, setLoadingVideo] = useState(false);

  const {
    videos,
    selected,
    setSelected,
    durations,
    loading: loadingData,
    error,
    helpers: { formatDuration },
  } = useVideoPlaylist({ conversationId });

  const setVideoRef = useCallback((element: HTMLVideoElement | null) => {
    videoRef.current = element;
    setIsVideoMounted(!!element);
  }, []);

  // Initialize player once
  useEffect(() => {
    if (!isVideoMounted || !videoRef.current || playerRef.current) return;
    const player = videojs(videoRef.current, {
      autoplay: false,
      controls: true,
      fill: true,
      preload: "auto",
      responsive: true,
    });
    playerRef.current = player;
    player.on("waiting", () => setLoadingVideo(true));
    player.on("canplay", () => setLoadingVideo(false));
    player.on("loadeddata", () => setLoadingVideo(false));
    player.on("error", () => setLoadingVideo(false));

    if (selected?.url) {
      setLoadingVideo(true);
      player.src({ src: selected.url, type: "video/mp4" });
      player.load();
    }
    return () => {
      if (!player.isDisposed()) player.dispose();
    };
  }, [isVideoMounted, selected?.url]);

//   // Update source when selected changes
//   useEffect(() => {
//     if (!selected?.url || !playerRef.current) return;
//     const player = playerRef.current;
//     if (!player.isDisposed()) {
//       setLoadingVideo(true);
//       player.src({ src: selected.url, type: "video/mp4" });
//       player.load();
//       player.play()?.catch(() => {
//       });
//     }
//   }, [selected?.url]);

  return (
    <div className="md:p-6 p-2 bg-white/10 border border-white/20 rounded-2xl">
      <div className="video-container relative rounded-xl overflow-hidden w-full md:mb-2 mb-3 bg-white/10">
        {loadingData ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-500"></div>
          </div>
        ) : error ? (
          <div className="absolute inset-0 flex items-center justify-center text-red-500">
            {error}
          </div>
        ) : selected ? (
          <>
            <div className="relative w-full h-full">
              <video
                ref={setVideoRef}
                className="video-js vjs-default-skin vjs-big-play-centered vjs-fill"
                playsInline
                preload="auto"
                controls
              />
              <div className="absolute top-3 right-3 bg-black/70 text-white text-xs font-medium px-2 py-1 rounded flex items-center space-x-1">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span>REC</span>
              </div>
            </div>
            {loadingVideo && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
              </div>
            )}
          </>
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
              className={`shrink-0 w-20 cursor-pointer border rounded-lg overflow-hidden ${
                selected?.url === video.url
                  ? "border-purple-500"
                  : "border-gray-700"
              }`}
            >
              <div className="relative">
                <video
                  src={video.url}
                  className="w-20 h-10 object-cover"
                  muted
                />
                {loadingVideo && selected?.url === video.url && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                  </div>
                )}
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
