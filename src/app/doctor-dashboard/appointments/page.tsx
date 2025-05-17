
'use client';

import { useState, useEffect, useMemo } from 'react';
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, User, Clock, Edit3, Info, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { format, isSameDay, parseISO, startOfDay, isToday, addDays } from 'date-fns';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface Appointment {
  id: string;
  patientName: string;
  patientId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM AM/PM
  type: 'New Consultation' | 'Follow-up' | 'Lab Review' | 'Telehealth';
  status: 'Scheduled' | 'Confirmed' | 'Cancelled' | 'Completed';
  notes?: string;
}

const mockAppointments: Appointment[] = [
  { id: 'appt-101', patientName: 'Alice Wonderland', patientId: 'patient-001', date: format(new Date(), 'yyyy-MM-dd'), time: '10:00 AM', type: 'Follow-up', status: 'Confirmed', notes: 'Review progress on migraine management.' },
  { id: 'appt-102', patientName: 'Robert Smith', patientId: 'patient-002', date: format(new Date(), 'yyyy-MM-dd'), time: '11:30 AM', type: 'New Consultation', status: 'Scheduled', notes: 'Discuss recent dizziness and fatigue.' },
  { id: 'appt-103', patientName: 'Charlie Brown', patientId: 'patient-003', date: format(addDays(new Date(), 1), 'yyyy-MM-dd'), time: '02:00 PM', type: 'Lab Review', status: 'Scheduled' },
  { id: 'appt-104', patientName: 'Diana Prince', patientId: 'patient-004', date: format(addDays(new Date(), 1), 'yyyy-MM-dd'), time: '03:30 PM', type: 'Telehealth', status: 'Confirmed' },
  { id: 'appt-105', patientName: 'Bruce Wayne', patientId: 'patient-005', date: format(addDays(new Date(), 2), 'yyyy-MM-dd'), time: '09:00 AM', type: 'Follow-up', status: 'Scheduled' },
  { id: 'appt-106', patientName: 'Alice Wonderland', patientId: 'patient-001', date: format(addDays(new Date(), 7), 'yyyy-MM-dd'), time: '10:30 AM', type: 'New Consultation', status: 'Scheduled' },
  { id: 'appt-107', patientName: 'Robert Smith', patientId: 'patient-002', date: format(addDays(new Date(), -2), 'yyyy-MM-dd'), time: '04:00 PM', type: 'Completed', status: 'Completed', notes: 'Routine check-up completed.' },
];

