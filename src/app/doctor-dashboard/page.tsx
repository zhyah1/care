
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UserCircle } from "lucide-react";

export default function DoctorDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <UserCircle className="h-8 w-8 text-primary" />
          Doctor Dashboard
        </h1>
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Welcome, Doctor!</CardTitle>
          <CardDescription>This is your main dashboard to manage patients, appointments, and more.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Doctor-specific content and features will be displayed here. Use the sidebar to navigate.
          </p>
          {/* Placeholder for doctor-specific components and data */}
          <div className="mt-6 p-6 border-dashed border-2 border-muted-foreground/30 rounded-lg">
            <p className="text-muted-foreground text-center">Doctor-specific widgets and summaries will appear here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
