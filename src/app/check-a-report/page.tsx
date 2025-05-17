
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, PlusCircle, FileText, FileSearch, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from 'react';

// Mock data for existing reports
const mockReports = [
  { id: "1", name: "X-Ray - Chest", date: "2024-07-15", type: "Imaging" },
  { id: "2", name: "Blood Test Panel - CBC", date: "2024-07-01", type: "Lab Results" },
  { id: "3", name: "Ultrasound - Abdomen", date: "2024-06-20", type: "Imaging" },
  { id: "4", name: "MRI - Brain", date: "2024-05-10", type: "Imaging" },
];

export default function CheckAReportPage() {
  const [dashboardUrl, setDashboardUrl] = useState<string>('/dashboard');

  useEffect(() => {
    const sessionString = localStorage.getItem('currentUserSession');
    if (sessionString) {
      try {
        const session = JSON.parse(sessionString);
        let url = '/dashboard'; // Default for patient
        if (session.role === 'doctor') {
          url = '/doctor-dashboard';
        } else if (session.role === 'hospital') {
          url = '/hospital-dashboard';
        } else if (session.role === 'admin') {
          url = '/admin-dashboard';
        }
        setDashboardUrl(url);
      } catch (e) {
        console.error("Error parsing session for dashboard URL", e);
        setDashboardUrl('/dashboard');
      }
    } else {
      setDashboardUrl('/dashboard');
    }
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <ClipboardCheck className="h-8 w-8 text-primary" />
          Medical Reports
        </h1>
        <div className="flex items-center gap-2">
            {dashboardUrl && (
                <Button variant="outline" asChild>
                    <Link href={dashboardUrl}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to My Dashboard
                    </Link>
                </Button>
            )}
            <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> Upload New Report
            </Button>
        </div>
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Your Medical Report Log</CardTitle>
          <CardDescription>
            Access your uploaded medical reports. Select a report to view or analyze it with AI.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockReports.length > 0 ? (
            <ul className="space-y-3">
              {mockReports.map((report) => (
                <li key={report.id} className="p-4 border rounded-md bg-card hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-primary">{report.name}</h3>
                      <p className="text-sm text-muted-foreground">Date: {report.date} | Type: {report.type}</p>
                    </div>
                    <div className="flex gap-2 mt-2 sm:mt-0">
                      <Button variant="outline" size="sm">
                        <FileText className="mr-2 h-4 w-4" /> View Report
                      </Button>
                      <Button asChild variant="default" size="sm" className="bg-accent text-accent-foreground hover:bg-accent/80">
                        <Link href="/report-analysis">
                          <FileSearch className="mr-2 h-4 w-4" /> Analyze Report
                        </Link>
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-center py-10">
              <p className="text-xl text-muted-foreground">No reports uploaded yet.</p>
              <p className="text-sm text-muted-foreground mt-2">Click "Upload New Report" to add one.</p>
            </div>
          )}
        </CardContent>
      </Card>

       <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Understanding Your Reports</CardTitle>
          <CardDescription>
            Use the "Analyze Report" feature on any listed report (or go to the dedicated Report Analysis page) to get AI-powered insights.
            This can help you understand complex medical terms and formulate questions for your doctor.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <p className="text-xs text-muted-foreground mt-4 text-center">
            AI analysis provides informational insights and should not replace professional medical advice.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
