import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

// Extracted posture rows so the UI maps from data only.
const postureRows = [
  {
    label: "Header",
    segments: [
      "bg-orange-500",
      "bg-yellow-200",
      "bg-orange-500",
      "bg-yellow-300",
      "bg-orange-500",
      "bg-yellow-400",
      "bg-orange-400",
      "bg-orange-500",
      "bg-yellow-300",
      "bg-orange-500",
    ],
  },
  {
    label: "Features",
    segments: [
      "bg-yellow-300",
      "bg-yellow-200",
      "bg-yellow-300",
      "bg-orange-400",
      "bg-yellow-300",
      "bg-yellow-400",
      "bg-orange-300",
      "bg-orange-400",
      "bg-yellow-300",
      "bg-yellow-200",
    ],
  },
  {
    label: "CTA",
    segments: [
      "bg-orange-500",
      "bg-red-400",
      "bg-orange-500",
      "bg-red-400",
      "bg-orange-600",
      "bg-yellow-400",
      "bg-orange-500",
      "bg-yellow-400",
      "bg-orange-600",
      "bg-orange-400",
    ],
  },
  {
    label: "Footer",
    segments: [
      "bg-yellow-200",
      "bg-orange-300",
      "bg-yellow-200",
      "bg-yellow-300",
      "bg-yellow-200",
      "bg-orange-300",
      "bg-yellow-200",
      "bg-yellow-400",
      "bg-yellow-200",
      "bg-yellow-400",
    ],
  },
  {
    label: "Button",
    segments: [
      "bg-orange-400",
      "bg-red-500",
      "bg-orange-400",
      "bg-orange-600",
      "bg-orange-400",
      "bg-red-500",
      "bg-red-400",
      "bg-red-500",
      "bg-orange-600",
      "bg-orange-500",
    ],
  },
];

// Shades used for the gaze intensity column (top->bottom).
const gazeShades = [
  "bg-amber-700",
  "bg-amber-600",
  "bg-amber-500",
  "bg-amber-400",
  "bg-amber-300",
  "bg-amber-200",
  "bg-amber-100",
  "bg-amber-50",
];

function UserPosture() {
  return (
    <div className="flex flex-col md:flex-row  gap-6">
      <Card className="rounded-xl border-none aspect-square md:w-1/3 flex-shrink-0 flex-grow-0 bg-gray-900">
        <div className="relative bg-gray-800 rounded-lg overflow-hidden h-full">
          <img
            src="/person-with-glasses-in-video-call-interface.jpg"
            alt="Video feed showing participant with face tracking"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4">
            <Badge
              variant="secondary"
              className="bg-black/20 py-2 px-4 rounded-full text-white"
            >
              Kelly Bjorn
            </Badge>
          </div>
          <Badge
            variant="secondary"
            className="absolute top-4 space-x-2 right-4 rounded-full bg-black/20 py-2 px-4 text-white"
          >
            <div className="size-2 bg-red-500 rounded-full" />
            <span className="font-bold">REC</span>
          </Badge>
        </div>
      </Card>
      <Card className="flex gap-15 flex-grow bg-brand-primary border-brand-border p-5">
        <div className=" rounded-lg p-4 h-full flex-grow">
          <div className="h-[97%] overflow-x-auto pt-10">
            {(() => {
              const maxCols = Math.max(
                ...postureRows.map((r) => r.segments.length)
              );
              return postureRows.map((row, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-20 text-gray-300 sticky left-0 z-10">
                    {row.label}
                  </div>
                  <div
                    className="grid w-full"
                    style={{
                      gridTemplateColumns: `repeat(${maxCols}, minmax(0, 1fr))`,
                    }}
                  >
                    {Array.from({ length: maxCols }).map((_, colIndex) => {
                      const color = row.segments[colIndex];
                      return (
                        <div
                          key={colIndex}
                          className={`${color ?? "bg-transparent"} w-full`}
                          style={{ aspectRatio: "1 / 1" }}
                        />
                      );
                    })}
                  </div>
                </div>
              ));
            })()}
          </div>
          <div className="flex justify-between text-gray-400 ml-19">
            <span>00:00</span>
            <span>02:00</span>
            <span>04:00</span>
            <span>06:00</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex flex-col h-[70%] w-3 gap-1 rounded">
            {gazeShades.map((shade, i) => (
              <div key={i} className={`${shade} w-full flex-1 rounded-sm`} />
            ))}
          </div>
          <div className="text-gray-400 transform -rotate-90">
            Gaze Intensity
          </div>
          <div className="flex-grow h-2 bg-gray-600 rounded-full" />
        </div>
      </Card>
    </div>
  );
}

export default UserPosture;
