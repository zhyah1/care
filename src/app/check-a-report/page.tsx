
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, Upload, FileSearch } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function CheckAReportPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <ClipboardCheck className="h-8 w-8 text-primary" />
          AI Report Check & Analysis
        </h1>
        {/* Removed Upload New Report button from header as functionality is now in the card */}
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Get AI-Powered Insights on Your Medical Reports</CardTitle>
          <CardDescription>
            Upload a report (e.g., X-ray, Ultrasound, Lab Results) or paste its text to get an AI-generated summary and analysis. This is not a diagnosis.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="reportFile" className="mb-2 block text-sm font-medium text-foreground">
              Upload Report File (e.g., PDF, TXT, DOCX, image of report)
            </Label>
            <Input id="reportFile" type="file" className="mb-2" />
            <p className="text-xs text-muted-foreground">Or paste report text below:</p>
          </div>
          
          <div>
            <Label htmlFor="reportText" className="mb-2 block text-sm font-medium text-foreground">
              Paste Report Text
            </Label>
            <Textarea 
              id="reportText"
              placeholder="Paste the content of your medical report here..." 
              rows={10}
              className="mb-4"
            />
          </div>
          
          <Button className="w-full md:w-auto bg-accent text-accent-foreground hover:bg-accent/80">
            <FileSearch className="mr-2 h-4 w-4" /> Analyze Report with AI
          </Button>
           <p className="text-xs text-muted-foreground mt-4 text-center">
            AI analysis provides informational insights and should not replace professional medical advice.
          </p>
          {/* Placeholder for AI analysis output */}
          <div className="mt-6 p-6 border-dashed border-2 border-muted-foreground/30 rounded-lg">
            <h3 className="text-lg font-semibold text-foreground mb-2">AI Analysis Results:</h3>
            <p className="text-muted-foreground text-center">AI-generated summary, key findings, and potential questions for your doctor will appear here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
