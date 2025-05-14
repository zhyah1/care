
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Network, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function FamilyHistoryPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Network className="h-8 w-8 text-primary" />
          Family History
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
          <CardTitle>Record Your Family Medical History</CardTitle>
          <CardDescription>
            Family History is the most effective way to understand your health potential starting point. 
            No pressure. Answer what you can - or what you want to.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div>
            <p className="font-medium text-foreground mb-2">Is your father living?</p>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">Yes</Button>
              <Button variant="outline" size="sm">No</Button>
              <Button variant="outline" size="sm">Unsure</Button>
            </div>
          </div>

          <div>
            <p className="font-medium text-foreground mb-2">Is your mother living?</p>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">Yes</Button>
              <Button variant="outline" size="sm">No</Button>
              <Button variant="outline" size="sm">Unsure</Button>
            </div>
          </div>

          <div>
            <p className="font-medium text-foreground mb-2 leading-relaxed">
              Has anyone in your immediate or extended family (parents, grandparents, siblings, aunts, or uncles) 
              been diagnosed with a neurodegenerative disorder such as Alzheimer’s, Lewy Body Dementia, 
              Parkinson's Disease, Frontotemporal Dementia, or ALS?
            </p>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">Yes</Button>
              <Button variant="outline" size="sm">No</Button>
              <Button variant="outline" size="sm">Unsure</Button>
            </div>
          </div>

          {/* Placeholder for other hereditary illness questions */}
          <div className="p-4 border border-dashed rounded-md">
            <p className="text-muted-foreground text-sm italic">
              Additional questions about genetic diseases, cancer, obesity, diabetes, and other hereditary illnesses will be displayed here.
            </p>
          </div>

          <Button variant="default" className="mt-4 bg-accent text-accent-foreground hover:bg-accent/90">
            Save Family History
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
