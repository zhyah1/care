
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, Heart, Brain, ShieldCheck, HelpCircle, ArrowLeft } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AiCheckPage() {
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
    <div className="flex flex-col items-center p-4 md:p-6 space-y-6">
      <div className="w-full max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Bot className="h-8 w-8 text-primary" />
            AI Health Check
          </h1>
          {dashboardUrl && (
            <Button variant="outline" asChild>
              <Link href={dashboardUrl}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to My Dashboard
              </Link>
            </Button>
          )}
        </div>
        
        <Card className="shadow-lg w-full">
          <CardHeader>
            <CardTitle>Quick AI Health Assessments</CardTitle>
            <CardDescription>Use our AI tools for various quick health checks. These are not diagnostic tools.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2 text-left">
                <Heart className="h-8 w-8 text-destructive" />
                <span className="font-semibold">Heart Rate Variability (HRV) Check</span>
                <span className="text-xs text-muted-foreground">Upload data for a quick HRV assessment (simulated).</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2 text-left">
                <Brain className="h-8 w-8 text-blue-500" />
                <span className="font-semibold">Cognitive Function Check</span>
                <span className="text-xs text-muted-foreground">Take a short AI-guided cognitive test (simulated).</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2 text-left">
                <ShieldCheck className="h-8 w-8 text-green-500" />
                <span className="font-semibold">Risk Factor Assessment</span>
                <span className="text-xs text-muted-foreground">Answer questions for a basic health risk profile (simulated).</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2 text-left">
                <HelpCircle className="h-8 w-8 text-yellow-500" />
                <span className="font-semibold">General Health Q&A</span>
                <span className="text-xs text-muted-foreground">Ask general health questions to our AI.</span>
              </Button>
            </div>

            <Textarea 
              placeholder="Or, ask a specific health question here for a quick AI response..." 
              rows={4}
              className="mb-4"
            />
            <Button className="w-full md:w-auto bg-accent text-accent-foreground hover:bg-accent/80">
              Submit to AI Check
            </Button>
            <p className="text-xs text-muted-foreground mt-4 text-center">
              AI checks are for informational purposes only and do not substitute professional medical advice.
            </p>
            {/* Placeholder for AI response */}
            <div className="mt-6 p-6 border-dashed border-2 border-muted-foreground/30 rounded-lg">
              <p className="text-muted-foreground text-center">AI response or results from the selected check will appear here.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
