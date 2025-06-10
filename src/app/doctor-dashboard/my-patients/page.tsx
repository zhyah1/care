
'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Users, User, FileText, MessageSquare, Stethoscope, CalendarDays, Phone, Mail, MapPin, BadgeAlert, Activity, Pill, Lightbulb } from "lucide-react";
import Image from 'next/image';

interface PatientInteraction {
  id: string;
  date: string;
  interactionType: 'Consultation' | 'Follow-up' | 'Lab Review' | 'Message';
  summary: string; 
  doctorNotes?: string; 
}

interface PossibleCondition {
  condition: string;
  probabilityText: string;
}

interface AiPreconsultationOutput {
  diagnosticSummary: string;
  possibleConditions: PossibleCondition[];
  recommendedSpecialist?: string;
}

interface PatientCaseFile {
  aiPreconsultationOutput: AiPreconsultationOutput | null;
  previousInteractions: PatientInteraction[];
}

interface DoctorPatientListItem {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  lastVisit: string;
  profileImage: string;
  contact: string;
  email: string;
  fullProfile: {
    dob: string;
    address: string;
    allergies: string[];
    activeConditions: string[];
    currentMedications: { name: string; dosage: string; }[];
  };
  caseFile: PatientCaseFile;
}

const mockPatients: DoctorPatientListItem[] = [
  {
    id: "patient-001",
    name: "Alice Wonderland",
    age: 34,
    gender: "Female",
    lastVisit: "2024-07-15",
    profileImage: "https://placehold.co/100x100.png",
    contact: "(555) 123-4567",
    email: "alice.w@example.com",
    fullProfile: {
      dob: "1990-03-10",
      address: "123 Rabbit Hole Lane, Fantasyland",
      allergies: ["Penicillin", "Dust Mites"],
      activeConditions: ["Migraine", "Seasonal Allergies"],
      currentMedications: [
        { name: "Sumatriptan", dosage: "50mg as needed" },
        { name: "Loratadine", dosage: "10mg daily" },
      ],
    },
    caseFile: {
      aiPreconsultationOutput: {
        diagnosticSummary: "Patient describes frequent headaches (throbbing pain, light sensitivity, nausea) that worsen with stress and weather changes. Reports existing diagnosis of migraine and seasonal allergies. Allergy symptoms (sneezing, itchy eyes) seem to exacerbate headaches. Has been taking Sumatriptan for acute attacks and Loratadine daily for allergies. Current concern is the frequency and impact of headaches on daily life, wondering if allergy management could be improved or if there are other migraine prevention strategies.",
        possibleConditions: [
          { condition: "Chronic Migraine (Potentially linked to allergic rhinitis)", probabilityText: "High likelihood" },
          { condition: "Tension-Type Headache (Co-existing or as a component)", probabilityText: "Moderate likelihood" },
          { condition: "Medication Overuse Headache (If Sumatriptan used too frequently)", probabilityText: "Possible, needs inquiry" }
        ],
        recommendedSpecialist: "Neurologist (for migraine management) or Allergist (if allergy link is strong)"
      },
      previousInteractions: [
        { id: "inter-1-1", date: "2024-07-15", interactionType: "Consultation", summary: "Discussed migraine patterns and current allergy symptoms. Patient feels migraines are more frequent lately.", doctorNotes: "Advised on keeping a headache diary. Reinforced Sumatriptan for acute attacks. Consider referral to neurologist if no improvement in 4-6 weeks." },
        { id: "inter-1-2", date: "2024-04-02", interactionType: "Follow-up", summary: "Checked effectiveness of Loratadine. Patient reports good control of basic allergy symptoms like sneezing.", doctorNotes: "Loratadine appears effective for general allergic rhinitis. Migraines were less frequent at that time." },
      ],
    },
  },
  {
    id: "patient-002",
    name: "Robert Smith",
    age: 58,
    gender: "Male",
    lastVisit: "2024-06-20",
    profileImage: "https://placehold.co/100x100.png",
    contact: "(555) 987-6543",
    email: "robert.s@example.com",
    fullProfile: {
      dob: "1966-11-05",
      address: "456 Industry Drive, Workville",
      allergies: ["None Known"],
      activeConditions: ["Hypertension", "Type 2 Diabetes"],
      currentMedications: [
        { name: "Lisinopril", dosage: "20mg daily" },
        { name: "Metformin", dosage: "1000mg twice daily" },
      ],
    },
    caseFile: {
      aiPreconsultationOutput: {
        diagnosticSummary: "Patient reports increased fatigue, dizziness especially in afternoons, increased thirst, and frequent urination over recent weeks. Denies chest pain. Known history of hypertension and Type 2 Diabetes. Medications: Lisinopril 20mg daily, Metformin 1000mg BID. Concerned about these new symptoms.",
        possibleConditions: [
          { condition: "Poorly controlled Type 2 Diabetes (Hyperglycemia)", probabilityText: "High likelihood" },
          { condition: "Dehydration (secondary to polyuria/polydipsia)", probabilityText: "Moderate likelihood" },
          { condition: "Side effects of Metformin or Lisinopril", probabilityText: "Possible" },
          { condition: "Orthostatic Hypotension", probabilityText: "Less likely as primary but possible" }
        ],
        recommendedSpecialist: "Endocrinologist (if primary care finds diabetes management challenging) or review by current GP for medication adjustment and further tests (e.g., A1c, electrolytes)."
      },
      previousInteractions: [
        { id: "inter-2-1", date: "2024-06-20", interactionType: "Consultation", summary: "Routine check-up. BP 130/80, A1c 6.8%. Discussed medication adherence.", doctorNotes: "Generally stable. Advised on diet and exercise. Continue current medications." },
        { id: "inter-2-2", date: "2023-12-15", interactionType: "Message", summary: "Patient inquired about occasional mild dizziness after starting Lisinopril.", doctorNotes: "Advised to monitor BP at home, ensure adequate hydration. Symptoms resolved at that time." },
      ],
    },
  },
   {
    id: "patient-003",
    name: "Charlie Brown",
    age: 22,
    gender: "Male",
    lastVisit: "2024-08-01",
    profileImage: "https://placehold.co/100x100.png",
    contact: "(555) 246-8135",
    email: "charlie.b@example.com",
    fullProfile: {
      dob: "2002-05-25",
      address: "789 Animation Ave, Cartoon City",
      allergies: ["Peanuts"],
      activeConditions: ["Asthma (Mild, Intermittent)"],
      currentMedications: [{ name: "Albuterol Inhaler", dosage: "as needed" }],
    },
    caseFile: {
      aiPreconsultationOutput: {
        diagnosticSummary: "Patient reports recent onset of mild wheezing and shortness of breath after light physical activity (e.g., playing with dog). Symptoms resolve with Albuterol inhaler. No recent cold or URI. Notes a new pet cat in the household for the past month. Known peanut allergy.",
        possibleConditions: [
          { condition: "Asthma exacerbation, potentially triggered by new allergen (cat dander)", probabilityText: "High likelihood" },
          { condition: "Exercise-induced bronchoconstriction (EIB)", probabilityText: "Moderate likelihood, but new trigger suggests allergen focus" },
          { condition: "Suboptimal asthma control or incorrect inhaler technique", probabilityText: "Possible" }
        ],
        recommendedSpecialist: "Allergist/Immunologist for allergy testing and asthma management review, or Pulmonologist if symptoms worsen."
      },
      previousInteractions: [
        { id: "inter-3-1", date: "2024-08-01", interactionType: "Consultation", summary: "Annual asthma check-up. Peanut allergy and EpiPen use reviewed. Flu shot given.", doctorNotes: "Lungs clear. FEV1 normal. Reinforced asthma action plan." },
        { id: "inter-3-2", date: "2023-09-10", interactionType: "Follow-up", summary: "Follow-up post minor asthma flare after a cold.", doctorNotes: "Symptoms resolved with short course of increased Albuterol. Inhaler technique reviewed." },
      ],
    },
  },
];

