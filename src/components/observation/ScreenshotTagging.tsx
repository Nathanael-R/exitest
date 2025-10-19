import React, { useEffect, useRef, useState } from "react";
import { useFrames } from "@/data/hooks/useFrames";
import { useTranslation } from "react-i18next";

// Frame shape provided by useFrames hook

interface ScreenshotTaggingProps {
  conversationId?: string;
}

export function ScreenshotTagging({ conversationId }: ScreenshotTaggingProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { frames, isLoading, error } = useFrames({ conversationId });
  const { t } = useTranslation();
  // store refs for thumbnails
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setSelectedImageIndex(0);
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return <div className="p-4 text-red-400">Error: {(error as string) || 'Failed to load frames'}</div>;
  }

  if (!frames || frames.length === 0) {
    return <div className="p-4 text-gray-400">No frame data available</div>;
  }

  const selectedFrame = frames[selectedImageIndex];

  return (
    <div className="col-span-12 md:col-span-6 lg:col-span-4 h-full flex flex-col">
      <div className="p-4 md:p-6 rounded-2xl backdrop-blur-md bg-white/10 border border-white/10 h-full flex flex-col">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-white mb-2">
            1.5 {t("workflows.observation.sections.1.5.title", "Screenshot Tagging")}
          </h2>
        </div>

        <div className="flex-1 flex flex-col gap-2">
          <div className="relative rounded-2xl overflow-hidden bg-black/20 p-2">
            <div className="relative">
              <img
                src={selectedFrame.image}
                alt={`Analysis snapshot ${selectedImageIndex + 1}`}
                className="w-full h-[200px] object-contain mx-auto rounded-xl"
              />
              {/* <p className="text-gray-400 text-sm">{selectedFrame.toolName}</p> */}
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex overflow-x-auto pb-1 space-x-2 pr-2 mt-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {frames.map((frame, index) => (
              <button
                key={frame._id}
                ref={(el) => {
                  thumbnailRefs.current[index] = el;
                }}
                className={`shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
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
          <div className="bg-black/70 text-white text-sm flex items-center gap-1">
            {selectedFrame.relativeTimestamp} - {selectedFrame.facial_expression}
          </div>
        </div>
      </div>
    </div>
  );
}
