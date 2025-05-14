
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, UploadCloud, FileText } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function CheckAReportPage() {
  const reports = [
    { id: 1, name: "Blood Test Results - CBC", date: "2024-07-15", type: "Lab Report" },
    { id: 2, name: "Chest X-Ray Findings", date: "2024-07-10", type: "Imaging Report" },
    { id: 3, name: "Annual Physical Summary", date: "2024-06-20", type: "Consultation Notes" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <ClipboardCheck className="h-8 w-8 text-primary" />
          Check a Report
        </h1>
        <Button>
          <UploadCloud className="mr-2 h-4 w-4" /> Upload New Report
        </Button>
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Your Medical Reports</CardTitle>
          <CardDescription>Access and manage your uploaded medical reports and documents.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="mb-6">
            <Input type="search" placeholder="Search reports by name or date..." />
          </div>
          {reports.length > 0 ? (
            <ul className="space-y-4">
              {reports.map((report) => (
                <li key={report.id} className="p-4 border rounded-md bg-card hover:shadow-md transition-shadow flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-primary" />
                    <div>
                      <h3 className="text-md font-semibold text-foreground">{report.name}</h3>
                      <p className="text-xs text-muted-foreground">{report.type} - {report.date}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">View</Button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-center py-4">No reports uploaded yet. Click "Upload New Report" to add one.</p>
          )}
          <p className="text-muted-foreground mt-6">
            This section allows you to view and manage your medical reports.
            Secure report storage and viewing functionalities will be implemented here.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
