
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Activity, PlusCircle } from "lucide-react";
import { getConditions } from '@/lib/supabase/queries';
import { createClient } from '@/lib/supabase/client';
import type { Condition } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function ConditionsPage() {
  const [conditions, setConditions] = useState<Condition[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchConditions = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        try {
          const userConditions = await getConditions(user.id);
          setConditions(userConditions);
        } catch (error) {
          toast({
            variant: "destructive",
            title: "Error",
            description: "Could not fetch your medical conditions.",
          });
        }
      }
      setIsLoading(false);
    };

    fetchConditions();
  }, [toast]);
  
  const handleAddCondition = () => {
    toast({
      title: "Add Condition",
      description: "This feature is not yet implemented.",
    });
  }

  if (isLoading) {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-foreground">Loading Medical Conditions...</h1>
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle>Your Medical Conditions</CardTitle>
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
          <Activity className="h-8 w-8 text-primary" />
          Medical Conditions
        </h1>
        <Button onClick={handleAddCondition}>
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
                      <p className="text-sm text-muted-foreground">Status: {condition.status || 'N/A'}</p>
                    </div>
                     <div className="text-right">
                       <p className="text-xs text-muted-foreground">Diagnosed: {condition.diagnosis_date || 'N/A'}</p>
                       <Button variant="outline" size="sm" className="mt-1">Edit</Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-center py-8">No medical conditions recorded. Click "Add Condition" to add one.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
