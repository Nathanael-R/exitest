import { useEffect, useRef, useState } from "react";
import WaveSurfer from "wavesurfer.js";
import RegionsPlugin from "wavesurfer.js/dist/plugins/regions.esm.js";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";

const data = {
  videos: [
    {
      url: "../../../../public/videos/one.mp4",
      timestamp: "2025-08-27T10:12:17.909Z",
      match: "matched",
      speech: "Yes I understand",
      emotions: "15",
    },
    {
        url: "../../../../public/videos/two.mp4",
      timestamp: "2025-08-27T10:22:42.975Z",
      match: "matched",
      speech: "Yes I understand",
      emotions: "15",
    },
    {
      url: "../../../../public/videos/three.mp4",
      timestamp: "2025-08-27T10:27:05.917Z",
      match: "unmatched",
      speech: "Yes I understand",
      emotions: "15",
    },
  ],
};

export default function ConversationPlayer() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const waveformRef = useRef<HTMLDivElement | null>(null);
  const wavesurfer = useRef<WaveSurfer | null>(null);

  useEffect(() => {
    if (!waveformRef.current || !videoRef.current) return;

    const regionsPlugin = RegionsPlugin.create();
    const currentVideo = data.videos[currentIndex];

    // Create WaveSurfer with WebAudio backend
    wavesurfer.current = WaveSurfer.create({
      container: waveformRef.current,
      waveColor: 'rgb(200, 0, 200)',
      progressColor: 'rgb(100, 0, 100)',
      height: 80,
      backend: 'WebAudio',
      plugins: [regionsPlugin],
      normalize: true,
      cursorColor: '#333',
      cursorWidth: 1,
      barWidth: 2,
      barGap: 1,
      barRadius: 3,
      audioRate: 1,
      autoCenter: true,
      hideScrollbar: true,
      // Use the video's URL directly
      url: currentVideo.url,
      // Connect to the video element for playback control
      media: videoRef.current
    });

    // Handle play/pause from the waveform
    wavesurfer.current.on('click', () => {
      if (wavesurfer.current?.isPlaying()) {
        wavesurfer.current.pause();
      } else {
        wavesurfer.current?.play();
      }
    });

    // Set up event listeners
    const video = videoRef.current;
    
    // Handle video source changes
    const handleSourceChange = () => {
      if (wavesurfer.current) {
        wavesurfer.current.seekTo(0);
      }
    };
    
    video.addEventListener('loadedmetadata', handleSourceChange);

    // Add speech markers as regions
    wavesurfer.current.on('ready', () => {
      data.videos.forEach((clip, i) => {
        regionsPlugin.addRegion({
          start: i * 5, // Replace with actual speech timestamp
          end: i * 5 + 0.5,
          color:
            clip.match === "matched"
              ? "rgba(34,197,94,0.6)" // green
              : "rgba(239,68,68,0.6)", // red
          drag: false,
          resize: false,
          id: `region-${i}`,
        });
      });
    });

    // Add error handling
    wavesurfer.current.on('error', (error) => {
      console.error('WaveSurfer error:', error);
    });

    return () => {
      // Clean up event listeners
      if (videoRef.current) {
        videoRef.current.removeEventListener('loadedmetadata', handleSourceChange);
      }
      
      // Destroy wavesurfer instance
      wavesurfer.current?.destroy();
    };
  }, [currentIndex]);

  return (
    <div className="bg-white/10 text-white p-6 rounded-xl space-y-4">
      {/* Video Player */}
      <div className="rounded-xl overflow-hidden shadow-lg">
        <video
          ref={videoRef}
          src={data.videos[currentIndex].url}
          width="100%"
          height="300"
          controls={false} // hide native controls
          className="w-full h-[300px] bg-black"
        />
      </div>

      {/* Playlist Thumbnails */}
      <div className="flex space-x-2 overflow-x-auto">
        {data.videos.map((clip, i) => (
          <div
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`w-32 cursor-pointer rounded-lg overflow-hidden border-2 ${
              currentIndex === i ? "border-indigo-500" : "border-transparent"
            }`}
          >
            <video src={clip.url} width="100%" height="80" muted />
          </div>
        ))}
      </div>

      {/* Waveform timeline (controls video) */}
      <div 
        ref={waveformRef} 
        className="w-full h-24 bg-gray-100 rounded-lg p-2 mt-2"
        style={{
          minHeight: '80px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}
      ></div>

      {/* Tooltips linked to waveform */}
      {data.videos.map((clip, i) => (
        <Tooltip
          key={i}
          id={`tooltip-${i}`}
          content={`${clip.speech} • ${clip.emotions}% • ${clip.match}`}
        />
      ))}
    </div>
  );
}
