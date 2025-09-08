import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import React from "react";
import { Pie, PieChart } from "recharts";

function SimulationComp() {
  const chartData = [
    { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
    { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
    { browser: "firefox", visitors: 150, fill: "var(--color-firefox)" },
  ];

  const chartConfig = {
    firefox: {
      label: "Firefox",
      color: "whitesmoke",
    },
    chrome: {
      label: "Chrome",
      color: "red",
    },
    safari: {
      label: "Safari",
      color: "green",
    },
  } satisfies ChartConfig;
  return (
    <Card className="border-white/20 rounded-2xl backdrop-blur-md bg-white/5">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-white">
          5.3 - Simulation of Audience Reaction to Future Decisions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Proposal: Raise pricing by 20%",
              positive: 72.56,
              negative: 29.34,
              neutral: 17.83,
            },
            {
              title: "Proposal: Buy a new Plant",
              positive: 72.56,
              negative: 29.34,
              neutral: 17.83,
            },
            {
              title: "Proposal: Cut offshore funding",
              positive: 72.56,
              negative: 29.34,
              neutral: 17.83,
            },
          ].map((proposal, index) => (
            <Card key={index} className="space-y-4 bg-white/10 border-none">
              <CardTitle className="p-6 text-white">
                {proposal.title}
              </CardTitle>

              <CardContent  className="space-y-6">
                <ChartContainer
                  config={chartConfig}
                  className="mx-auto aspect-square max-h-[250px]"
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
                      innerRadius={60}
                      cornerRadius={5}
                    />
                  </PieChart>
                </ChartContainer>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-4 bg-green-500 rounded-sm"></div>
                    <span className="text-sm text-white/70">Positive</span>
                    <span className="ml-auto text-sm text-white">
                      {proposal.positive}%
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-4 bg-red-500 rounded-sm"></div>
                    <span className="text-sm text-white/70">Negative</span>
                    <span className="ml-auto text-sm text-white">
                      {proposal.negative}%
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-4 bg-gray-500 rounded-sm"></div>
                    <span className="text-sm text-white/70">Neutral</span>
                    <span className="ml-auto text-sm text-white">
                      {proposal.neutral}%
                    </span>
                  </div>
                </div>

                <div className="text-gray-400 space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="text-white">Risk Level:</p>
                    <span className="text-white">High</span>
                  </div>
                  <div>
                    Adjustment:{" "}
                    <span className="text-white">
                      Emphasize added service value
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default SimulationComp;
