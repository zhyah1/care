
'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ClipboardPlus, PlusCircle, Search, MoreHorizontal, Edit3, FileX2, Repeat2 } from "lucide-react";
import { useToast } from '@/hooks/use-toast';

type PrescriptionStatus = 'Active' | 'Expired' | 'Cancelled' | 'Refill Requested';
interface Prescription {
  id: string;
  patientName: string;
  patientId: string;
  medication: string;
  dosage: string;
  frequency: string;
  dateIssued: string; // YYYY-MM-DD
  status: PrescriptionStatus;
  doctorNotes?: string;
}

const mockPrescriptions: Prescription[] = [
  { id: 'rx-001', patientName: 'Alice Wonderland', patientId: 'patient-001', medication: 'Sumatriptan', dosage: '50mg', frequency: 'As needed for migraine', dateIssued: '2024-07-15', status: 'Active', doctorNotes: 'Max 2 doses per 24h.' },
  { id: 'rx-002', patientName: 'Robert Smith', patientId: 'patient-002', medication: 'Lisinopril', dosage: '20mg', frequency: 'Once daily', dateIssued: '2024-06-20', status: 'Active' },
  { id: 'rx-003', patientName: 'Robert Smith', patientId: 'patient-002', medication: 'Metformin', dosage: '1000mg', frequency: 'Twice daily', dateIssued: '2024-06-20', status: 'Refill Requested' },
  { id: 'rx-004', patientName: 'Charlie Brown', patientId: 'patient-003', medication: 'Amoxicillin', dosage: '250mg', frequency: 'Three times daily for 7 days', dateIssued: '2024-05-10', status: 'Expired' },
  { id: 'rx-005', patientName: 'Alice Wonderland', patientId: 'patient-001', medication: 'Loratadine', dosage: '10mg', frequency: 'Once daily', dateIssued: '2024-04-02', status: 'Active' },
  { id: 'rx-006', patientName: 'Diana Prince', patientId: 'patient-004', medication: 'Atorvastatin', dosage: '20mg', frequency: 'Once daily', dateIssued: '2024-07-01', status: 'Cancelled', doctorNotes: 'Patient reported side effects.' },
];

export default function PrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(mockPrescriptions);
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const filteredPrescriptions = useMemo(() => {
    if (!searchTerm) return prescriptions;
    return prescriptions.filter(rx =>
      rx.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rx.medication.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [prescriptions, searchTerm]);

  const handleAction = (actionName: string, prescriptionId: string) => {
    toast({
      title: `Action: ${actionName}`,
      description: `Action "${actionName}" triggered for prescription ID ${prescriptionId}. (Placeholder)`,
    });
    // In a real app, you would update state or call an API here.
    // For 'Refill Approved', you might change status to 'Active'.
    if (actionName === 'Approve Refill') {
        setPrescriptions(prev => prev.map(p => p.id === prescriptionId && p.status === 'Refill Requested' ? {...p, status: 'Active'} : p));
    }
  };
  
  const getStatusBadgeVariant = (status: PrescriptionStatus): "default" | "secondary" | "outline" | "destructive" => {
    switch (status) {
      case 'Active': return 'default'; // Primary color for active
      case 'Refill Requested': return 'secondary'; // Using secondary for emphasis
      case 'Expired': return 'outline';
      case 'Cancelled': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <ClipboardPlus className="h-8 w-8 text-primary" />
          Manage Prescriptions
        </h1>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Prescription
        </Button>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Prescription Log</CardTitle>
          <CardDescription>View, search, and manage patient prescriptions.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6 flex items-center gap-2">
            <Search className="h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by patient name or medication..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient Name</TableHead>
                  <TableHead>Medication</TableHead>
                  <TableHead>Dosage</TableHead>
                  <TableHead>Frequency</TableHead>
                  <TableHead>Date Issued</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPrescriptions.length > 0 ? filteredPrescriptions.map((rx) => (
                  <TableRow key={rx.id}>
                    <TableCell className="font-medium">{rx.patientName}</TableCell>
                    <TableCell>{rx.medication}</TableCell>
                    <TableCell>{rx.dosage}</TableCell>
                    <TableCell>{rx.frequency}</TableCell>
                    <TableCell>{rx.dateIssued}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(rx.status)}>{rx.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => handleAction('Edit Prescription', rx.id)}>
                            <Edit3 className="mr-2 h-4 w-4" />
                            Edit Details
                          </DropdownMenuItem>
                          {rx.status === 'Refill Requested' && (
                            <DropdownMenuItem onClick={() => handleAction('Approve Refill', rx.id)}>
                              <Repeat2 className="mr-2 h-4 w-4" />
                              Approve Refill
                            </DropdownMenuItem>
                          )}
                          {rx.status === 'Active' && (
                            <DropdownMenuItem onClick={() => handleAction('Request Refill', rx.id)}>
                              <Repeat2 className="mr-2 h-4 w-4" />
                              Request Refill (Patient)
                            </DropdownMenuItem>
                          )}
                           {rx.status !== 'Cancelled' && rx.status !== 'Expired' && (
                            <DropdownMenuItem 
                                className="text-destructive hover:!text-destructive-foreground hover:!bg-destructive/90"
                                onClick={() => handleAction('Cancel Prescription', rx.id)}
                            >
                                <FileX2 className="mr-2 h-4 w-4" />
                                Cancel Prescription
                            </DropdownMenuItem>
                           )}
                          <DropdownMenuSeparator />
                           <DropdownMenuItem onClick={() => handleAction('View Full History', rx.id)}>
                                View Full History
                           </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                      No prescriptions found matching your criteria.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
           {filteredPrescriptions.length === 0 && searchTerm === '' && (
             <div className="text-center py-10">
                <p className="text-xl text-muted-foreground">No prescriptions issued yet.</p>
                <p className="text-sm text-muted-foreground mt-2">Click "Add New Prescription" to begin.</p>
             </div>
           )}
        </CardContent>
      </Card>
    </div>
  );
}
