
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";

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
          <CardTitle>HealthWise AI Admin Panel</CardTitle>
          <CardDescription>Manage users, system settings, and platform analytics.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Platform administration tools and insights will be displayed here. Use the sidebar to navigate.
          </p>
          {/* Placeholder for admin-specific components and data */}
          <div className="mt-6 p-6 border-dashed border-2 border-muted-foreground/30 rounded-lg">
            <p className="text-muted-foreground text-center">Admin-specific modules and system overview will appear here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
