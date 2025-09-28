export const EmotionCharts = () => (
    <CardContent className="grid grid-cols-1 sm:grid-cols-3">
      <div className="text-center">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square w-[150px] max-h-[150px] "
        >
          <RadialBarChart
            data={chartData}
            startAngle={90}
            endAngle={-270}
            innerRadius={52}
            outerRadius={70}
          >
            <PolarAngleAxis type="number" domain={[30, 100]} tick={false} />
            <RadialBar
              dataKey="visitors"
              cornerRadius={10}
              background={{ fill: "var(--color-safari)", opacity: 0.2 }}
            />
            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-yellow-500 text-3xl font-bold"
                        >
                          {firstEmotionPct.toFixed(0)}%
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </PolarRadiusAxis>
          </RadialBarChart>
        </ChartContainer>
        <p className="text-white/80">{firstEmotionLabel}</p>
      </div>
      <div className="text-center">
        <ChartContainer
          config={advancedChartConfig}
          className="mx-auto aspect-square w-[150px] max-h-[150px]"
        >
          <RadialBarChart
            data={advancedChartData}
            startAngle={90}
            endAngle={-270}
            innerRadius={52}
            outerRadius={70}
          >
            <PolarAngleAxis
              angleAxisId={0}
              type="number"
              domain={[0, 100]}
              tick={false}
            />
            <PolarGrid
              gridType="circle"
              radialLines={false}
              stroke="none"
              polarRadius={[76, 64]}
            />
            <RadialBar
              angleAxisId={0}
              dataKey="visitors"
              cornerRadius={10}
              background={{ fill: "var(--color-advanced)", opacity: 0.2 }}
            />
            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-purple-500 text-3xl font-bold"
                        >
                          {secondEmotionPct.toFixed(0)}%
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </PolarRadiusAxis>
          </RadialBarChart>
        </ChartContainer>
        <p className="text-white/80">{secondEmotionLabel}</p>
      </div>
      <div className="text-center">
        <ChartContainer
          config={proChartConfig}
          className="mx-auto aspect-square w-[150px] max-h-[180px]"
        >
          <RadialBarChart
            data={proChartData}
            startAngle={90}
            endAngle={-270}
            innerRadius={52}
            outerRadius={70}
          >
            <PolarAngleAxis
              angleAxisId={0}
              type="number"
              domain={[0, 100]}
              tick={false}
            />
            <PolarGrid
              gridType="circle"
              radialLines={false}
              stroke="none"
              polarRadius={[76, 64]}
            />
            <RadialBar
              angleAxisId={0}
              dataKey="visitors"
              cornerRadius={10}
              background={{ fill: "var(--color-pro)", opacity: 0.2 }}
            />
            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-blue-400 text-3xl font-bold"
                        >
                          {thirdEmotionPct.toFixed(0)}%
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </PolarRadiusAxis>
          </RadialBarChart>
        </ChartContainer>
        <p className="text-white/80">{thirdEmotionLabel}</p>
      </div>
    </CardContent>
  );