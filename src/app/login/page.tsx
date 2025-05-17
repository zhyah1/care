
'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { LogIn } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    if (role) {
      if (role === 'doctor') {
        router.push('/doctor-dashboard');
      } else {
        router.push('/dashboard');
      }
    } else {
      setIsLoading(false);
    }
  }, [router]);

  const handleLogin = (role: 'patient' | 'doctor') => {
    localStorage.setItem('userRole', role);
    toast({ title: "Signed In (Simulated)", description: `Welcome! You are signed in as a ${role}.` });
    if (role === 'doctor') {
      router.push('/doctor-dashboard');
    } else {
      router.push('/dashboard');
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-primary">
            HealthWise AI
          </CardTitle>
          <CardDescription>Sign in or create an account (Simulated).</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button 
            onClick={() => handleLogin('patient')} 
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-6"
          >
            <LogIn className="mr-2 h-5 w-5" /> Sign in as Patient (Simulated)
          </Button>
          <Button 
            onClick={() => handleLogin('doctor')} 
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6"
          >
            <LogIn className="mr-2 h-5 w-5" /> Sign in as Doctor (Simulated)
          </Button>
        </CardContent>
        <CardFooter>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            This is a simulated login. No actual authentication is performed.
          </p>
        </CardFooter>
      </Card>
      <footer className="absolute bottom-4 text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} HealthWise AI
      </footer>
    </div>
  );
}
