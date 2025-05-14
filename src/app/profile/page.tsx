import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, ListChecks, Activity, Users, ShieldAlert, Pill, Syringe, FileText } from 'lucide-react';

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
                      <Users className="h-4 w-4 text-muted-foreground group-hover:text-accent-foreground/80 lg:hidden" /> {/* Placeholder forChevronRight */}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Placeholder for other sections like Family History, Lifestyle */}
        <Card className="lg:col-span-3 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Users className="h-6 w-6 text-primary" /> 
                Additional Information
            </CardTitle>
             <CardDescription>Lifestyle, family history, and other relevant health factors.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Details for Lifestyle, Family History, etc. would go here. These sections can be expanded with forms and structured data entry.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
