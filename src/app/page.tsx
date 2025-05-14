import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-theme(spacing.14)-theme(spacing.12))] py-10"> {/* Adjust height considering header/padding */}
      <Card className="w-full max-w-2xl shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold tracking-tight text-primary">Welcome to HealthWise AI</CardTitle>
          <CardDescription className="text-xl text-muted-foreground pt-2">
            Your intelligent partner for proactive health management.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center space-y-6 p-8">
          <p className="text-center text-foreground/80">
            Navigate to your dashboard to view insights, manage your profile, or chat with our AI assistant.
          </p>
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-md">
            <Link href="/dashboard">
              Go to Dashboard <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <div className="text-sm text-muted-foreground">
            <p>For demonstration purposes, authentication is assumed.</p>
            <p>Explore features like Dashboard, Patient Profile, and AI Doctor Chat.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
