import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Activity, PlusCircle } from "lucide-react";

// Mock data
const conditions = [
  { id: 1, name: "Hypertension", diagnosisDate: "2019-01-15", status: "Ongoing" },
  { id: 2, name: "Type 2 Diabetes", diagnosisDate: "2021-06-20", status: "Managed" },
];

export default function ConditionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Activity className="h-8 w-8 text-primary" />
          Medical Conditions
        </h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Condition
        </Button>
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Your Medical Conditions</CardTitle>
          <CardDescription>A record of your diagnosed medical conditions.</CardDescription>
        </CardHeader>
        <CardContent>
          {conditions.length > 0 ? (
            <ul className="space-y-4">
              {conditions.map((condition) => (
                <li key={condition.id} className="p-4 border rounded-md bg-card hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-primary">{condition.name}</h3>
                      <p className="text-sm text-muted-foreground">Status: {condition.status}</p>
                    </div>
                     <div className="text-right">
                       <p className="text-xs text-muted-foreground">Diagnosed: {condition.diagnosisDate}</p>
                       <Button variant="outline" size="sm" className="mt-1">Edit</Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">No medical conditions recorded. Click "Add Condition" to add one.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
