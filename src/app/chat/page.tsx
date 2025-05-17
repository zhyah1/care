
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ChatMovedPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-theme(spacing.24))] p-4 md:p-6"> {/* Adjusted for centering */}
      <div className="w-full max-w-lg">
        <div className="flex justify-center items-center mb-6 text-center w-full">
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <MessageSquare className="h-8 w-8 text-primary" />
            AI Doctor Chat
          </h1>
        </div>
        <Card className="shadow-lg w-full">
          <CardHeader className="text-center"> {/* Center header text */}
            <CardTitle>Functionality Moved</CardTitle>
            <CardDescription>
              The AI Doctor Chat functionality, including vital signs collection, has been integrated into the Preconsultation section.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-muted-foreground">
              Please use the Preconsultation page to access the AI chat features to help you prepare for your doctor's visit.
            </p>
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/preconsultation">Go to Preconsultation</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
