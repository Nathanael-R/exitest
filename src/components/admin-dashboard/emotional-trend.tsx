import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronDown } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useEmotionalTrend } from "@/data/hooks/admin-dashboard/useEmotionalTrend";
import dayjs from "dayjs";
import { useTranslation } from "react-i18next";
import { Skeleton } from "@/components/ui/skeleton";
function EmotionalTrend() {
  const { data, isLoading, isError } = useEmotionalTrend();
  const { t } = useTranslation();

  const chartData = (data ?? [])
    .map((d) => ({
      month: dayjs(`${d.month}-01`).format("MMM"),
      focus: Math.round((d.averageConfidence ?? 0) * 100),
      _ts: dayjs(`${d.month}-01`).valueOf(),
    }))
    .sort((a, b) => a._ts - b._ts);

  const chartConfig = {
    focus: {
      label: t("admin.metrics.confidence"),
      color: "hsl(var(--chart-1))",
    },
    val: { label: "Value", color: "hsl(var(--chart-2))" },
  };
  return (
    <Card className="border-white/10 bg-transparent lg:col-span-2 backdrop-blur-xl">
      <CardHeader className="flex items-center justify-between">
        <CardTitle className="text-white text-xl font-orbitron">
          {t("admin.avgEmotionalTrend")}
        </CardTitle>
        <div className="flex gap-4">
          <Select defaultValue="">
            <SelectTrigger
              className="max-w-36 text-white rounded-l border  border-white/50 sm:ml-auto sm:flex "
              aria-label="Select a value" 
              disabled
            >
              <SelectValue placeholder={t("admin.metrics.confidence")!} className="text-white/90" />
            </SelectTrigger>
            <SelectContent
              className="rounded-xl bg-black text-white w-48"
              sideOffset={5}
            >
              <SelectItem value="first" className="hover:bg-white/10">
                0 - 19
              </SelectItem>
              <SelectItem value="second" className="hover:bg-white/10">
                20 - 39
              </SelectItem>
              <SelectItem value="third" className="hover:bg-white/10">
                40 - 59
              </SelectItem>
              <SelectItem value="fourth" className="hover:bg-white/10">
                60 - 79
              </SelectItem>
              <SelectItem value="fifth" className="hover:bg-white/10">
                80 - 100
              </SelectItem>
            </SelectContent>
          </Select>
          {/* <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-white/5 border border-white/20 text-white rounded-md px-6">
                Confidence
                <ChevronDown />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl bg-black/80 border border-white/20 text-white backdrop-blur-lg">
              <p>More Info</p>
              <Card className="bg-black/90 border border-white/20 rounded-xl py-0">
                <CardHeader className="flex items-center gap-2 py-5 sm:flex-row">
                  <CardTitle className="text-white font-orbitron text-xl">
                    Avg. Emotional Trend over Time
                  </CardTitle>
                  <Select defaultValue="90d">
                    <SelectTrigger
                      className="max-w-36 text-white rounded-l border  border-white/50 sm:ml-auto sm:flex "
                      aria-label="Select a value"
                    >
                      <SelectValue
                        placeholder="Last 3 months"
                        className="text-white/90"
                      />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl bg-black text-white">
                      <SelectItem
                        value="90d"
                        className="rounded-lg hover:bg-white/10"
                      >
                        Last 3 months
                      </SelectItem>
                      <SelectItem
                        value="30d"
                        className="rounded-lg hover:bg-white/10"
                      >
                        Last 30 days
                      </SelectItem>
                      <SelectItem
                        value="7d"
                        className="rounded-lg hover:bg-white/10"
                      >
                        Last 7 days
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </CardHeader>
                <CardContent className="p-0 pr-10 bg-transparent  backdrop-blur-xl">
                  <ChartContainer config={chartConfig} className="h-48 w-full">
                    <AreaChart data={focusData}>
                      <defs>
                        <filter
                          id="glow"
                          x="-50%"
                          y="-50%"
                          width="200%"
                          height="200%"
                        >
                          <feGaussianBlur
                            stdDeviation="10"
                            result="coloredBlur"
                          />
                          <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>
                      <CartesianGrid
                        stroke="hsl(var(--border))"
                        opacity={0.2}
                        vertical={false}
                      />
                      <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={5}
                      />
                      <YAxis dataKey="focus" axisLine={false} tickMargin={10} />
                      <ChartTooltip
                        cursor={{ stroke: "hsl(var(--border))" }}
                        content={<ChartTooltipContent />}
                      />
                      <Area
                        type="bump"
                        dataKey="focus"
                        stroke="white"
                        strokeWidth={3}
                        fill="transparent"
                        style={{ filter: "url(#glow)" }}
                      />
                    </AreaChart>
                  </ChartContainer>
                </CardContent>
              </Card>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <BookOpenText size={15} />
                  <p className="text-sm">Summarized Insight</p>
                </div>
                <div className="flex gap-6 pl-2">
                  <div className="bg-gray-600 min-h-8 w-[1px]" />
                  <p className="text-xs text-gray-300 leading-4">
                    Confidence has steadily risen over the past three months,
                    with a peak in July. The June dip suggests challenges in
                    maintaining confidence after summer, consider motivational
                    boosters or mid-course reinforcement.
                  </p>
                </div>
              </div>
            </DialogContent>
          </Dialog> */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="bg-white/10 border-white/20 text-white px-3"
                disabled
              >
                {t("admin.allTime")}
                <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-green-400 rounded-sm" />
                  <div className="text-sm">{t("admin.metrics.confidence")}</div>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-yellow-400 rounded-sm" />
                  <div className="text-sm">{t("admin.metrics.focus")}</div>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-red-400 rounded-sm" />
                  <div className="text-sm">{t("admin.metrics.stress")}</div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="p-0 pr-10">
        {isLoading ? (
          <div className="px-5">

          <Skeleton className="h-56 w-full bg-white/10" />
          </div>
        ) : isError ? (
          <div className="h-56 flex items-center justify-center text-gray-400 text-sm">
            {t("admin.trendLoadError")}
          </div>
        ) : chartData.length === 0 ? (
          <div className="h-56 flex items-center justify-center text-gray-400 text-sm">
            {t("admin.noTrendData")}
          </div>
        ) : (
        <ChartContainer config={chartConfig} className="h-56 w-full">
          <AreaChart data={chartData}>
            <defs>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="10" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <CartesianGrid
              stroke="hsl(var(--border))"
              opacity={0.2}
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={5}
            />
            <YAxis dataKey="focus" axisLine={false} tickMargin={10} domain={[0, 100]} />
            <ChartTooltip
              cursor={{ stroke: "hsl(var(--border))" }}
              content={<ChartTooltipContent />}
            />
            <Area
              type="bump"
              dataKey="focus"
              stroke="white"
              strokeWidth={3}
              fill="transparent"
              style={{ filter: "url(#glow)" }}
            />
          </AreaChart>
        </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}

export default EmotionalTrend;
