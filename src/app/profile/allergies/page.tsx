import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldAlert, PlusCircle } from "lucide-react";

// Mock data
const allergies = [
  { id: 1, name: "Peanuts", severity: "Severe", reaction: "Anaphylaxis", recordedDate: "2020-05-10" },
  { id: 2, name: "Pollen", severity: "Moderate", reaction: "Sneezing, Itchy Eyes", recordedDate: "2018-03-01" },
];

export default function AllergiesPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <ShieldAlert className="h-8 w-8 text-primary" />
          Allergies
        </h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Allergy
        </Button>
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Your Known Allergies</CardTitle>
          <CardDescription>Keep this list updated to ensure your safety.</CardDescription>
        </CardHeader>
        <CardContent>
          {allergies.length > 0 ? (
            <ul className="space-y-4">
              {allergies.map((allergy) => (
                <li key={allergy.id} className="p-4 border rounded-md bg-card hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-primary">{allergy.name}</h3>
                      <p className="text-sm text-muted-foreground">Severity: {allergy.severity}</p>
                      <p className="text-sm text-muted-foreground">Reaction: {allergy.reaction}</p>
                    </div>
                    <div className="text-right">
                       <p className="text-xs text-muted-foreground">Recorded: {allergy.recordedDate}</p>
                       <Button variant="outline" size="sm" className="mt-1">Edit</Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">No allergies recorded. Click "Add Allergy" to add one.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
