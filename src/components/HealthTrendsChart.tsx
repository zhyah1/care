
'use client';

import type { ChartConfig } from "@/components/ui/chart";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { CartesianGrid, XAxis, YAxis, ResponsiveContainer, Line, LineChart } from "recharts";

// Define chartConfig here
const chartConfig = {
  steps: { label: "Steps", color: "hsl(var(--primary))" },
  sleep: { label: "Sleep (hrs)", color: "hsl(var(--accent))" },
  genericMetric: { label: "Mood/Other", color: "hsl(var(--destructive))" }, // Added generic metric
} satisfies ChartConfig;

interface HealthTrendData {
  month: string;
  steps: number;
  sleep: number;
  genericMetric?: number; // Optional generic metric
}

interface HealthTrendsChartProps {
  data: HealthTrendData[];
}

export default function HealthTrendsChart({ data }: HealthTrendsChartProps) {
  return (
    <ChartContainer config={chartConfig} className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" stroke="hsl(var(--foreground))" />
          <YAxis yAxisId="left" stroke="hsl(var(--primary))" />
          <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--accent))" />
          {data.some(d => d.genericMetric !== undefined) && (
            <YAxis yAxisId="tertiary" orientation="right" stroke="hsl(var(--destructive))" hide={true} />
          )}
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Line yAxisId="left" type="monotone" dataKey="steps" stroke="var(--color-steps)" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
          <Line yAxisId="right" type="monotone" dataKey="sleep" stroke="var(--color-sleep)" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
          {data.some(d => d.genericMetric !== undefined) && (
            <Line yAxisId="tertiary" type="monotone" dataKey="genericMetric" stroke="var(--color-genericMetric)" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Mood/Other" />
          )}
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}

    