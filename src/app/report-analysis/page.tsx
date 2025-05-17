
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Upload, FileSearch, ArrowLeft } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { summarizeHealthRecord, type SummarizeHealthRecordInput } from '@/ai/flows/summarize-health-record'; // Assuming this flow can take generic report text
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from 'next/link';

export default function ReportAnalysisPage() {
  const [reportText, setReportText] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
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


  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const selectedFile = event.target.files[0];
      setFile(selectedFile);
      // Optionally, read file content into reportText if it's a text-based file
      if (selectedFile.type.startsWith('text/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setReportText(e.target?.result as string || '');
        };
        reader.readAsText(selectedFile);
      } else {
        // For non-text files like PDFs or images, we'd need more complex parsing
        // or instruct the user to paste text. For now, clear reportText.
        setReportText(''); 
        toast({
          title: "File Selected",
          description: `Selected: ${selectedFile.name}. For complex files (PDF, images), please paste the relevant text below for analysis.`,
        });
      }
    }
  };

  const handleAnalyze = async () => {
    if (!reportText.trim() && !file) {
      toast({
        variant: "destructive",
        title: "No Report Content",
        description: "Please paste report text or upload a file to analyze.",
      });
      return;
    }
    setIsLoading(true);
    setAnalysisResult(null);

    try {
      // For this prototype, we'll use the summarizeHealthRecord flow
      // as a generic text summarizer/analyzer.
      // A real app would have a dedicated flow for report analysis.
      // We are only passing the text content for now.
      // Image/PDF analysis requires more complex Genkit setups (e.g., multimodal models, OCR).
      
      let textToAnalyze = reportText;
      if (!textToAnalyze && file && file.type.startsWith('text/')) {
         textToAnalyze = await file.text();
      } else if (!textToAnalyze && file) {
         toast({ variant: 'default', title: 'File Type Note', description: 'Analysis will be based on pasted text. For full file analysis (e.g., images in PDF), advanced processing is needed.'});
         // If we wanted to be strict and only analyze pasted text when a non-text file is "uploaded"
         // without OCR capability:
         // setIsLoading(false);
         // toast({variant: "destructive", title: "Paste Text", description: "For non-text files, please paste the relevant text content for analysis."});
         // return;
      }
      
      if (!textToAnalyze.trim()) {
        toast({
          variant: "destructive",
          title: "No Text to Analyze",
          description: "Please paste the report text or ensure the uploaded file is a text file.",
        });
        setIsLoading(false);
        return;
      }

      // Using a simplified input for summarizeHealthRecord
      // In a real scenario, you'd map reportText to relevant fields or have a dedicated flow
      const input: SummarizeHealthRecordInput = {
        medicalHistory: textToAnalyze.substring(0, 1000), // Taking a portion as "medical history"
        allergies: "Not specified in this report text.",
        medications: "Not specified in this report text.",
        conditions: "Extracted from report text: " + textToAnalyze.substring(0, 500),
      };
      
      const result = await summarizeHealthRecord(input);
      setAnalysisResult(result.summary);
      toast({
        title: "Analysis Complete",
        description: "AI insights generated successfully.",
      });

    } catch (error) {
      console.error("Error analyzing report:", error);
      setAnalysisResult("Error: Could not analyze the report. Please try again.");
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Brain className="h-8 w-8 text-primary" />
          AI Report Analysis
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
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Get AI-Powered Insights on Your Medical Reports</CardTitle>
          <CardDescription>
            Upload a report file or paste its text content below. You can analyze reports from your 'Check a Report' list or new ones.
            For complex files like PDFs with images, please paste the relevant text for accurate AI analysis.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="reportFile" className="mb-2 block text-sm font-medium text-foreground">Upload Report File (e.g., TXT, simple PDF)</Label>
            <Input id="reportFile" type="file" onChange={handleFileChange} className="mb-2" accept=".txt,.pdf,.doc,.docx,text/plain" />
            <p className="text-xs text-muted-foreground">Or paste report text below (recommended for complex PDFs/images):</p>
          </div>
          
          <div>
            <Label htmlFor="reportText" className="mb-2 block text-sm font-medium text-foreground">Paste Report Text</Label>
            <Textarea 
              id="reportText"
              placeholder="Paste the content of your medical report here for AI analysis..." 
              rows={10}
              className="mb-4"
              value={reportText}
              onChange={(e) => setReportText(e.target.value)}
            />
          </div>
          
          <Button 
            onClick={handleAnalyze} 
            disabled={isLoading}
            className="w-full md:w-auto bg-accent text-accent-foreground hover:bg-accent/80"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : (
              <>
                <FileSearch className="mr-2 h-4 w-4" /> Analyze Report with AI
              </>
            )}
          </Button>
           <p className="text-xs text-muted-foreground mt-4 text-center">
            AI analysis provides informational insights and should not replace professional medical advice. Results are based on the text provided.
          </p>
          
          {analysisResult && (
            <div className="mt-6 p-6 border-dashed border-2 border-muted-foreground/30 rounded-lg bg-card">
              <h3 className="text-lg font-semibold text-foreground mb-2">AI Analysis Results:</h3>
              <ScrollArea className="h-60">
                <p className="text-sm text-foreground whitespace-pre-wrap">{analysisResult}</p>
              </ScrollArea>
            </div>
          )}
          {!analysisResult && !isLoading && (
             <div className="mt-6 p-6 border-dashed border-2 border-muted-foreground/30 rounded-lg">
                <p className="text-muted-foreground text-center">AI-generated summary, key findings, and potential questions for your doctor will appear here after analysis.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
