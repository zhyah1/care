
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, PlusCircle, FileText, FileSearch, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { getMedicalReports } from '@/lib/supabase/queries';
import { createClient } from '@/lib/supabase/client';
import type { MedicalReport } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function CheckAReportPage() {
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchReports = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        try {
          const userReports = await getMedicalReports(user.id);
          setReports(userReports);
        } catch (error) {
          toast({
            variant: "destructive",
            title: "Error",
            description: "Could not fetch your medical reports.",
          });
        }
      }
      setIsLoading(false);
    };

    fetchReports();
  }, [toast]);
  
  if (isLoading) {
     return <p>Loading reports...</p>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <ClipboardCheck className="h-8 w-8 text-primary" />
          Medical Reports
        </h1>
        <div className="flex items-center gap-2">
            <Button variant="outline" asChild>
                <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                </Link>
            </Button>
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
          {reports.length > 0 ? (
            <ul className="space-y-3">
              {reports.map((report) => (
                <li key={report.id} className="p-4 border rounded-md bg-card hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-primary">{report.name}</h3>
                      <p className="text-sm text-muted-foreground">Date: {report.date || 'N/A'} | Type: {report.type || 'N/A'}</p>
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
