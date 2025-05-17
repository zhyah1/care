
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Users, BarChart3, Settings, FileEdit, Server } from "lucide-react";
import Link from "next/link";

// Mock data for Admin Dashboard
const adminStats = [
  { title: "Total Users", value: "1,250", icon: Users, color: "text-blue-500" },
  { title: "Active Doctors", value: "150", icon: Users, color: "text-green-500" }, // Using Users icon for doctors as well
  { title: "Hospitals Registered", value: "25", icon: Server, color: "text-purple-500" }, // Using Server icon as placeholder
  { title: "Platform Health", value: "99.9% Uptime", icon: ShieldCheck, color: "text-teal-500" },
];

const adminQuickLinks = [
  { href: "/admin-dashboard/user-management", label: "User Management", icon: Users },
  { href: "/admin-dashboard/system-analytics", label: "System Analytics", icon: BarChart3 },
  { href: "/admin-dashboard/content-management", label: "Content Management", icon: FileEdit },
  { href: "/admin-dashboard/platform-settings", label: "Platform Settings", icon: Settings },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <ShieldCheck className="h-8 w-8 text-primary" />
          Admin Dashboard
        </h1>
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Welcome, Administrator!</CardTitle>
          <CardDescription>Oversee platform operations, manage users, and view system analytics.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Use the navigation sidebar to access specific administrative sections.
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {adminStats.map((stat) => (
          <Card key={stat.title} className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-primary">{stat.title}</CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Navigate to key administrative areas.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {adminQuickLinks.map((link) => (
            <Button key={link.href} variant="outline" asChild className="h-auto py-3 justify-start text-left">
              <Link href={link.href} className="flex items-center gap-3">
                <link.icon className="h-5 w-5 text-primary" />
                <div>
                  <span className="font-medium">{link.label}</span>
                </div>
              </Link>
            </Button>
          ))}
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>System Overview</CardTitle>
          <CardDescription>More detailed system status and recent activity logs would appear here.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mt-4 p-6 border-dashed border-2 border-muted-foreground/30 rounded-lg">
            <p className="text-muted-foreground text-center">
              Real-time system monitoring, audit logs, and critical alerts would be displayed in this section.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
