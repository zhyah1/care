import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Syringe, PlusCircle } from "lucide-react";

// Mock data
const vaccinations = [
  { id: 1, name: "Influenza Vaccine", dateAdministered: "2023-10-15", series: "1 of 1" },
  { id: 2, name: "COVID-19 Vaccine (Pfizer)", dateAdministered: "2023-05-01", series: "Booster" },
];

export default function VaccinationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Syringe className="h-8 w-8 text-primary" />
          Vaccinations
        </h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Vaccination
        </Button>
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Your Vaccination Records</CardTitle>
          <CardDescription>A history of your immunizations.</CardDescription>
        </CardHeader>
        <CardContent>
          {vaccinations.length > 0 ? (
            <ul className="space-y-4">
              {vaccinations.map((vaccination) => (
                <li key={vaccination.id} className="p-4 border rounded-md bg-card hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-primary">{vaccination.name}</h3>
                      <p className="text-sm text-muted-foreground">Series: {vaccination.series}</p>
                    </div>
                     <div className="text-right">
                       <p className="text-xs text-muted-foreground">Administered: {vaccination.dateAdministered}</p>
                       <Button variant="outline" size="sm" className="mt-1">Edit</Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">No vaccinations recorded. Click "Add Vaccination" to add one.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
