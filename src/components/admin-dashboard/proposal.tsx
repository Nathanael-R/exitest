import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "../ui/chart";
import { Pie, PieChart } from "recharts";
const chartData = [
  { browser: "chrome", visitors: 775, fill: "var(--color-chrome)" },
  { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
];

const Proposal = {
  title: "Extended Truth Flags",
  positive: 72.56,
  negative: 29.34,
};
const chartConfig = {
  chrome: {
    label: "Chrome",
    color: "red",
  },
  safari: {
    label: "Safari",
    color: "var(--color-green-300)",
  },
} satisfies ChartConfig;

export default function ProposalComp() {
  return (
    <Card className="bg-transparent backdrop-blur-xl border-white/10">
      <CardHeader>
        <CardTitle className="text-center text-white text-2xl font-orbitron">
          {Proposal.title}
        </CardTitle>
        <CardDescription className="text-center text-xs text-white/70">
          % Matches & mismatches across sessions
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[150px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="visitors"
              nameKey="browser"
              innerRadius={35}
              outerRadius={55}
            />
          </PieChart>
        </ChartContainer>

        <div className="space-y-2 text-xs mt-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-4 bg-green-300 rounded-sm"></div>
            <span className="text-sm text-white/70">Matches</span>
            <span className="ml-auto text-sm text-white">
              628 ({Proposal.positive}%)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-4 bg-red-500 rounded-sm"></div>
            <span className="text-sm text-white/70">Mismatches</span>
            <span className="ml-auto text-sm text-white">
              117 ({Proposal.negative}%)
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
