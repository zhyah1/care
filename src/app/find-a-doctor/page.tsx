
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Search, Heart, Brain, Bone, Baby, Stethoscope, Users, Star, HelpingHand, CircleHelp, Ear,
  ShieldAlert, Scissors, Droplet, ShieldCheck, Bug, Filter, Ribbon, Eye, Recycle, Wand2,
  Footprints, Wind, BrainCog, UsersRound, Hand, Sparkles, Activity, MapPin, ArrowLeft,
  Calendar as CalendarIcon, Clock
} from "lucide-react";
import Image from 'next/image';
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

interface Specialist {
  name: string;
  description: string;
  icon: LucideIcon;
}

interface DoctorProfile {
  id: string;
  name: string;
  specialty: string;
  location: string; 
  rating: number; 
  imageUrl: string;
  availability: string;
}

const specialists: Specialist[] = [
  { name: "Allergist", description: "Allergies and immune disorders", icon: ShieldAlert },
  { name: "Cardiologist", description: "Heart and vascular health", icon: Heart },
  { name: "Chiropractor", description: "Musculoskeletal and spinal care", icon: Bone },
  { name: "Dermatologist", description: "Skin, hair, and nail conditions", icon: Sparkles },
  { name: "Endocrinologist", description: "Hormonal and gland issues", icon: Activity },
  { name: "Gastroenterologist", description: "Digestive system", icon: CircleHelp },
  { name: "General Surgeon", description: "Surgical interventions", icon: Scissors },
  { name: "Gynecologist", description: "Women’s reproductive health", icon: HelpingHand },
  { name: "Hematologist", description: "Blood disorders", icon: Droplet },
  { name: "Immunologist", description: "Immune system conditions", icon: ShieldCheck },
  { name: "Infectious Disease Specialist", description: "Infections and pathogen-based diseases", icon: Bug },
  { name: "Nephrologist", description: "Kidney health", icon: Filter },
  { name: "Neurologist", description: "Brain and nervous system", icon: Brain },
  { name: "Obstetrician", description: "Pregnancy and childbirth", icon: Baby }, 
  { name: "Oncologist", description: "Cancer treatment", icon: Ribbon },
  { name: "Ophthalmologist", description: "Eye and vision", icon: Eye },
  { name: "Orthopedist", description: "Bones, joints, and muscles", icon: Bone },
  { name: "Otolaryngologist (ENT)", description: "ENT specialist", icon: Ear },
  { name: "Pediatrician", description: "Child health", icon: Baby },
  { name: "Physical Medicine & Rehab", description: "Functional restoration", icon: Recycle },
  { name: "Plastic Surgeon", description: "Cosmetic and reconstructive surgery", icon: Wand2 },
  { name: "Podiatrist", description: "Foot and ankle health", icon: Footprints },
  { name: "Pulmonologist", description: "Lung and respiratory", icon: Wind },
  { name: "Psychiatrist", description: "Mental health", icon: BrainCog },
  { name: "Reproductive Medicine", description: "Fertility and reproductive care", icon: UsersRound },
  { name: "Rheumatologist", description: "Autoimmune and joint disorders", icon: Hand },
  { name: "Urologist", description: "Urinary and male reproductive system", icon: Droplet },
  { name: "General Practice", description: "General health and wellness", icon: Stethoscope }, 
];


