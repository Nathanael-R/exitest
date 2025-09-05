import React, { useEffect, useRef, useState } from "react";

interface Frame {
  _id: string;
  image: string;
  timestamp: string;
  toolName: string;
  conversationId: string;
  body_language: string;
  facial_expression: string;
  confidence: string;
}

interface ScreenshotTaggingProps {
  conversationId?: string;
}

export function ScreenshotTagging({ conversationId }: ScreenshotTaggingProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [frameData, setFrameData] = useState<{
    status: "idle" | "loading" | "succeeded" | "failed";
    data: Frame[] | null;
    error: string | null;
  }>({
    status: "idle",
    data: null,
    error: null,
  });

  // store refs for thumbnails
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!conversationId) return;

    const fetchFrameData = async () => {
      setFrameData((prev) => ({ ...prev, status: "loading" }));
      try {
        const response = await fetch(
          "https://n8n-nzgas-u27047.vm.elestio.app/webhook/get-frames",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ conversationId }),
          }
        );

        if (!response.ok) throw new Error("Failed to fetch frame data");

        const data = await response.json();
        setFrameData({
          status: "succeeded",
          data,
          error: null,
        });
      } catch (error) {
        setFrameData({
          status: "failed",
          data: null,
          error: error instanceof Error ? error.message : "An error occurred",
        });
      }
    };

    fetchFrameData();
  }, [conversationId]);

  // scroll selected thumbnail into view when index changes
  useEffect(() => {
    if (thumbnailRefs.current[selectedImageIndex]) {
      thumbnailRefs.current[selectedImageIndex]?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [selectedImageIndex]);

  if (!conversationId) {
    return <div className="p-4 text-gray-400">No conversation selected</div>;
  }

  if (frameData.status === "loading") {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (frameData.status === "failed") {
    return <div className="p-4 text-red-400">Error: {frameData.error}</div>;
  }

  if (!frameData.data || frameData.data.length === 0) {
    return <div className="p-4 text-gray-400">No frame data available</div>;
  }

  const selectedFrame = frameData.data[selectedImageIndex];

  return (
    <div className="col-span-12 md:col-span-6 lg:col-span-4 h-full flex flex-col">
      <div className="p-4 md:p-6 rounded-2xl backdrop-blur-md bg-white/10 border border-white/10 h-full flex flex-col">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-white mb-2">
            1.5 Screenshot Tagging
          </h2>
        </div>

        <div className="flex-1 flex flex-col gap-4">
          <div className="relative rounded-2xl overflow-hidden mb-4 bg-black/20 p-2">
            <div className="relative">
              <img
                src={selectedFrame.image}
                alt={`Analysis snapshot ${selectedImageIndex + 1}`}
                className="w-full h-[200px] object-contain mx-auto rounded-xl"
              />
              {/* <p className="text-gray-400 text-sm">{selectedFrame.toolName}</p> */}

              <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                {new Date(selectedFrame.timestamp).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                  hour12: true,
                })} 
                 - {selectedFrame.facial_expression}
              </div>

              {/* <div className="pt-0">
            <div className="absolute bottom-2 left-2  text-gray-300 text-xs px-2  rounded">
              {new Date(selectedFrame.timestamp).toLocaleString()}
            </div>
          </div> */}
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex overflow-x-auto pb-5 space-x-2 pr-2 mt-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {frameData.data.map((frame, index) => (
              <button
                key={frame._id}
                ref={(el) => {
                  thumbnailRefs.current[index] = el;
                }}
                className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                  index === selectedImageIndex
                    ? "border-blue-500"
                    : "border-gray-600 hover:border-gray-500"
                }`}
                onClick={() => setSelectedImageIndex(index)}
              >
                <img
                  src={frame.image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
          {/* Timestamp */}
          {/* <div className="pt-0">
         <div className="absolute bottom-2 left-2  text-gray-300 text-xs px-2  rounded">
            {new Date(selectedFrame.timestamp).toLocaleString()}
          </div>
         </div> */}
        </div>
      </div>
    </div>
  );
}
