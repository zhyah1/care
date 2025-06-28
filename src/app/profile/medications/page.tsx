
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pill, PlusCircle } from "lucide-react";
import { getMedications } from '@/lib/supabase/queries';
import { createClient } from '@/lib/supabase/client';
import type { Medication } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function MedicationsPage() {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchMedications = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        try {
          const userMedications = await getMedications(user.id);
          setMedications(userMedications);
        } catch (error) {
          toast({
            variant: "destructive",
            title: "Error",
            description: "Could not fetch your medication list.",
          });
        }
      }
      setIsLoading(false);
    };

    fetchMedications();
  }, [toast]);
  
  const handleAddMedication = () => {
    toast({
      title: "Add Medication",
      description: "This feature is not yet implemented.",
    });
  }

  if (isLoading) {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-foreground">Loading Medications...</h1>
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle>Your Medications List</CardTitle>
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
          <Pill className="h-8 w-8 text-primary" />
          Medications
        </h1>
        <Button onClick={handleAddMedication}>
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
                      <p className="text-sm text-muted-foreground">Dosage: {medication.dosage || 'N/A'}</p>
                      <p className="text-sm text-muted-foreground">Frequency: {medication.frequency || 'N/A'}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Start Date: {medication.start_date || 'N/A'}</p>
                      <Button variant="outline" size="sm" className="mt-1">Edit</Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-center py-8">No medications recorded. Click "Add Medication" to add one.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
