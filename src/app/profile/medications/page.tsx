import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pill, PlusCircle } from "lucide-react";

// Mock data
const medications = [
  { id: 1, name: "Lisinopril", dosage: "10mg", frequency: "Once daily", startDate: "2019-01-20" },
  { id: 2, name: "Metformin", dosage: "500mg", frequency: "Twice daily", startDate: "2021-06-25" },
];

export default function MedicationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Pill className="h-8 w-8 text-primary" />
          Medications
        </h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Medication
        </Button>
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Your Medications List</CardTitle>
          <CardDescription>Keep track of your current and past medications.</CardDescription>
        </CardHeader>
        <CardContent>
          {medications.length > 0 ? (
            <ul className="space-y-4">
              {medications.map((medication) => (
                <li key={medication.id} className="p-4 border rounded-md bg-card hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-primary">{medication.name}</h3>
                      <p className="text-sm text-muted-foreground">Dosage: {medication.dosage}</p>
                      <p className="text-sm text-muted-foreground">Frequency: {medication.frequency}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Start Date: {medication.startDate}</p>
                      <Button variant="outline" size="sm" className="mt-1">Edit</Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">No medications recorded. Click "Add Medication" to add one.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
