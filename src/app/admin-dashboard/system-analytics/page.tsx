
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Users, UserPlus, AlertTriangle, Server, Clock, Activity, PieChart as PieChartIcon, CheckCircle, XCircle, Info } from "lucide-react";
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

interface SystemLogEntry {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'OK';
  message: string;
  service: string;
}

const mockSystemLogs: SystemLogEntry[] = [
    { id: "log1", timestamp: "10:35:12 AM", level: "OK", service: "AuthService", message: "User 'dr_smith' login successful." },
    { id: "log2", timestamp: "10:32:50 AM", level: "WARN", service: "GenkitAI", message: "Gemini API latency slightly elevated: 210ms for 'aiDoctorChat'." },
    { id: "log3", timestamp: "10:30:05 AM", level: "INFO", service: "Database", message: "Scheduled backup process completed successfully." },
    { id: "log4", timestamp: "10:28:15 AM", level: "OK", service: "PaymentGateway", message: "Subscription renewal processed for hospital 'CityGeneral'." },
    { id: "log5", timestamp: "10:15:00 AM", level: "ERROR", service: "NotificationService", message: "Failed to send email to 'user@example.com': SMTP connection timeout." },
    { id: "log6", timestamp: "09:55:23 AM", level: "OK", service: "Frontend", message: "New user registration: 'patient_jane'." },
];

const getLogLevelIcon = (level: SystemLogEntry['level']) => {
    switch (level) {
      case 'OK': return <CheckCircle className="h-4 w-4 text-green-500 mr-2 shrink-0" />;
      case 'INFO': return <Info className="h-4 w-4 text-blue-500 mr-2 shrink-0" />;
      case 'WARN': return <AlertTriangle className="h-4 w-4 text-yellow-500 mr-2 shrink-0" />;
      case 'ERROR': return <XCircle className="h-4 w-4 text-red-500 mr-2 shrink-0" />;
      default: return <Info className="h-4 w-4 text-muted-foreground mr-2 shrink-0" />;
    }
};

const getLogLevelColor = (level: SystemLogEntry['level']): string => {
    switch(level) {
        case 'OK': return 'text-green-600 dark:text-green-400';
        case 'INFO': return 'text-blue-600 dark:text-blue-400';
        case 'WARN': return 'text-yellow-600 dark:text-yellow-400';
        case 'ERROR': return 'text-red-600 dark:text-red-400';
        default: return 'text-muted-foreground';
    }
}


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
            <CardTitle className="flex items-center gap-2"><Server className="h-5 w-5 text-primary" /> System Health &amp; Logs</CardTitle>
            <CardDescription>Recent critical system events and overall health status.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border rounded-md bg-background">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  <span className="font-medium">API Services:</span>
                </div>
                <span className="text-green-500 font-semibold">Operational</span>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-md bg-background">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  <span className="font-medium">Database Connectivity:</span>
                </div>
                <span className="text-green-500 font-semibold">Healthy</span>
              </div>
               <div className="flex items-center justify-between p-3 border rounded-md bg-background">
                <div className="flex items-center">
                  <AlertTriangle className="h-5 w-5 text-yellow-500 mr-2" />
                  <span className="font-medium">AI Model Latency:</span>
                </div>
                <span className="text-yellow-500 font-semibold">Slightly Degraded</span>
              </div>
            </div>

            <div className="mt-4 p-3 border rounded-md bg-muted/30 max-h-[200px] overflow-y-auto">
              <h4 className="text-sm font-semibold text-foreground mb-2">Recent Activity Logs:</h4>
              <ul className="space-y-2 text-xs">
                {mockSystemLogs.map((log) => (
                  <li key={log.id} className="flex items-start">
                    {getLogLevelIcon(log.level)}
                    <div>
                        <span className="font-mono text-muted-foreground mr-2">{log.timestamp}</span>
                        <span className={`font-semibold ${getLogLevelColor(log.level)} mr-1`}>[{log.level}]</span>
                        <span className="font-medium text-foreground/80 mr-1">[{log.service}]</span>
                        <span className="text-muted-foreground">{log.message}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

