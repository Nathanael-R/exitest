import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type SegmentType = "positive" | "hesitation" | "friction";

const COLORS: Record<SegmentType, string> = {
  positive: "#34D399", // green-400
  hesitation: "#F59E0B", // amber-500
  friction: "#F43F5E", // rose-500
};

type Segment = {
  type: SegmentType;
  time: string;
  note?: string;
};

function UserResponseMapping({conversationId}: {conversationId: string}) {

  const segments: Segment[] = [
    {
      type: "positive",
      time: "00:00",
      note: "User is engaged and responsive",
    },
    {
      type: "hesitation",
      time: "01:0",
      note: "Uncertainty about flow",
    },
    {
      type: "positive",
      time: "02:00",
      note: "User is engaged and responsive",
    },
    {
      type: "hesitation",
      time: "03:00",
      note: "Mild hesitation at start",
    },
    {
      type: "friction",
      time: "04:00",
      note: "User is confused and uncertain",
    },
    {
      type: "friction",
      time: "05:00",
      note: "User is confused and uncertain",
    },
  ];

  return (
    <Card className="bg-[#121212] border-white/10">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-white">
          6.4 – Time-Based UX Response Mapping
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col justify-center gap-6">
          <div className="flex gap-4">
            <div className="w-24 text-sm text-gray-300 mt-5">Expression</div>
            <div className="grid grid-cols-6 w-full">
              {segments.map((seg, idx) => (
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="text-center space-y-3">
                        <div className="border-x h-16 py-5 flex items-center">
                          <div
                            key={`${seg.type}-${idx}`}
                            className={`relative flex-1 h-10 w-full border-x-white`}
                            style={{ backgroundColor: COLORS[seg.type] }}
                          ></div>
                        </div>
                        <p className="text-white">{seg.time}</p>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent className="bg-white/20 border border-white/10">{seg.note}</TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-6 text-xs mx-auto">
            <div className="flex items-center gap-2">
              <span className="inline-block w-3 h-3 rounded-full bg-green-400" />
              <span className="text-gray-300">Positive</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-3 h-3 rounded-full bg-amber-500" />
              <span className="text-gray-300">Hesitation</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-3 h-3 rounded-full bg-rose-500" />
              <span className="text-gray-300">Friction</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default UserResponseMapping;
