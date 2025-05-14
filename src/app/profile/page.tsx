
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  User, 
  ListChecks, 
  Activity, 
  ShieldAlert, 
  Pill, 
  Syringe, 
  ClipboardList, 
  Dumbbell, 
  BedDouble, 
  Apple, 
  Cigarette, 
  Wine, 
  Network 
} from 'lucide-react';

// Mock data for demonstration
const patientData = {
  name: 'Jane Doe',
  dob: '1985-07-22',
  email: 'jane.doe@example.com',
  phone: '(555) 123-4567',
};

const healthRecordSections = [
  { name: 'Allergies', href: '/profile/allergies', icon: ShieldAlert, description: 'Manage known allergies' },
  { name: 'Medical Conditions', href: '/profile/conditions', icon: Activity, description: 'Track current and past conditions' },
  { name: 'Medications', href: '/profile/medications', icon: Pill, description: 'List of prescribed medications' },
  { name: 'Vaccinations', href: '/profile/vaccinations', icon: Syringe, description: 'View vaccination history' },
  // { name: 'Lab Results', href: '/profile/labs', icon: FileText, description: 'Access lab reports' },
  // { name: 'Documents', href: '/profile/documents', icon: FileText, description: 'Upload and view medical documents' },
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
            <p><strong>Email:</strong> {patientData.email}</p>
            <p><strong>Phone:</strong> {patientData.phone}</p>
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
          <CardContent>
            <ul className="space-y-3">
              {healthRecordSections.map((section) => (
                <li key={section.name}>
                  <Link href={section.href} passHref legacyBehavior>
                    <a className="flex items-center justify-between p-3 rounded-md hover:bg-accent/10 transition-colors group">
                      <div className="flex items-center gap-3">
                        <section.icon className="h-5 w-5 text-accent group-hover:text-accent-foreground" />
                        <div>
                          <span className="font-medium text-foreground group-hover:text-accent-foreground">{section.name}</span>
                          <p className="text-sm text-muted-foreground group-hover:text-accent-foreground/80">{section.description}</p>
                        </div>
                      </div>
                      {/* Using a generic icon that implies navigation, as ChevronRight might not be directly available */}
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-muted-foreground group-hover:text-accent-foreground/80"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="h-6 w-6 text-primary" />
              Health Habits: Lifestyle
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-foreground mb-1 flex items-center gap-2">
                <Cigarette className="h-5 w-5 text-muted-foreground" />
                Tobacco
              </h4>
              <p className="text-sm text-muted-foreground">
                Includes cigarettes, vaping, and chewing. 
                {/* Placeholder for form/data display */}
                <span className="block mt-1 italic">Status: Not Recorded</span>
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1 flex items-center gap-2">
                <Wine className="h-5 w-5 text-muted-foreground" />
                Alcohol/Drug Usage
              </h4>
              <p className="text-sm text-muted-foreground">
                Details about alcohol or recreational drug use.
                {/* Placeholder for form/data display */}
                <span className="block mt-1 italic">Status: Not Recorded</span>
              </p>
            </div>
             <Button variant="outline" size="sm" className="mt-2">
              Update Lifestyle Habits
            </Button>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-2 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-6 w-6 text-primary" />
              Health Habits: Fitness
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <h4 className="font-semibold text-foreground mb-1 flex items-center gap-2">
                  <Dumbbell className="h-5 w-5 text-muted-foreground" />
                  Exercise
                </h4>
                <p className="text-sm text-muted-foreground italic">Not Recorded</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1 flex items-center gap-2">
                  <BedDouble className="h-5 w-5 text-muted-foreground" />
                  Sleep
                </h4>
                <p className="text-sm text-muted-foreground italic">Not Recorded</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1 flex items-center gap-2">
                  <Apple className="h-5 w-5 text-muted-foreground" />
                  Nutrition
                </h4>
                <p className="text-sm text-muted-foreground italic">Not Recorded</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="mt-4">
              Update Fitness Habits
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Network className="h-6 w-6 text-primary" />
              Family History
            </CardTitle>
            <CardDescription>
              Family History is the most effective way to understand your health potential starting point. No pressure. Answer what you can - or what you want to.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <p className="font-medium text-foreground mb-2">Is your father living?</p>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">Yes</Button>
                <Button variant="outline" size="sm">No</Button>
                <Button variant="outline" size="sm">Unsure</Button>
              </div>
            </div>
            <div>
              <p className="font-medium text-foreground mb-2">Is your mother living?</p>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">Yes</Button>
                <Button variant="outline" size="sm">No</Button>
                <Button variant="outline" size="sm">Unsure</Button>
              </div>
            </div>
            <div>
              <p className="font-medium text-foreground mb-2 leading-relaxed">
                Has anyone in your immediate or extended family (parents, grandparents, siblings, aunts, or uncles) been diagnosed with a neurodegenerative disorder such as Alzheimer’s, Lewy Body Dementia, Parkinson's Disease, Frontotemporal Dementia, or ALS?
              </p>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">Yes</Button>
                <Button variant="outline" size="sm">No</Button>
                <Button variant="outline" size="sm">Unsure</Button>
              </div>
            </div>
             <Button variant="outline" size="sm" className="mt-2">
              Update Family History
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
