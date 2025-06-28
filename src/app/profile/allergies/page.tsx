
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldAlert, PlusCircle } from "lucide-react";
import { getAllergies } from '@/lib/supabase/queries';
import { createClient } from '@/lib/supabase/client';
import type { Allergy } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function AllergiesPage() {
  const [allergies, setAllergies] = useState<Allergy[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchAllergies = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        try {
          const userAllergies = await getAllergies(user.id);
          setAllergies(userAllergies);
        } catch (error) {
          toast({
            variant: "destructive",
            title: "Error",
            description: "Could not fetch your allergy information.",
          });
        }
      }
      setIsLoading(false);
    };

    fetchAllergies();
  }, [toast]);
  
  const handleAddAllergy = () => {
    // Placeholder for add functionality, would typically open a dialog/form
    toast({
      title: "Add Allergy",
      description: "This feature is not yet implemented.",
    });
  }

  if (isLoading) {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-foreground">Loading Allergies...</h1>
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle>Your Known Allergies</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Fetching your data...</p>
                </CardContent>
            </Card>
        </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <ShieldAlert className="h-8 w-8 text-primary" />
          Allergies
        </h1>
        <Button onClick={handleAddAllergy}>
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
                      <p className="text-sm text-muted-foreground">Severity: {allergy.severity || 'N/A'}</p>
                      <p className="text-sm text-muted-foreground">Reaction: {allergy.reaction || 'N/A'}</p>
                    </div>
                    <div className="text-right">
                       <p className="text-xs text-muted-foreground">Recorded: {allergy.recorded_date || 'N/A'}</p>
                       <Button variant="outline" size="sm" className="mt-1">Edit</Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-center py-8">No allergies recorded. Click "Add Allergy" to add one.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
