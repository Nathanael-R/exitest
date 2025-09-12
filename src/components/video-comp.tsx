import { useVideoPlaylist } from "@/data/hooks/useVideoPlaylist";
import { useEffect, useMemo, useRef } from "react";
import WaveSurfer from "wavesurfer.js";
import { mediaUrl } from "@/lib/media";
import { toObjectUrlViaArrayBuffer } from "@/lib/audio";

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


  useEffect(() => {
  const container = waveformContainerRef.current;
  const video = videoRef.current;
  if (!container || !video || !selected?.url) return;

    if (wsRef.current) {
      wsRef.current.destroy();
      wsRef.current = null;
    }
    const ensureSizeAndInit = (audioSrc: string) => {
      const width = (container as HTMLDivElement).offsetWidth;
      if (!width) return false;

      const audio = new Audio(audioSrc);
      audio.muted = true;
      audio.preload = 'auto';
      audioRef.current = audio;

      const ws = WaveSurfer.create({
        container,
        progressColor: '#8b5cf6',
        height: 15,
        backend: 'MediaElement',
        barGap: 1,
        barWidth: 2,
        normalize: import.meta.env.DEV,
        // Important: when providing a media element, don't also pass url to avoid re-binding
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

      // If MediaElement path fails to become ready, fall back to WebAudio+Blob
      let fallbackTimer: number | undefined;
      const scheduleFallback = () => {
        // 4s should be ample for small audio; tune if needed
        fallbackTimer = window.setTimeout(async () => {
          try {
            if (!wsRef.current || wsRef.current !== ws) return; // already replaced
            console.warn('WaveSurfer MediaElement path slow; retrying with WebAudio+Blob');
            // Teardown current instance
            ws.un('click', onWsInteract);
            ws.destroy();
            wsRef.current = null;
            // Build a blob for the audio
            const { objectUrl } = await toObjectUrlViaArrayBuffer(audioSrc);
            const blobRes = await fetch(objectUrl);
            const blob = await blobRes.blob();
            // Create WebAudio instance
            const ws2 = WaveSurfer.create({
              container,
              progressColor: '#8b5cf6',
              height: 15,
              backend: 'WebAudio',
              barGap: 1,
              barWidth: 2,
              normalize: import.meta.env.DEV,
            });
            // keep click to seek video
            ws2.on('click', onWsInteract);
            ws2.on('error', (e) => console.error('WaveSurfer WebAudio error', e));
            ws2.on('ready', () => {
              // No audio playback here; we drive time from the video
              ws2.setMuted(true);
            });
            // Drive waveform position from the video time
            const onVideoTimeForWebAudio = () => {
              ws2.setTime(video.currentTime || 0);
            };
            video.addEventListener('timeupdate', onVideoTimeForWebAudio);
            // Also align on play
            const onVideoPlayForWebAudio = () => {
              ws2.setTime(video.currentTime || 0);
            };
            video.addEventListener('play', onVideoPlayForWebAudio);

            await ws2.loadBlob(blob);
            wsRef.current = ws2;

            // Replace cleanup to include ws2 + listeners
            cleanup = () => {
              ro.disconnect();
              ws2.un('click', onWsInteract);
              ws2.destroy();
              video.removeEventListener('timeupdate', onVideoTimeForWebAudio);
              video.removeEventListener('play', onVideoPlayForWebAudio);
              video.removeEventListener('play', onVideoPlay);
              video.removeEventListener('pause', onVideoPause);
              video.removeEventListener('timeupdate', onVideoTime);
              try { audio.pause(); audio.src = ''; } catch {}
              wsRef.current = null;
              audioRef.current = null;
            };
          } catch (err) {
            console.error('WaveSurfer fallback failed:', err);
          }
        }, 4000);
      };

      // If not ready soon, try fallback. Clear timer when ready.
      scheduleFallback();
      ws.on('ready', () => {
        if (fallbackTimer) {
          clearTimeout(fallbackTimer);
          fallbackTimer = undefined;
        }
      });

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
        if (fallbackTimer) clearTimeout(fallbackTimer);
      };
    };

    let cleanup: (() => void) | null = null;
    let revokeUrl: string | null = null;

    const startInit = (srcToUse: string) => {
      if (cleanup) return; // already initialized
      const res = ensureSizeAndInit(srcToUse);
      if (res === false) {
        const ro = new ResizeObserver(() => {
          if (!cleanup && (container as HTMLDivElement).offsetWidth) {
            ro.disconnect();
            cleanup = ensureSizeAndInit(srcToUse) as unknown as (() => void) | null;
          }
        });
        ro.observe(container);
        requestAnimationFrame(() => {
          if (!cleanup) cleanup = ensureSizeAndInit(srcToUse) as unknown as (() => void) | null;
        });
      } else {
        cleanup = res as unknown as (() => void) | null;
      }
    };

    // Prefer a CORS-less path: fetch as ArrayBuffer → Blob URL for the audio used by WaveSurfer
    const USE_ARRAYBUFFER_FOR_AUDIO = true;
    (async () => {
      const raw = mediaUrl(selected?.url);
      let srcToUse = raw;
      if (USE_ARRAYBUFFER_FOR_AUDIO) {
        try {
          const { objectUrl } = await toObjectUrlViaArrayBuffer(raw);
          srcToUse = objectUrl;
          revokeUrl = objectUrl;
        } catch (e) {
          console.warn('ArrayBuffer path failed, falling back to direct URL:', e);
          srcToUse = raw;
        }
      }

      if (video.readyState >= 1) {
        startInit(srcToUse);
      } else {
        const onMeta = () => {
          startInit(srcToUse);
          video.removeEventListener('loadedmetadata', onMeta);
        };
        video.addEventListener('loadedmetadata', onMeta);
      }
    })();

    return () => {
      if (cleanup) cleanup();
      if (revokeUrl) {
        try { URL.revokeObjectURL(revokeUrl); } catch {}
      }
    };
  }, [selected?.url]);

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
                src={mediaUrl(selected.url)}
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
                          src={mediaUrl(video.url)}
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
