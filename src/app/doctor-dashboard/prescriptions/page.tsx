
'use client';

import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ClipboardPlus, PlusCircle, Search, MoreHorizontal, Edit3, FileX2, Repeat2 } from "lucide-react";
import { useToast } from '@/hooks/use-toast';
import { getPrescriptionsForDoctor } from '@/lib/supabase/queries';
import { createClient } from '@/lib/supabase/client';
import type { Prescription } from '@/lib/types';

type PrescriptionStatus = 'Active' | 'Expired' | 'Cancelled' | 'Refill Requested';

export default function PrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchPrescriptions = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        try {
          const doctorPrescriptions = await getPrescriptionsForDoctor(user.id);
          setPrescriptions(doctorPrescriptions);
        } catch (error) {
           toast({ variant: 'destructive', title: 'Error', description: 'Could not fetch prescriptions.' });
        }
      }
      setIsLoading(false);
    }
    fetchPrescriptions();
  }, [toast]);

  const filteredPrescriptions = useMemo(() => {
    if (!searchTerm) return prescriptions;
    return prescriptions.filter(rx =>
      (rx.profiles?.full_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      rx.medication.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [prescriptions, searchTerm]);

  const handleAction = (actionName: string, prescriptionId: string) => {
    toast({
      title: `Action: ${actionName}`,
      description: `Action "${actionName}" triggered for prescription ID ${prescriptionId}. (Placeholder)`,
    });
    // In a real app, you would update state or call an API here.
    if (actionName === 'Approve Refill') {
        // setPrescriptions(prev => prev.map(p => p.id === prescriptionId && p.status === 'Refill Requested' ? {...p, status: 'Active'} : p));
    }
  };
  
  const getStatusBadgeVariant = (status?: string): "default" | "secondary" | "outline" | "destructive" => {
    switch (status) {
      case 'Active': return 'default';
      case 'Refill Requested': return 'secondary';
      case 'Expired': return 'outline';
      case 'Cancelled': return 'destructive';
      default: return 'outline';
    }
  };

  if (isLoading) {
      return <div>Loading prescriptions...</div>
  }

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
                    <TableCell className="font-medium">{rx.profiles?.full_name || 'N/A'}</TableCell>
                    <TableCell>{rx.medication}</TableCell>
                    <TableCell>{rx.dosage}</TableCell>
                    <TableCell>{rx.frequency}</TableCell>
                    <TableCell>{rx.date_issued}</TableCell>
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
                          <DropdownMenuItem onClick={() => handleAction('Edit Prescription', String(rx.id))}>
                            <Edit3 className="mr-2 h-4 w-4" />
                            Edit Details
                          </DropdownMenuItem>
                          {rx.status === 'Refill Requested' && (
                            <DropdownMenuItem onClick={() => handleAction('Approve Refill', String(rx.id))}>
                              <Repeat2 className="mr-2 h-4 w-4" />
                              Approve Refill
                            </DropdownMenuItem>
                          )}
                          {rx.status === 'Active' && (
                            <DropdownMenuItem onClick={() => handleAction('Request Refill', String(rx.id))}>
                              <Repeat2 className="mr-2 h-4 w-4" />
                              Request Refill (Patient)
                            </DropdownMenuItem>
                          )}
                           {rx.status !== 'Cancelled' && rx.status !== 'Expired' && (
                            <DropdownMenuItem 
                                className="text-destructive hover:!text-destructive-foreground hover:!bg-destructive/90"
                                onClick={() => handleAction('Cancel Prescription', String(rx.id))}
                            >
                                <FileX2 className="mr-2 h-4 w-4" />
                                Cancel Prescription
                            </DropdownMenuItem>
                           )}
                          <DropdownMenuSeparator />
                           <DropdownMenuItem onClick={() => handleAction('View Full History', String(rx.id))}>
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
