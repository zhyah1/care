
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  User, 
  ListChecks, 
  Activity, 
  ShieldAlert, 
  Pill, 
  Syringe, 
  ClipboardList, 
  Network,
  ChevronRight,
  MapPin as LocationIcon // Renamed to avoid conflict if MapPin is used elsewhere
} from 'lucide-react';

// Mock data for demonstration
const patientData = {
  name: 'Jane Doe',
  dob: '1985-07-22',
  email: 'jane.doe@example.com',
  phone: '(555) 123-4567',
  sexGender: 'Female',
  location: '123 Health St, Wellness City, HC 12345', // Added location
};

const healthRecordSections = [
  { name: 'Allergies', href: '/profile/allergies', icon: ShieldAlert, description: 'Manage known allergies' },
  { name: 'Medical Conditions', href: '/profile/conditions', icon: Activity, description: 'Track current and past conditions' },
  { name: 'Medications', href: '/profile/medications', icon: Pill, description: 'List of prescribed medications' },
  { name: 'Vaccinations', href: '/profile/vaccinations', icon: Syringe, description: 'View vaccination history' },
];

const healthHabitsSections = [
  { name: 'Lifestyle Habits', href: '/profile/lifestyle-habits', icon: ClipboardList, description: 'Manage tobacco, alcohol, and drug usage information.' },
  { name: 'Fitness Habits', href: '/profile/fitness-habits', icon: Activity, description: 'Track exercise, sleep, and nutrition details.' },
  { name: 'Family History', href: '/profile/family-history', icon: Network, description: 'Record family medical history and hereditary conditions.' },
];


export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground">Patient Profile</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-6 w-6 text-primary" />
              Personal Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p><strong>Name:</strong> {patientData.name}</p>
            <p><strong>Date of Birth:</strong> {patientData.dob}</p>
            <p><strong>Sex/Gender:</strong> {patientData.sexGender}</p>
            <p><strong>Email:</strong> {patientData.email}</p>
            <p><strong>Phone:</strong> {patientData.phone}</p>
            <p className="flex items-start">
              <strong className="mr-1">Location:</strong> 
              <span className="flex-1">{patientData.location}</span>
            </p>
            <Button variant="outline" size="sm" className="mt-4">
              Edit Details
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ListChecks className="h-6 w-6 text-primary" />
              Health Records
            </CardTitle>
            <CardDescription>Access and manage your detailed health information.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Part 1: Links to medical sub-pages */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Medical Information</h3>
              <ul className="space-y-3">
                {healthRecordSections.map((section) => (
                  <li key={section.name}>
                    <Link href={section.href} passHref legacyBehavior>
                      <a className="flex items-center justify-between p-3 rounded-md hover:bg-accent/10 transition-colors group border">
                        <div className="flex items-center gap-3">
                          <section.icon className="h-5 w-5 text-accent group-hover:text-accent-foreground" />
                          <div>
                            <span className="font-medium text-foreground group-hover:text-accent-foreground">{section.name}</span>
                            <p className="text-sm text-muted-foreground group-hover:text-accent-foreground/80">{section.description}</p>
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-accent-foreground/80"/>
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <Separator className="my-4" />

            {/* Part 2: Health Habits & Family History Links */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Additional Health Information</h3>
               <ul className="space-y-3">
                {healthHabitsSections.map((section) => (
                  <li key={section.name}>
                    <Link href={section.href} passHref legacyBehavior>
                      <a className="flex items-center justify-between p-3 rounded-md hover:bg-accent/10 transition-colors group border">
                        <div className="flex items-center gap-3">
                          <section.icon className="h-5 w-5 text-accent group-hover:text-accent-foreground" />
                          <div>
                            <span className="font-medium text-foreground group-hover:text-accent-foreground">{section.name}</span>
                            <p className="text-sm text-muted-foreground group-hover:text-accent-foreground/80">{section.description}</p>
                          </div>
                        </div>
                         <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-accent-foreground/80"/>
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
