
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ClipboardList, Cigarette, Wine, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function LifestyleHabitsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <ClipboardList className="h-8 w-8 text-primary" />
          Lifestyle Habits
        </h1>
        <Button variant="outline" asChild>
          <Link href="/profile">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Profile
          </Link>
        </Button>
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Manage Your Lifestyle Information</CardTitle>
          <CardDescription>Provide details about your lifestyle habits for a more comprehensive health profile.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Tobacco Section */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
              <Cigarette className="h-6 w-6 text-primary" />
              Tobacco
            </h3>
            <div className="space-y-4 pl-2">
              <p className="text-sm text-muted-foreground">
                Includes cigarettes, vaping, and chewing tobacco.
              </p>
              {/* Placeholder for tobacco form/questions */}
              <div className="p-4 border border-dashed rounded-md">
                <p className="text-muted-foreground text-sm italic">
                  Tobacco usage form/questions will be displayed here. (e.g., Do you smoke? How often? etc.)
                </p>
              </div>
              <Button variant="outline" size="sm">
                Update Tobacco Information
              </Button>
            </div>
          </div>

          <Separator />

          {/* Alcohol/Drug Usage Section */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
              <Wine className="h-6 w-6 text-primary" />
              Alcohol & Drug Usage
            </h3>
            <div className="space-y-4 pl-2">
              <p className="text-sm text-muted-foreground">
                Information about alcohol consumption and recreational drug use.
              </p>
              {/* Placeholder for alcohol/drug form/questions */}
              <div className="p-4 border border-dashed rounded-md">
                <p className="text-muted-foreground text-sm italic">
                  Alcohol and drug usage form/questions will be displayed here.
                </p>
              </div>
              <Button variant="outline" size="sm">
                Update Alcohol/Drug Usage
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
