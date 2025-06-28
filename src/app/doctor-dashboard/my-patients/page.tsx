
'use client';

import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Users, User, FileText, MessageSquare, Stethoscope, CalendarDays, Phone, Mail, MapPin, BadgeAlert, Activity, Pill, Lightbulb } from "lucide-react";
import Image from 'next/image';
import { getPatientsForDoctor, getAllergies, getConditions, getMedications } from '@/lib/supabase/queries';
import { createClient } from '@/lib/supabase/client';
import type { PatientProfile, Allergy, Condition, Medication } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface FullPatientDetails extends PatientProfile {
  allergies?: Allergy[];
  conditions?: Condition[];
  medications?: Medication[];
}

export default function MyPatientsPage() {
  const [patients, setPatients] = useState<PatientProfile[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<FullPatientDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const fetchPatients = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        try {
          const doctorPatients = await getPatientsForDoctor(user.id);
          setPatients(doctorPatients);
          if (doctorPatients.length > 0) {
            handlePatientSelect(doctorPatients[0]);
          }
        } catch (error) {
           toast({ variant: 'destructive', title: 'Error', description: 'Could not fetch your patient list.' });
        }
      }
      setIsLoading(false);
    }
    fetchPatients();
  }, [toast]);

  const handlePatientSelect = async (patient: PatientProfile) => {
    setIsDetailsLoading(true);
    setSelectedPatient(patient); // Select immediately for responsiveness

    try {
      // Fetch detailed information for the selected patient
      const [allergies, conditions, medications] = await Promise.all([
        getAllergies(patient.id),
        getConditions(patient.id),
        getMedications(patient.id),
      ]);
      
      setSelectedPatient({
        ...patient,
        allergies,
        conditions,
        medications,
      });

    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: `Could not fetch details for ${patient.full_name}.` });
      setSelectedPatient(patient); // Revert to basic profile on error
    } finally {
      setIsDetailsLoading(false);
    }
  };
  
  if (isLoading) {
    return <div>Loading patient roster...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Users className="h-8 w-8 text-primary" />
          My Patients
        </h1>
        <Button variant="outline">
           Filter / Search Patients
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <Card className="shadow-lg h-full">
            <CardHeader>
              <CardTitle>Patient Roster</CardTitle>
              <CardDescription>{patients.length} patient(s) found.</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[calc(100vh-18rem)] pr-3">
                <div className="space-y-3">
                  {patients.map((patient) => (
                    <Card 
                      key={patient.id} 
                      className={`p-3 hover:shadow-md transition-shadow cursor-pointer ${selectedPatient?.id === patient.id ? 'ring-2 ring-primary shadow-lg' : 'bg-card'}`}
                      onClick={() => handlePatientSelect(patient)}
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={`https://placehold.co/100x100.png`} alt={patient.full_name} data-ai-hint="person portrait" />
                          <AvatarFallback>{patient.full_name?.substring(0,1) || 'P'}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-primary">{patient.full_name}</p>
                           {/* Add more info later if needed */}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Card className="shadow-lg min-h-[calc(100vh-10rem)]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {selectedPatient ? (
                  <>
                    <User className="h-6 w-6 text-primary" /> {selectedPatient.full_name} - Details
                  </>
                ) : (
                  <>
                    <FileText className="h-6 w-6 text-muted-foreground" /> Patient Information
                  </>
                )}
              </CardTitle>
              <CardDescription>
                {selectedPatient ? "Profile, key health info, and interaction history." : "Select a patient from the list."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isDetailsLoading ? (
                 <div className="text-center p-10"><p>Loading patient details...</p></div>
              ) : selectedPatient ? (
                <ScrollArea className="h-[calc(100vh-18rem)] pr-3">
                  <div className="space-y-6">
                    <section>
                      <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2"><User className="text-primary h-5 w-5" />Patient Summary</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm pl-2">
                         <div className="col-span-1 sm:col-span-2 mt-2">
                            <h4 className="font-medium text-foreground mb-1 flex items-center gap-1"><BadgeAlert className="h-4 w-4 text-destructive"/>Allergies:</h4>
                            {selectedPatient.allergies && selectedPatient.allergies.length > 0 ? (
                                <ul className="list-disc list-inside pl-4 text-destructive/80">
                                    {selectedPatient.allergies.map(allergy => <li key={allergy.id}>{allergy.name}</li>)}
                                </ul>
                            ) : <p className="pl-4 text-muted-foreground italic">None reported</p>}
                        </div>
                        <div className="col-span-1 sm:col-span-2 mt-2">
                            <h4 className="font-medium text-foreground mb-1 flex items-center gap-1"><Activity className="h-4 w-4 text-primary"/>Active Conditions:</h4>
                             {selectedPatient.conditions && selectedPatient.conditions.length > 0 ? (
                                <ul className="list-disc list-inside pl-4">
                                    {selectedPatient.conditions.map(condition => <li key={condition.id}>{condition.name}</li>)}
                                </ul>
                            ) : <p className="pl-4 text-muted-foreground italic">None reported</p>}
                        </div>
                         <div className="col-span-1 sm:col-span-2 mt-2">
                            <h4 className="font-medium text-foreground mb-1 flex items-center gap-1"><Pill className="h-4 w-4 text-green-600"/>Current Medications:</h4>
                             {selectedPatient.medications && selectedPatient.medications.length > 0 ? (
                                <ul className="list-disc list-inside pl-4">
                                    {selectedPatient.medications.map(med => <li key={med.id}>{med.name} ({med.dosage})</li>)}
                                </ul>
                            ) : <p className="pl-4 text-muted-foreground italic">None reported</p>}
                        </div>
                      </div>
                    </section>
                     <Separator />
                      <section>
                        <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2"><Lightbulb className="text-primary h-5 w-5" />AI Pre-consultation Summary</h3>
                        <p className="text-sm text-muted-foreground italic p-4 bg-muted/50 rounded-md text-center">AI summary would be generated here based on patient data.</p>
                      </section>
                     <Separator />
                      <section>
                      <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2"><MessageSquare className="text-primary h-5 w-5" />Previous Interactions</h3>
                      <p className="text-sm text-muted-foreground italic p-4 bg-muted/50 rounded-md text-center">A log of previous appointments and messages would be displayed here.</p>
                    </section>
                  </div>
                </ScrollArea>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-10">
                  <Users className="h-16 w-16 mb-4 opacity-50" />
                  <p className="text-lg">Select a patient from the list on the left to view their details.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
