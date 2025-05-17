
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Thermometer, Send, ArrowLeft } from "lucide-react";
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function SymptomCheckPage() {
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
            <Thermometer className="h-8 w-8 text-primary" />
            AI Symptom Check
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
            <CardTitle>Describe Your Symptoms</CardTitle>
            <CardDescription>Our AI can help you understand potential conditions. This is not a diagnosis.</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea 
              placeholder="Describe your symptoms in detail (e.g., 'I have a persistent cough, mild fever, and headache for the past 3 days...')" 
              rows={6}
              className="mb-4"
            />
            <Button className="w-full md:w-auto bg-accent text-accent-foreground hover:bg-accent/80">
              <Send className="mr-2 h-4 w-4" /> Analyze Symptoms
            </Button>
            <p className="text-xs text-muted-foreground mt-4 text-center">
              AI analysis is for informational purposes only and not a substitute for professional medical advice.
            </p>
            {/* Placeholder for AI response */}
            <div className="mt-6 p-6 border-dashed border-2 border-muted-foreground/30 rounded-lg">
              <p className="text-muted-foreground text-center">Potential insights and next steps suggested by AI will appear here.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
