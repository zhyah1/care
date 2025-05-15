
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LogIn } from 'lucide-react'; // Using a generic login icon
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const handleGoogleSignIn = () => {
    // In a real application, this would trigger the Firebase Google Sign-In flow.
    // For this prototype, we'll just navigate to the dashboard.
    console.log('Simulating Google Sign-In...');
    router.push('/dashboard');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-primary">
            HealthWise AI
          </CardTitle>
          <CardDescription>Sign in to access your health dashboard.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button 
            onClick={handleGoogleSignIn} 
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-6"
          >
            <LogIn className="mr-2 h-5 w-5" /> Sign in with Google
          </Button>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            By signing in, you agree to our (non-existent) Terms of Service and Privacy Policy.
          </p>
        </CardContent>
      </Card>
       <p className="mt-8 text-center text-sm text-muted-foreground">
        Don&apos;t have an account? Signing in with Google will create one for you.
      </p>
      <footer className="absolute bottom-4 text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} HealthWise AI
      </footer>
    </div>
  );
}
