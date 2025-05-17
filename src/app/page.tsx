
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Stethoscope, MonitorPlay, Thermometer, Leaf, ClipboardCheck, Brain, Dumbbell, Bot, Rocket, LogIn, UserPlus } from 'lucide-react';

const features = [
  { name: 'Preconsultation', href: '/preconsultation', icon: Stethoscope, description: 'Prepare for your doctor visit.' },
  { name: 'Find a Doctor', href: '/find-a-doctor', icon: MonitorPlay, description: 'Locate specialists near you.' },
  { name: 'Symptom Check', href: '/symptom-check', icon: Thermometer, description: 'Understand your symptoms.' },
  { name: 'Well Being', href: '/well-being', icon: Leaf, description: 'Track your wellness goals.' },
  { name: 'Check a Report', href: '/check-a-report', icon: ClipboardCheck, description: 'Access your medical reports.' },
  { name: 'Report Analysis', href: '/report-analysis', icon: Brain, description: 'Get AI insights on reports.' },
  { name: 'Fitness Insights', href: '/fitness-insights', icon: Dumbbell, description: 'Analyze your fitness data.' },
  { name: 'AI Check', href: '/ai-check', icon: Bot, description: 'Get quick AI health checks.' },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col bg-background text-foreground">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 text-center">
          <Rocket className="h-16 w-16 text-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">
            Welcome to HealthWise AI
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto">
            Empowering Your Health Journey with Intelligent Tools and Virtual Consultations.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg w-full sm:w-auto">
              <Link href="/login">
                <LogIn className="mr-2 h-5 w-5" /> Get Started
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg w-full sm:w-auto">
              <Link href="/login?view=signup">
                <UserPlus className="mr-2 h-5 w-5" /> Register
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
            Our Core Features
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <Link href={feature.href} key={feature.name} passHref legacyBehavior>
                <a className="block group">
                  <Card className="h-full hover:shadow-xl transition-shadow duration-300 ease-in-out hover:border-primary/50">
                    <CardHeader className="items-center text-center">
                      <feature.icon className="h-12 w-12 text-primary mb-4 transition-transform duration-300 group-hover:scale-110" />
                      <CardTitle className="text-xl text-foreground group-hover:text-primary">{feature.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-muted-foreground text-sm">{feature.description}</p>
                    </CardContent>
                  </Card>
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} HealthWise AI. All rights reserved.</p>
          <p className="mt-1">Empowering Patients with Intelligent Health Management.</p>
        </div>
      </footer>
    </div>
  );
}
