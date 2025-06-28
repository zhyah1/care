
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Syringe, PlusCircle } from "lucide-react";
import { getVaccinations } from '@/lib/supabase/queries';
import { createClient } from '@/lib/supabase/client';
import type { Vaccination } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function VaccinationsPage() {
  const [vaccinations, setVaccinations] = useState<Vaccination[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchVaccinations = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        try {
          const userVaccinations = await getVaccinations(user.id);
          setVaccinations(userVaccinations);
        } catch (error) {
          toast({
            variant: "destructive",
            title: "Error",
            description: "Could not fetch your vaccination records.",
          });
        }
      }
      setIsLoading(false);
    };

    fetchVaccinations();
  }, [toast]);
  
  const handleAddVaccination = () => {
    toast({
      title: "Add Vaccination",
      description: "This feature is not yet implemented.",
    });
  }

  if (isLoading) {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-foreground">Loading Vaccinations...</h1>
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle>Your Vaccination Records</CardTitle>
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
          <Syringe className="h-8 w-8 text-primary" />
          Vaccinations
        </h1>
        <Button onClick={handleAddVaccination}>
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
                      <p className="text-sm text-muted-foreground">Series: {vaccination.series || 'N/A'}</p>
                    </div>
                     <div className="text-right">
                       <p className="text-xs text-muted-foreground">Administered: {vaccination.date_administered || 'N/A'}</p>
                       <Button variant="outline" size="sm" className="mt-1">Edit</Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-center py-8">No vaccinations recorded. Click "Add Vaccination" to add one.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
