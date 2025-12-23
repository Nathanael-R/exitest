import { useFrames } from "@/data/hooks/useFrames";
import { useEffect, useMemo, useRef, useState } from "react";
import { compareTimestamps } from "@/lib/timestamp";

interface VisualFrameProps {
  conversationId?: string;
}

export function VisualFrames({ conversationId }: VisualFrameProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { frames, isLoading, error } = useFrames({ conversationId });

  const orderedFrames = useMemo(() => {
    return frames
      .slice()
      .sort((a, b) => {
        const relativeComparison = compareTimestamps(
          a.relativeTimestamp,
          b.relativeTimestamp
        );

        if (relativeComparison !== 0) {
          return relativeComparison;
        }

        return compareTimestamps(a.timestamp, b.timestamp);
      });
  }, [frames]);

  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (selectedImageIndex >= orderedFrames.length) {
      setSelectedImageIndex(0);
    }
  }, [orderedFrames, selectedImageIndex]);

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
    return <div className="p-4 text-red-400">Error: {error}</div>;
  }

  if (!orderedFrames.length) {
    return <div className="p-4 text-gray-400">No frame data available</div>;
  }

  const selectedFrame = orderedFrames[selectedImageIndex];

  return (
    <div className="max-w-xl h-full flex flex-col">
      <div className="rounded-xl overflow-hidden">
        <img
          src={selectedFrame.image}
          alt={`Analysis snapshot ${selectedImageIndex + 1}`}
          className="w-full h-[400px] object-contain mx-auto"
        />
      </div>

      <div className="flex overflow-x-auto pb-3 space-x-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {orderedFrames.map((frame, index) => (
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
  );
}
