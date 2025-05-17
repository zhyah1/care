
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Users, UserPlus, AlertTriangle, Server, Clock, Activity, PieChart as PieChartIcon } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';

// Mock data for User Registrations
const userRegistrationData = [
  { month: 'Jan', registrations: 120 },
  { month: 'Feb', registrations: 150 },
  { month: 'Mar', registrations: 200 },
  { month: 'Apr', registrations: 180 },
  { month: 'May', registrations: 220 },
  { month: 'Jun', registrations: 250 },
];

// Mock data for API Response Times
const apiResponseData = [
  { hour: '00:00', avgResponseMs: 150 },
  { hour: '04:00', avgResponseMs: 120 },
  { hour: '08:00', avgResponseMs: 130 },
  { hour: '12:00', avgResponseMs: 160 },
  { hour: '16:00', avgResponseMs: 140 },
  { hour: '20:00', avgResponseMs: 155 },
];

// Mock data for Platform Usage by Role
const platformUsageData = [
  { name: 'Patients', value: 850 },
  { name: 'Doctors', value: 150 },
  { name: 'Admins', value: 5 },
  { name: 'Hospitals', value: 20 },
];

const COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))', 'hsl(var(--destructive))', 'hsl(var(--secondary))'];


const kpiStats = [
  { title: "Daily Active Users", value: "1,234", icon: Users, trend: "+5% today" },
  { title: "New Signups (24h)", value: "42", icon: UserPlus, trend: "+10 since yesterday" },
  { title: "API Error Rate", value: "0.15%", icon: AlertTriangle, trend: "Stable" },
  { title: "Server Uptime", value: "99.98%", icon: Server, trend: "Last 30 days" },
];

export default function SystemAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <BarChart3 className="h-8 w-8 text-primary" />
          System Analytics
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiStats.map((stat) => (
          <Card key={stat.title} className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-primary">{stat.title}</CardTitle>
              <stat.icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.trend}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><UserPlus className="h-5 w-5 text-primary" /> User Registrations Over Time</CardTitle>
            <CardDescription>Monthly new user signups.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={userRegistrationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--foreground))" />
                <YAxis stroke="hsl(var(--foreground))" />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                <Legend />
                <Line type="monotone" dataKey="registrations" name="Registrations" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Clock className="h-5 w-5 text-primary" /> Average API Response Time (Mock)</CardTitle>
            <CardDescription>Average API response time in milliseconds throughout the day.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] p-4">
             <ResponsiveContainer width="100%" height="100%">
              <LineChart data={apiResponseData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="hour" stroke="hsl(var(--foreground))" />
                <YAxis stroke="hsl(var(--foreground))" label={{ value: 'ms', angle: -90, position: 'insideLeft', fill: 'hsl(var(--foreground))' }} />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} />
                <Legend />
                <Line type="monotone" dataKey="avgResponseMs" name="Avg. Response (ms)" stroke="hsl(var(--accent))" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><PieChartIcon className="h-5 w-5 text-primary" /> Platform Usage by Role</CardTitle>
            <CardDescription>Distribution of active users by their role.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] p-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={platformUsageData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  nameKey="name"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {platformUsageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}/>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Server className="h-5 w-5 text-primary" /> System Health & Logs</CardTitle>
            <CardDescription>Recent critical system events and overall health status.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mt-4 p-6 border-dashed border-2 border-muted-foreground/30 rounded-lg h-[200px]">
              <p className="text-muted-foreground">
                Real-time system health indicators and a snippet of recent critical logs would be displayed here.
              </p>
              <ul className="text-xs text-muted-foreground list-disc list-inside mt-2 space-y-1">
                <li><span className="text-green-500">OK:</span> Auth Service Healthy</li>
                <li><span className="text-green-500">OK:</span> Database Connection Stable</li>
                <li><span className="text-yellow-500">WARN:</span> AI Model API latency slightly elevated (150ms)</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

