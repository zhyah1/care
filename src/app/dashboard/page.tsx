import HealthSummaryCard from '@/components/HealthSummaryCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, CalendarDays, Pill, TestTube2, TrendingUp, Lightbulb } from 'lucide-react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { Bar, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Line, LineChart } from "recharts"

// Example function to fetch data (replace with actual API call)
async function getDashboardData() {
  // Mock data for demonstration
  return {
    appointments: { count: 2, next: '2024-12-15, Dr. Smith' },
    medications: { count: 3, current: 'Lisinopril, Metformin, Atorvastatin' },
    latestLab: { name: 'Cholesterol', value: 180, unit: 'mg/dL', date: '2024-11-01' },
    insights: [
      'Maintain regular exercise for better blood pressure control.',
      'Consider scheduling your flu shot based on recent guidelines.',
      'Your medication adherence seems consistent, keep it up!',
    ],
    healthTrends: [
      { month: "Jan", steps: 7000, sleep: 7.5 },
      { month: "Feb", steps: 7500, sleep: 7.0 },
      { month: "Mar", steps: 8000, sleep: 7.2 },
      { month: "Apr", steps: 7200, sleep: 6.8 },
      { month: "May", steps: 8500, sleep: 7.5 },
    ],
  };
}

const chartConfig = {
  steps: { label: "Steps", color: "hsl(var(--primary))" },
  sleep: { label: "Sleep (hrs)", color: "hsl(var(--accent))" },
} satisfies import("@/components/ui/chart").ChartConfig;


export default async function DashboardPage() {
  const data = await getDashboardData();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <HealthSummaryCard 
          title="Upcoming Appointments" 
          content={data.appointments.count}
          footer={`Next: ${data.appointments.next}`}
          icon={CalendarDays}
        />
        <HealthSummaryCard 
          title="Active Medications" 
          content={data.medications.count}
          footer="View details"
          icon={Pill}
        />
        <HealthSummaryCard 
          title="Latest Lab Result" 
          content={`${data.latestLab.value} ${data.latestLab.unit}`}
          footer={`${data.latestLab.name} on ${data.latestLab.date}`}
          icon={TestTube2}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              Health Trends
            </CardTitle>
            <CardDescription>Monthly average steps and sleep duration.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] p-6">
            <ChartContainer config={chartConfig} className="w-full h-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.healthTrends} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--foreground))" />
                  <YAxis yAxisId="left" stroke="hsl(var(--primary))" />
                  <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--accent))" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Line yAxisId="left" type="monotone" dataKey="steps" stroke="var(--color-steps)" strokeWidth={2} dot={true} />
                  <Line yAxisId="right" type="monotone" dataKey="sleep" stroke="var(--color-sleep)" strokeWidth={2} dot={true} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-6 w-6 text-primary" />
              AI Insights
            </CardTitle>
            <CardDescription>Personalized recommendations for you.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {data.insights.map((insight, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-accent mr-2">&#8226;</span> {/* Bullet point */}
                  <p className="text-sm text-foreground/90">{insight}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