export default function MyPatientsPage() {
  const [selectedPatient, setSelectedPatient] = useState<DoctorPatientListItem | null>(mockPatients[0]); // Default to first patient for demo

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
              <CardDescription>Select a patient to view their details.</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[calc(100vh-18rem)] pr-3">
                <div className="space-y-3">
                  {mockPatients.map((patient) => (
                    <Card 
                      key={patient.id} 
                      className={`p-3 hover:shadow-md transition-shadow cursor-pointer ${selectedPatient?.id === patient.id ? 'ring-2 ring-primary shadow-lg' : 'bg-card'}`}
                      onClick={() => setSelectedPatient(patient)}
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={patient.profileImage} alt={patient.name} data-ai-hint="person portrait" />
                          <AvatarFallback>{patient.name.substring(0,1)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-primary">{patient.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {patient.age}, {patient.gender} | Last Visit: {patient.lastVisit}
                          </p>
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
                    <User className="h-6 w-6 text-primary" /> {selectedPatient.name} - Details
                  </>
                ) : (
                  <>
                    <FileText className="h-6 w-6 text-muted-foreground" /> Patient Information
                  </>
                )}
              </CardTitle>
              <CardDescription>
                {selectedPatient ? "Profile, AI summary, and interaction history." : "Select a patient from the list to view their information."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {selectedPatient ? (
                <ScrollArea className="h-[calc(100vh-18rem)] pr-3">
                  <div className="space-y-6">
                    <section>
                      <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2"><User className="text-primary h-5 w-5" />Patient Profile</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm pl-2">
                        <p><strong className="font-medium text-muted-foreground">DOB:</strong> {selectedPatient.fullProfile.dob}</p>
                        <p><strong className="font-medium text-muted-foreground">Gender:</strong> {selectedPatient.gender}</p>
                        <p className="col-span-1 sm:col-span-2 flex items-start gap-1"><MapPin className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" /> <strong className="font-medium text-muted-foreground shrink-0">Address:</strong> {selectedPatient.fullProfile.address}</p>
                        <p className="flex items-center gap-1"><Phone className="h-4 w-4 text-muted-foreground" /> <strong className="font-medium text-muted-foreground">Contact:</strong> {selectedPatient.contact}</p>
                        <p className="flex items-center gap-1"><Mail className="h-4 w-4 text-muted-foreground" /> <strong className="font-medium text-muted-foreground">Email:</strong> {selectedPatient.email}</p>
                        
                        <div className="col-span-1 sm:col-span-2 mt-2">
                            <h4 className="font-medium text-foreground mb-1 flex items-center gap-1"><BadgeAlert className="h-4 w-4 text-destructive"/>Allergies:</h4>
                            {selectedPatient.fullProfile.allergies.length > 0 ? (
                                <ul className="list-disc list-inside pl-4 text-destructive/80">
                                    {selectedPatient.fullProfile.allergies.map(allergy => <li key={allergy}>{allergy}</li>)}
                                </ul>
                            ) : <p className="pl-4 text-muted-foreground italic">None reported</p>}
                        </div>
                        <div className="col-span-1 sm:col-span-2 mt-2">
                            <h4 className="font-medium text-foreground mb-1 flex items-center gap-1"><Activity className="h-4 w-4 text-primary"/>Active Conditions:</h4>
                             {selectedPatient.fullProfile.activeConditions.length > 0 ? (
                                <ul className="list-disc list-inside pl-4">
                                    {selectedPatient.fullProfile.activeConditions.map(condition => <li key={condition}>{condition}</li>)}
                                </ul>
                            ) : <p className="pl-4 text-muted-foreground italic">None reported</p>}
                        </div>
                         <div className="col-span-1 sm:col-span-2 mt-2">
                            <h4 className="font-medium text-foreground mb-1 flex items-center gap-1"><Pill className="h-4 w-4 text-green-600"/>Current Medications:</h4>
                             {selectedPatient.fullProfile.currentMedications.length > 0 ? (
                                <ul className="list-disc list-inside pl-4">
                                    {selectedPatient.fullProfile.currentMedications.map(med => <li key={med.name}>{med.name} ({med.dosage})</li>)}
                                </ul>
                            ) : <p className="pl-4 text-muted-foreground italic">None reported</p>}
                        </div>
                      </div>
                    </section>

                    <Separator />

                    <section>
                      <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2"><Lightbulb className="text-primary h-5 w-5" />AI Pre-consultation Summary</h3>
                      {selectedPatient.caseFile.aiPreconsultationOutput ? (
                        <div className="text-sm text-muted-foreground bg-accent/10 p-4 rounded-lg shadow-sm space-y-3 border border-accent/30">
                          <div>
                            <h4 className="font-semibold text-foreground/90 text-base">Diagnostic Summary:</h4>
                            <p className="whitespace-pre-wrap leading-relaxed">{selectedPatient.caseFile.aiPreconsultationOutput.diagnosticSummary}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground/90 text-base mt-2">Possible Conditions (Preliminary):</h4>
                            {selectedPatient.caseFile.aiPreconsultationOutput.possibleConditions.length > 0 ? (
                              <ul className="list-disc list-inside pl-4 space-y-1">
                                {selectedPatient.caseFile.aiPreconsultationOutput.possibleConditions.map((item, index) => (
                                  <li key={index}>{item.condition} <span className="italic text-muted-foreground/80">({item.probabilityText})</span></li>
                                ))}
                              </ul>
                            ) : (
                              <p className="italic">No specific conditions highlighted by AI.</p>
                            )}
                          </div>
                          {selectedPatient.caseFile.aiPreconsultationOutput.recommendedSpecialist && (
                            <div className="mt-2">
                                <h4 className="font-semibold text-foreground/90 text-base">Recommended Specialist:</h4>
                                <p>{selectedPatient.caseFile.aiPreconsultationOutput.recommendedSpecialist}</p>
                            </div>
                          )}
                           <p className="text-xs italic mt-4 pt-3 border-t border-muted-foreground/20 text-center">
                             <strong>Disclaimer:</strong> This AI-generated summary is for informational purposes only and is not a substitute for professional medical judgment. Always correlate with clinical findings and patient examination.
                           </p>
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground italic p-4 bg-muted/50 rounded-md text-center">No AI pre-consultation summary available for this patient.</p>
                      )}
                    </section>

                    <Separator />

                    <section>
                      <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2"><MessageSquare className="text-primary h-5 w-5" />Previous Interactions</h3>
                      <div className="space-y-4">
                        {selectedPatient.caseFile.previousInteractions.length > 0 ? (
                          selectedPatient.caseFile.previousInteractions.map(interaction => (
                            <Card key={interaction.id} className="bg-card/80 shadow-sm">
                              <CardHeader className="pb-2 pt-3 px-4">
                                <CardTitle className="text-base flex items-center justify-between">
                                  <span className="flex items-center gap-2">
                                    {interaction.interactionType === 'Consultation' && <Stethoscope className="h-4 w-4 text-blue-500" />}
                                    {interaction.interactionType === 'Follow-up' && <CalendarDays className="h-4 w-4 text-green-500" />}
                                    {interaction.interactionType === 'Lab Review' && <FileText className="h-4 w-4 text-purple-500" />}
                                    {interaction.interactionType === 'Message' && <MessageSquare className="h-4 w-4 text-orange-500" />}
                                    {interaction.interactionType}
                                  </span>
                                  <span className="text-xs font-normal text-muted-foreground">{interaction.date}</span>
                                </CardTitle>
                              </CardHeader>
                              <CardContent className="text-sm px-4 pb-3">
                                <p><strong className="font-medium">Summary:</strong> {interaction.summary}</p>
                                {interaction.doctorNotes && <p className="mt-1 text-muted-foreground"><strong className="font-medium">Doctor Notes:</strong> {interaction.doctorNotes}</p>}
                              </CardContent>
                            </Card>
                          ))
                        ) : (
                          <p className="text-muted-foreground italic text-center">No previous interactions logged.</p>
                        )}
                      </div>
                    </section>
                  </div>
                </ScrollArea>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-10">
                  <Users className="h-16 w-16 mb-4 opacity-50" />
                  <p className="text-lg">Select a patient from the list on the left to view their details.</p>
                  <p className="text-sm mt-1">Patient profile, AI-generated case summary, and interaction history will be displayed here.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