const allDoctors: DoctorProfile[] = [
  { id: "1", name: "Dr. Emily Carter", specialty: "Cardiologist", location: "Heartbeat Clinic, 3km away", rating: 4.8, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Wed, Fri" },
  { id: "2", name: "Dr. Benjamin Lee", specialty: "Neurologist", location: "MindWell Institute, 5km away", rating: 4.5, imageUrl: "https://placehold.co/100x100.png", availability: "Tue, Thu" },
  { id: "3", name: "Dr. Sarah Green", specialty: "Orthopedist", location: "Joint & Bone Center, 1.5km away", rating: 4.9, imageUrl: "https://placehold.co/100x100.png", availability: "Mon - Fri" },
  { id: "4", name: "Dr. Kevin Mitchell", specialty: "Pediatrician", location: "KidsCare Hospital, 7km away", rating: 4.7, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Tue, Thu" },
  { id: "5", name: "Dr. Olivia White", specialty: "General Practice", location: "Community Health Hub, 4km away", rating: 4.6, imageUrl: "https://placehold.co/100x100.png", availability: "Wed, Fri" },
  { id: "6", name: "Dr. John Davis", specialty: "Dermatologist", location: "SkinFirst Clinic, 6km away", rating: 4.4, imageUrl: "https://placehold.co/100x100.png", availability: "Tue, Wed, Fri" },
  { id: "7", name: "Dr. Anya Sharma", specialty: "Cardiologist", location: "City General Hospital - Cardiac Unit, 8km away", rating: 4.3, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Thu" },
  { id: "8", name: "Dr. Michael Brown", specialty: "General Practice", location: "Downtown Medical, 2.5km away", rating: 4.9, imageUrl: "https://placehold.co/100x100.png", availability: "Tue, Fri" },
  { id: "9", name: "Dr. Jessica Chen", specialty: "Gynecologist", location: "Women's Wellness Center, 4.2km away", rating: 4.7, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Wed, Thu" },
  { id: "10", name: "Dr. Laura Wilson", specialty: "Obstetrician", location: "Family Birth Place, 6.8km away", rating: 4.6, imageUrl: "https://placehold.co/100x100.png", availability: "Tue, Fri" },
  { id: "11", name: "Dr. David Kim", specialty: "Gastroenterologist", location: "Digestive Health Institute, 3.5km away", rating: 4.5, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Thu" },
  { id: "12", name: "Dr. Robert Harris", specialty: "General Surgeon", location: "City Surgical Center, 8km away", rating: 4.3, imageUrl: "https://placehold.co/100x100.png", availability: "Tue, Wed, Fri" },
  { id: "13", name: "Dr. Linda Martinez", specialty: "Otolaryngologist (ENT)", location: "Sound & Sinus Clinic, 5.1km away", rating: 4.8, imageUrl: "https://placehold.co/100x100.png", availability: "Mon - Fri" },
  { id: "14", name: "Dr. James Rodriguez", specialty: "Pulmonologist", location: "Lung Health Associates, 2.9km away", rating: 4.6, imageUrl: "https://placehold.co/100x100.png", availability: "Tue, Thu" },
  { id: "15", name: "Dr. Karen Hall", specialty: "Allergist", location: "Allergy & Asthma Center, 4km away", rating: 4.7, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Wed" },
  { id: "16", name: "Dr. Brian Young", specialty: "Chiropractor", location: "Spine & Wellness Clinic, 3.2km away", rating: 4.9, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Thu, Fri" },
  { id: "17", name: "Dr. Lisa King", specialty: "Endocrinologist", location: "Hormone Balance Institute, 6.1km away", rating: 4.5, imageUrl: "https://placehold.co/100x100.png", availability: "Tue, Fri" },
  { id: "18", name: "Dr. Steven Walker", specialty: "Hematologist", location: "Blood Health Specialists, 5.5km away", rating: 4.6, imageUrl: "https://placehold.co/100x100.png", availability: "Wed, Thu" },
  { id: "19", name: "Dr. Nancy Allen", specialty: "Immunologist", location: "Immune System Clinic, 7.3km away", rating: 4.8, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Fri" },
  { id: "20", name: "Dr. Daniel Scott", specialty: "Infectious Disease Specialist", location: "Contagion Control Center, 9km away", rating: 4.4, imageUrl: "https://placehold.co/100x100.png", availability: "Tue, Thu" },
  { id: "21", name: "Dr. Patricia Adams", specialty: "Nephrologist", location: "Kidney Care Group, 4.8km away", rating: 4.7, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Wed, Fri" },
  { id: "22", name: "Dr. Mark Roberts", specialty: "Oncologist", location: "Comprehensive Cancer Care, 10km away", rating: 4.9, imageUrl: "https://placehold.co/100x100.png", availability: "Varies, call for appt" },
  { id: "23", name: "Dr. Jennifer Evans", specialty: "Ophthalmologist", location: "ClearView Eye Institute, 3.7km away", rating: 4.8, imageUrl: "https://placehold.co/100x100.png", availability: "Mon - Thu" },
  { id: "24", name: "Dr. Christopher Hill", specialty: "Physical Medicine & Rehab", location: "Rehab & Recovery Center, 5.2km away", rating: 4.6, imageUrl: "https://placehold.co/100x100.png", availability: "Tue, Wed, Fri" },
  { id: "25", name: "Dr. Amanda Baker", specialty: "Plastic Surgeon", location: "Aesthetics & Reconstruction, 6.5km away", rating: 4.5, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Thu" },
  { id: "26", name: "Dr. George Nelson", specialty: "Podiatrist", location: "Foot & Ankle Specialists, 2.1km away", rating: 4.7, imageUrl: "https://placehold.co/100x100.png", availability: "Wed, Fri" },
  { id: "27", name: "Dr. Sandra Turner", specialty: "Psychiatrist", location: "Mindful Psychiatry, 7.8km away", rating: 4.4, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Tue, Thu" },
  { id: "28", name: "Dr. William Flores", specialty: "Reproductive Medicine", location: "Fertility & Family Center, 4.3km away", rating: 4.9, imageUrl: "https://placehold.co/100x100.png", availability: "By appointment" },
  { id: "29", name: "Dr. Angela Cook", specialty: "Rheumatologist", location: "Joint & Autoimmune Clinic, 8.2km away", rating: 4.6, imageUrl: "https://placehold.co/100x100.png", availability: "Tue, Thu" },
  { id: "30", name: "Dr. Charles Bell", specialty: "Urologist", location: "Urology Health Group, 3.9km away", rating: 4.7, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Wed, Fri" },
];

const mockTimeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"];


export default function FindADoctorPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);
  const [filteredDoctors, setFilteredDoctors] = useState<DoctorProfile[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [dashboardUrl, setDashboardUrl] = useState<string>('/dashboard');
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false);
  const [selectedDoctorForBooking, setSelectedDoctorForBooking] = useState<DoctorProfile | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const { toast } = useToast();
  const searchParams = useSearchParams();

  useEffect(() => {
    const specialtyFromQuery = searchParams.get('specialty');
    if (specialtyFromQuery) {
      setSelectedSpecialty(specialtyFromQuery);
      setSearchTerm(specialtyFromQuery);
      performSearch(specialtyFromQuery, specialtyFromQuery);
    }
  }, [searchParams]);

  useEffect(() => {
    const sessionString = localStorage.getItem('currentUserSession');
    if (sessionString) {
      try {
        const session = JSON.parse(sessionString);
        let url = '/dashboard'; // Default for patient
        if (session.role === 'doctor') {
          url = '/doctor-dashboard';
        } else if (session.role === 'hospital') {
          url = '/hospital-dashboard';
        } else if (session.role === 'admin') {
          url = '/admin-dashboard';
        }
        setDashboardUrl(url);
      } catch (e) {
        console.error("Error parsing session for dashboard URL", e);
        setDashboardUrl('/dashboard');
      }
    } else {
      setDashboardUrl('/dashboard');
    }
  }, []);


  const handleSpecialtySelect = (specialtyName: string) => {
    setSelectedSpecialty(specialtyName);
    setSearchTerm(specialtyName); 
    performSearch(specialtyName, specialtyName);
  };

  const performSearch = (currentSearchTerm: string, currentSpecialty: string | null) => {
    setHasSearched(true);
    let results = allDoctors;

    if (currentSpecialty) {
      results = results.filter(doctor => doctor.specialty.toLowerCase() === currentSpecialty.toLowerCase());
    }

    if (currentSearchTerm && (currentSearchTerm.toLowerCase() !== (currentSpecialty || '').toLowerCase() || !currentSpecialty)) {
        results = results.filter(doctor =>
        doctor.name.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
        doctor.location.toLowerCase().includes(currentSearchTerm.toLowerCase())
      );
    }
    
    setFilteredDoctors(results);
  };
  
  const handleSearchClick = () => {
    performSearch(searchTerm, selectedSpecialty);
  }

  const openBookingDialog = (doctor: DoctorProfile) => {
    setSelectedDoctorForBooking(doctor);
    setSelectedDate(new Date()); // Reset date
    setSelectedTime(null); // Reset time
    setIsBookingDialogOpen(true);
  };

  const handleConfirmBooking = () => {
    if (!selectedDoctorForBooking || !selectedDate || !selectedTime) {
      toast({
        variant: "destructive",
        title: "Booking Incomplete",
        description: "Please select a date and time.",
      });
      return;
    }
    // Simulate booking
    toast({
      title: "Appointment Booked (Simulated)",
      description: `Booked with ${selectedDoctorForBooking.name} on ${format(selectedDate, "PPP")} at ${selectedTime}. You and the doctor will receive a confirmation.`,
    });
    setIsBookingDialogOpen(false);
  };


  const specialtyFromQuery = searchParams.get('specialty');


  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
        <div className="flex-1">
          <Users className="h-12 w-12 text-primary mb-4 mx-auto sm:mx-0" />
          <h1 className="text-4xl font-bold text-foreground">Let’s select your specialist</h1>
          <p className="text-muted-foreground max-w-xl mt-2 mx-auto sm:mx-0">
            Which specialist would you like to work with today? Or, search directly below.
          </p>
        </div>
        {dashboardUrl && (
            <Button variant="outline" asChild className="mt-4 sm:mt-0">
                <Link href={dashboardUrl}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to My Dashboard
                </Link>
            </Button>
        )}
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Choose a Specialty</CardTitle>
          <CardDescription>Click on a specialty to quickly find doctors in that field. We'll help you find care within a 10km vicinity.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {specialists.map((specialist) => (
            <Button 
              key={specialist.name} 
              variant="outline" 
              className="h-auto py-4 flex flex-col items-center gap-2 text-center hover:bg-accent/10 whitespace-normal"
              onClick={() => handleSpecialtySelect(specialist.name)}
              title={`${specialist.name} - ${specialist.description}`}
            >
              <specialist.icon className="h-10 w-10 text-primary mb-1" />
              <span className="text-sm font-medium">{specialist.name}</span>
              <span className="text-xs text-muted-foreground px-1">{specialist.description}</span>
            </Button>
          ))}
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Search Professionals</CardTitle>
          <CardDescription>
            Enter doctor's name, specialty, or part of their location. 
            Update your profile location for more tailored local results.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex w-full items-center space-x-2 mb-6">
            <Input 
              type="text" 
              placeholder="Search by specialty, name, or location..." 
              className="flex-1" 
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                if (selectedSpecialty && e.target.value.toLowerCase() !== selectedSpecialty.toLowerCase()){
                    setSelectedSpecialty(null); 
                }
              }}
            />
            <Button onClick={handleSearchClick} className="bg-accent text-accent-foreground hover:bg-accent/80">
              <Search className="mr-2 h-4 w-4" /> Search
            </Button>
          </div>
          
          {hasSearched && filteredDoctors.length === 0 && (
            <div className="text-center py-10">
              <p className="text-xl text-muted-foreground">No doctors found matching your criteria.</p>
              <p className="text-sm text-muted-foreground mt-2">Try adjusting your search or selected specialty.</p>
            </div>
          )}

          {filteredDoctors.length > 0 && (
            <div className="space-y-6">
               <Card className="mt-6 border-dashed border-2 border-muted-foreground/30 rounded-lg shadow-none">
                <CardContent className="p-6 text-center">
                  <MapPin className="h-10 w-10 text-primary mx-auto mb-3" />
                  <p className="text-muted-foreground">
                    An interactive map showing doctor locations near you would appear here.
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    (Map functionality is a placeholder for this prototype)
                  </p>
                </CardContent>
              </Card>

              <h3 className="text-xl font-semibold text-foreground pt-4">
                Search Results {selectedSpecialty ? `for ${selectedSpecialty}` : (searchTerm ? `for "${searchTerm}"` : "")}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDoctors.map((doctor) => (
                  <Card key={doctor.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                    <div className="relative h-40 w-full bg-muted">
                       <Image 
                        src={doctor.imageUrl} 
                        alt={`Photo of ${doctor.name}`} 
                        layout="fill" 
                        objectFit="cover" 
                        data-ai-hint="doctor portrait"
                        />
                    </div>
                    <CardContent className="p-4 space-y-2 flex flex-col flex-1">
                      <CardTitle className="text-lg">{doctor.name}</CardTitle>
                      <p className="text-sm text-primary font-medium">{doctor.specialty}</p>
                      <p className="text-xs text-muted-foreground">{doctor.location}</p>
                      <div className="flex items-center gap-1 text-sm text-amber-500">
                        <Star className="h-4 w-4 fill-amber-500" /> 
                        <span>{doctor.rating.toFixed(1)}</span>
                      </div>
                       <p className="text-xs text-muted-foreground">Availability: {doctor.availability}</p>
                       <div className="mt-auto pt-2">
                        {specialtyFromQuery ? (
                            <Button onClick={() => openBookingDialog(doctor)} variant="default" size="sm" className="w-full bg-accent text-accent-foreground hover:bg-accent/80">
                                <CalendarIcon className="mr-2 h-4 w-4" /> Book Appointment
                            </Button>
                        ) : (
                            <Button variant="outline" size="sm" className="w-full">View Profile</Button>
                        )}
                       </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {!hasSearched && (
             <div className="mt-6 p-6 border-dashed border-2 border-muted-foreground/30 rounded-lg text-center">
                <p className="text-muted-foreground">Enter a search term or select a specialty to find doctors.</p>
            </div>
          )}
        </CardContent>
      </Card>
      {selectedDoctorForBooking && (
        <Dialog open={isBookingDialogOpen} onOpenChange={setIsBookingDialogOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Book Appointment with {selectedDoctorForBooking.name}</DialogTitle>
              <DialogDescription>
                Select a date and time for your appointment.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border self-center"
                disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))} // Disable past dates
              />
              {selectedDate && (
                <div>
                  <h4 className="font-medium text-sm mb-2">Available Times for {format(selectedDate, "PPP")}:</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {mockTimeSlots.map(time => (
                      <Button 
                        key={time} 
                        variant={selectedTime === time ? "default" : "outline"}
                        onClick={() => setSelectedTime(time)}
                        className="text-xs h-auto py-2"
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsBookingDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleConfirmBooking} disabled={!selectedDate || !selectedTime}>Confirm Booking</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
