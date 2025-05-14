
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Heart, Brain, Bone, Baby, Stethoscope, Users, Star, HelpingHand, CircleHelp, Ear } from "lucide-react"; // Added HelpingHand, CircleHelp, Ear
import Image from 'next/image';
import type { LucideIcon } from 'lucide-react';

interface Specialist {
  name: string;
  icon: LucideIcon;
}

interface DoctorProfile {
  id: string;
  name: string;
  specialty: string;
  location: string; // e.g., "City Hospital, 2km away"
  rating: number; 
  imageUrl: string;
  availability: string;
}

const specialists: Specialist[] = [
  { name: "Cardiology", icon: Heart },
  { name: "Neurology", icon: Brain },
  { name: "Orthopedics", icon: Bone },
  { name: "Pediatrics", icon: Baby },
  { name: "General Practice", icon: Stethoscope },
  { name: "Dermatology", icon: Users }, 
  { name: "Gynecology & Obstetrics", icon: HelpingHand },
  { name: "Gastroenterology", icon: CircleHelp },
  { name: "ENT", icon: Ear },
];

const allDoctors: DoctorProfile[] = [
  { id: "1", name: "Dr. Emily Carter", specialty: "Cardiology", location: "Heartbeat Clinic, 3km away", rating: 4.8, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Wed, Fri" },
  { id: "2", name: "Dr. Benjamin Lee", specialty: "Neurology", location: "MindWell Institute, 5km away", rating: 4.5, imageUrl: "https://placehold.co/100x100.png", availability: "Tue, Thu" },
  { id: "3", name: "Dr. Sarah Green", specialty: "Orthopedics", location: "Joint & Bone Center, 1.5km away", rating: 4.9, imageUrl: "https://placehold.co/100x100.png", availability: "Mon - Fri" },
  { id: "4", name: "Dr. Kevin Mitchell", specialty: "Pediatrics", location: "KidsCare Hospital, 7km away", rating: 4.7, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Tue, Thu" },
  { id: "5", name: "Dr. Olivia White", specialty: "General Practice", location: "Community Health Hub, 4km away", rating: 4.6, imageUrl: "https://placehold.co/100x100.png", availability: "Wed, Fri" },
  { id: "6", name: "Dr. John Davis", specialty: "Dermatology", location: "SkinFirst Clinic, 6km away", rating: 4.4, imageUrl: "https://placehold.co/100x100.png", availability: "Tue, Wed, Fri" },
  { id: "7", name: "Dr. Anya Sharma", specialty: "Cardiology", location: "City General Hospital - Cardiac Unit, 8km away", rating: 4.3, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Thu" },
  { id: "8", name: "Dr. Michael Brown", specialty: "General Practice", location: "Downtown Medical, 2.5km away", rating: 4.9, imageUrl: "https://placehold.co/100x100.png", availability: "Tue, Fri" },
  { id: "9", name: "Dr. Jessica Chen", specialty: "Gynecology & Obstetrics", location: "Women's Wellness Center, 4.2km away", rating: 4.7, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Wed, Thu" },
  { id: "10", name: "Dr. Laura Wilson", specialty: "Gynecology & Obstetrics", location: "Family Birth Place, 6.8km away", rating: 4.6, imageUrl: "https://placehold.co/100x100.png", availability: "Tue, Fri" },
  { id: "11", name: "Dr. David Kim", specialty: "Gastroenterology", location: "Digestive Health Institute, 3.5km away", rating: 4.5, imageUrl: "https://placehold.co/100x100.png", availability: "Mon, Thu" },
  { id: "12", name: "Dr. Robert Harris", specialty: "Gastroenterology", location: "City General - GI Unit, 8km away", rating: 4.3, imageUrl: "https://placehold.co/100x100.png", availability: "Tue, Wed, Fri" },
  { id: "13", name: "Dr. Linda Martinez", specialty: "ENT", location: "Sound & Sinus Clinic, 5.1km away", rating: 4.8, imageUrl: "https://placehold.co/100x100.png", availability: "Mon - Fri" },
  { id: "14", name: "Dr. James Rodriguez", specialty: "ENT", location: "Head & Neck Associates, 2.9km away", rating: 4.6, imageUrl: "https://placehold.co/100x100.png", availability: "Tue, Thu" },
];

export default function FindADoctorPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);
  const [filteredDoctors, setFilteredDoctors] = useState<DoctorProfile[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSpecialtySelect = (specialtyName: string) => {
    setSelectedSpecialty(specialtyName);
    setSearchTerm(specialtyName); // Pre-fill search term
    // Optionally, trigger search immediately: performSearch(specialtyName, specialtyName);
  };

  const performSearch = (currentSearchTerm: string, currentSpecialty: string | null) => {
    setHasSearched(true);
    let results = allDoctors;

    if (currentSpecialty) {
      results = results.filter(doctor => doctor.specialty.toLowerCase() === currentSpecialty.toLowerCase());
    }

    if (currentSearchTerm && currentSearchTerm !== currentSpecialty) { // Avoid double filtering if specialty is also the search term
        results = results.filter(doctor =>
        doctor.name.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
        doctor.location.toLowerCase().includes(currentSearchTerm.toLowerCase())
      );
    } else if (currentSearchTerm && !currentSpecialty) { // if no specialty selected, search by term across all fields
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

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-center text-center">
        <Users className="h-12 w-12 text-primary mb-4" />
        <h1 className="text-4xl font-bold text-foreground">Find Your Doctor</h1>
        <p className="text-muted-foreground max-w-xl mt-2">
          Search for healthcare professionals by name, specialty, or location, or choose a specialty below to get started. We'll help you find care within a 10km vicinity.
        </p>
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Choose a Specialty</CardTitle>
          <CardDescription>Click on a specialty to quickly find doctors in that field.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"> {/* Adjusted grid for more items */}
          {specialists.map((specialist) => (
            <Button 
              key={specialist.name} 
              variant="outline" 
              className="h-auto py-4 flex flex-col items-center gap-2 text-center hover:bg-accent/10 whitespace-normal" // Added whitespace-normal
              onClick={() => handleSpecialtySelect(specialist.name)}
            >
              <specialist.icon className="h-10 w-10 text-primary mb-1" />
              <span className="text-sm font-medium">{specialist.name}</span>
            </Button>
          ))}
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Search Professionals</CardTitle>
          <CardDescription>Enter doctor's name, specialty, or part of their location.</CardDescription>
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
                    setSelectedSpecialty(null); // Clear specialty if search term changes from it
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
              <h3 className="text-xl font-semibold text-foreground">
                Search Results {selectedSpecialty ? `for ${selectedSpecialty}` : (searchTerm ? `for "${searchTerm}"` : "")}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDoctors.map((doctor) => (
                  <Card key={doctor.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    <div className="relative h-40 w-full bg-muted">
                       <Image 
                        src={doctor.imageUrl} 
                        alt={`Photo of ${doctor.name}`} 
                        layout="fill" 
                        objectFit="cover" 
                        data-ai-hint="doctor portrait"
                        />
                    </div>
                    <CardContent className="p-4 space-y-2">
                      <CardTitle className="text-lg">{doctor.name}</CardTitle>
                      <p className="text-sm text-primary font-medium">{doctor.specialty}</p>
                      <p className="text-xs text-muted-foreground">{doctor.location}</p>
                      <div className="flex items-center gap-1 text-sm text-amber-500">
                        <Star className="h-4 w-4 fill-amber-500" /> 
                        <span>{doctor.rating.toFixed(1)}</span>
                      </div>
                       <p className="text-xs text-muted-foreground">Availability: {doctor.availability}</p>
                      <Button variant="outline" size="sm" className="w-full mt-2">View Profile</Button>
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
    </div>
  );
}
