import { useState, useEffect, useRef, useCallback } from "react";
import videojs from "video.js";
import "video.js/dist/video-js.css";
import "@/styles/video-overrides.css";
import { mediaUrl } from "@/lib/media";

interface VideoItem {
  url: string;
  timestamp: string;
}

interface LiveTranscriptionSectionProps {
  conversationId: string;
}


export function LiveTranscriptionSection({
  conversationId,
}: LiveTranscriptionSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerRef = useRef<any>(null);
  const [isVideoMounted, setIsVideoMounted] = useState(false);

  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  const [loadingData, setLoadingData] = useState(true);
  const [loadingVideo, setLoadingVideo] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [durations, setDurations] = useState<{[key: string]: number}>({});

  const getVideoDuration = useCallback((url: string): Promise<number> => {
    return new Promise((resolve) => {
      const video = document.createElement('video');
      video.preload = 'metadata';
      
      video.onloadedmetadata = () => {
        URL.revokeObjectURL(url);
        resolve(video.duration);
      };
      
      video.onerror = () => {
        console.error('Error loading video for duration check');
        resolve(0);
      };
      
      video.src = mediaUrl(url);
    });
  }, []);

  useEffect(() => {
    const loadDurations = async () => {
      const newDurations: {[key: string]: number} = {};
      
      for (const video of videos) {
        if (!durations[video.url]) {
          const duration = await getVideoDuration(video.url);
          newDurations[video.url] = duration;
        }
      }
      
      if (Object.keys(newDurations).length > 0) {
        setDurations(prev => ({
          ...prev,
          ...newDurations
        }));
      }
    };
    
    loadDurations();
  }, [videos, durations, getVideoDuration]);

  const formatDuration = (seconds: number): string => {
    if (!seconds || isNaN(seconds)) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const setVideoRef = useCallback((element: HTMLVideoElement | null) => {
    videoRef.current = element;
    setIsVideoMounted(!!element);
  }, []);

  // Fetch videos only
  useEffect(() => {
    if (!conversationId) return;

    let isMounted = true;

    const fetchVideos = async () => {
      setLoadingData(true);
      setError(null);
      try {
        const res = await fetch(
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/0a356ac7-4d8c-433e-8283-c56afb267798",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ conversationId }),
          }
        );

        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

        const data = await res.json();
        const validVideos = Array.isArray(data.videos)
          ? data.videos.filter((v: any) => v?.url)
          : [];

        if (!isMounted) return;

        if (validVideos.length === 0) {
          setError("No valid videos found");
        } else {
          setVideos(validVideos);
          setSelectedVideo(validVideos[0]);
        }
      } catch (err: any) {
        if (!isMounted) return;
        setError(err.message || "Failed to fetch videos");
      } finally {
        if (!isMounted) return;
        setLoadingData(false);
      }
    };

    fetchVideos();

    return () => {
      isMounted = false;
    };
  }, [conversationId]);

  // Init player once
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
    player.on("error", () => setLoadingVideo(false));

    if (selectedVideo) {
      setLoadingVideo(true);
  player.src({ src: mediaUrl(selectedVideo.url), type: "video/mp4" });
      player.load();
    }

    return () => {
      if (!player.isDisposed()) player.dispose();
    };
  }, [isVideoMounted]);

  // Update source when selectedVideo changes
  useEffect(() => {
    if (!selectedVideo || !playerRef.current) return;
    const player = playerRef.current;

    if (!player.isDisposed()) {
      setLoadingVideo(true);
  player.src({ src: mediaUrl(selectedVideo.url), type: "video/mp4" });
      player.load();
      player.play().catch(() => {
        // Autoplay blocked — let user click play
      });
    }
  }, [selectedVideo]);

  return (
    <div className="md:p-6 p-2 bg-white/10 border border-white/20 rounded-2xl">
      <h2 className="text-xl font-semibold mb-2">
        1.1 Live transcription of body language & facial expressions
      </h2>
      <p className="text-gray-400 mb-6 text-sm">
        Identifies key user concerns and suggestions from transcripts.{" "}
      </p>

      {/* Main Video */}
      <div className="video-container relative rounded-xl overflow-hidden w-full md:mb-2 mb-3 bg-white/10">
        {loadingData ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-500"></div>
          </div>
        ) : error ? (
          <div className="absolute inset-0 flex items-center justify-center text-red-500">
            {error}
          </div>
        ) : selectedVideo ? (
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

      {/* Playlist */}
      {!loadingData && videos.length > 0 && (
        <div className="flex overflow-x-auto space-x-3 pb-2 scrollbar-hide">
          {videos.map((video, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedVideo(video)}
              className={`shrink-0 w-20 cursor-pointer border rounded-lg overflow-hidden ${
                selectedVideo?.url === video.url
                  ? "border-purple-500"
                  : "border-gray-700"
              }`}
            >
              <div className="relative">
                <video
                  src={mediaUrl(video.url)}
                  className="w-20 h-10 object-cover"
                  muted
                />
                {loadingVideo && selectedVideo?.url === video.url && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                  </div>
                )}
              </div>
              <p className="text-xs text-center p-1 bg-black/50 text-white truncate">
                {durations[video.url] ? formatDuration(durations[video.url]) : '--:--'}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
