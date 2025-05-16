
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building } from "lucide-react";

export default function HospitalDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Building className="h-8 w-8 text-primary" />
          Hospital Dashboard
        </h1>
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Hospital Management Portal</CardTitle>
          <CardDescription>Overview of hospital operations, doctor management, and resources.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Hospital-specific content and administrative features will be displayed here. Use the sidebar to navigate.
          </p>
          {/* Placeholder for hospital-specific components and data */}
          <div className="mt-6 p-6 border-dashed border-2 border-muted-foreground/30 rounded-lg">
            <p className="text-muted-foreground text-center">Hospital-specific statistics and management tools will appear here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