export default function DoctorAppointmentsPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const [editNotes, setEditNotes] = useState('');

  const appointmentsToday = useMemo(() => {
    return appointments.filter(appt => isToday(parseISO(appt.date)) && appt.status !== 'Cancelled' && appt.status !== 'Completed');
  }, [appointments]);

  const nextUpcomingAppointment = useMemo(() => {
    const upcoming = appointments
      .filter(appt => parseISO(appt.date) >= startOfDay(new Date()) && appt.status !== 'Cancelled' && appt.status !== 'Completed')
      .sort((a, b) => parseISO(a.date).getTime() - parseISO(b.date).getTime() || a.time.localeCompare(b.time));
    return upcoming.length > 0 ? upcoming[0] : null;
  }, [appointments]);

  const appointmentsForSelectedDay = useMemo(() => {
    if (!selectedDate) return [];
    return appointments
      .filter(appt => isSameDay(parseISO(appt.date), selectedDate))
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [appointments, selectedDate]);

  const daysWithAppointments = useMemo(() => {
    return appointments.map(appt => parseISO(appt.date));
  }, [appointments]);

  const handleEditAppointment = (appointment: Appointment) => {
    setEditingAppointment(appointment);
    setEditNotes(appointment.notes || '');
  };

  const handleSaveEdit = () => {
    if (editingAppointment) {
      // Simulate saving
      setAppointments(prev => prev.map(appt => 
        appt.id === editingAppointment.id ? { ...appt, notes: editNotes } : appt
      ));
      setEditingAppointment(null);
    }
  };

  const getStatusBadgeVariant = (status: Appointment['status']): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case 'Confirmed': return 'default'; // Primary color
      case 'Scheduled': return 'secondary';
      case 'Cancelled': return 'destructive';
      case 'Completed': return 'outline';
      default: return 'secondary';
    }
  };

  const getStatusIcon = (status: Appointment['status']) => {
    switch (status) {
      case 'Confirmed': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'Scheduled': return <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />; // Or a clock icon
      case 'Cancelled': return <XCircle className="h-4 w-4 text-red-500" />;
      case 'Completed': return <CheckCircle className="h-4 w-4 text-gray-500" />;
      default: return <Info className="h-4 w-4 text-muted-foreground" />;
    }
  };


  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <CalendarDays className="h-8 w-8 text-primary" />
          Manage Appointments
        </h1>
        {/* <Button>+ New Appointment</Button> */}
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Appointment Overview</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Appointments Today</p>
            <p className="text-2xl font-bold text-primary">{appointmentsToday.length}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Next Upcoming</p>
            {nextUpcomingAppointment ? (
              <p className="text-sm text-foreground">
                {nextUpcomingAppointment.patientName} at {nextUpcomingAppointment.time} on {format(parseISO(nextUpcomingAppointment.date), 'MMM dd, yyyy')}
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">No upcoming appointments.</p>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 shadow-lg">
          <CardHeader>
            <CardTitle>Calendar</CardTitle>
            <CardDescription>Select a date to view appointments.</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border"
              modifiers={{ booked: daysWithAppointments }}
              modifiersStyles={{ booked: { fontWeight: 'bold', border: '2px solid hsl(var(--primary))', borderRadius: '0.375rem' } }}
              disabled={(date) => date < startOfDay(addDays(new Date(), -30)) || date > addDays(new Date(), 90)} // Example: disable past month and >3 months future
            />
          </CardContent>
        </Card>

        <Card className="md:col-span-2 shadow-lg">
          <CardHeader>
            <CardTitle>
              Appointments for {selectedDate ? format(selectedDate, 'MMMM dd, yyyy') : 'Selected Date'}
            </CardTitle>
            <CardDescription>
              {appointmentsForSelectedDay.length > 0 
                ? `You have ${appointmentsForSelectedDay.length} appointment(s) on this day.`
                : "No appointments scheduled for this day."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[calc(100vh-26rem)] pr-3"> {/* Adjust height as needed */}
              {appointmentsForSelectedDay.length > 0 ? (
                <ul className="space-y-4">
                  {appointmentsForSelectedDay.map((appt) => (
                    <li key={appt.id} className="p-4 border rounded-md bg-card hover:shadow-md transition-shadow">
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
                            <User className="h-5 w-5" /> {appt.patientName}
                          </h3>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="h-4 w-4" /> {appt.time} - {appt.type}
                          </p>
                           <div className="flex items-center gap-2 mt-1">
                             {getStatusIcon(appt.status)}
                             <Badge variant={getStatusBadgeVariant(appt.status)}>{appt.status}</Badge>
                           </div>
                        </div>
                        <div className="flex gap-2 mt-2 sm:mt-0">
                           <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm" onClick={() => handleEditAppointment(appt)}>
                                <Edit3 className="mr-2 h-4 w-4" /> Edit/View Notes
                              </Button>
                            </DialogTrigger>
                            {editingAppointment && editingAppointment.id === appt.id && (
                                <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Edit Appointment Notes for {editingAppointment.patientName}</DialogTitle>
                                    <DialogDescription>
                                    Modifying notes for appointment on {format(parseISO(editingAppointment.date), 'PP')} at {editingAppointment.time}.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-4 py-4">
                                    <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="notes" className="text-right col-span-1">
                                        Notes
                                    </Label>
                                    <Textarea
                                        id="notes"
                                        value={editNotes}
                                        onChange={(e) => setEditNotes(e.target.value)}
                                        className="col-span-3 min-h-[100px]"
                                        placeholder="Add notes for this appointment..."
                                    />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button type="button" variant="outline" onClick={() => setEditingAppointment(null)}>Cancel</Button>
                                    <Button type="submit" onClick={handleSaveEdit}>Save Changes</Button>
                                </DialogFooter>
                                </DialogContent>
                            )}
                           </Dialog>
                        </div>
                      </div>
                      {appt.notes && (
                        <p className="text-xs text-muted-foreground mt-2 pt-2 border-t border-muted-foreground/20">
                          <strong>Notes:</strong> {appt.notes}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-10">
                  <CalendarDays className="h-12 w-12 text-muted-foreground/50 mx-auto mb-2" />
                  <p className="text-muted-foreground">
                    {selectedDate ? "No appointments for this day." : "Select a date from the calendar to view appointments."}
                  </p>
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

    
