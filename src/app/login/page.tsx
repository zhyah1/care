
'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LogIn, UserPlus, AlertTriangle } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createClient } from '@/lib/supabase/client';

type UserRole = 'patient' | 'doctor';

function isSupabaseConfigured() {
  return process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
}

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [view, setView] = useState<'signIn' | 'signUp'>('signIn');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('patient');
  const [isLoading, setIsLoading] = useState(false);
  const supabaseConfigured = isSupabaseConfigured();

  useEffect(() => {
    if (searchParams.get('view') === 'signup') {
      setView('signUp');
    } else {
      setView('signIn');
    }
  }, [searchParams]);
  
  const handleAuthAction = (action: 'signIn' | 'signUp') => {
      if (!supabaseConfigured) {
      toast({
        variant: 'destructive',
        title: 'Supabase Not Configured',
        description: 'Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your .env.local file.',
      });
      setIsLoading(false);
      return false;
    }
    return true;
  }

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    if (!handleAuthAction('signUp')) return;

    if (password !== confirmPassword) {
      toast({ variant: 'destructive', title: 'Error', description: 'Passwords do not match.' });
      setIsLoading(false);
      return;
    }

    const supabase = createClient();
    // IMPORTANT: This client-side call only handles the auth sign-up.
    // For the user's full_name and role to be saved, you MUST set up a database trigger
    // on your Supabase backend. This trigger should run on new user creation (`auth.users`)
    // and insert a new row into your `public.profiles` table using the user's ID and the
    // metadata (full_name, role) passed in `options.data`.
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role: selectedRole,
        },
      },
    });

    if (error) {
      toast({ variant: 'destructive', title: 'Sign-up failed', description: error.message });
    } else {
      toast({ title: 'Success!', description: 'Please check your email for a confirmation link.' });
      setView('signIn');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setFullName('');
    }
    setIsLoading(false);
  };

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    if (!handleAuthAction('signIn')) return;
    
    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      toast({ variant: 'destructive', title: 'Sign-in failed', description: error.message });
    } else {
      toast({ title: 'Signed In', description: 'Welcome back!' });
      // The onAuthStateChange listener in layout.tsx will handle the redirect.
      router.refresh();
    }
    setIsLoading(false);
  };

  const toggleView = () => {
    setView(view === 'signIn' ? 'signUp' : 'signIn');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setFullName('');
    setSelectedRole('patient');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-primary">
            HealthWise AI
          </CardTitle>
          <CardDescription>
            {view === 'signIn' ? 'Sign in to your account' : 'Create your HealthWise AI account'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!supabaseConfigured && (
            <div className="mb-4 p-3 bg-destructive/10 border border-destructive/30 rounded-md text-destructive/80 text-sm flex items-start gap-2">
                <AlertTriangle className="h-5 w-5 mt-0.5 shrink-0"/>
                <div>
                    <h3 className="font-semibold">Action Required</h3>
                    <p>Supabase is not configured. Please add your credentials to the `.env.local` file to enable login and registration.</p>
                </div>
            </div>
          )}
          {view === 'signIn' ? (
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <Label htmlFor="email-signin">Email</Label>
                <Input id="email-signin" type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div>
                <Label htmlFor="password-signin">Password</Label>
                <Input id="password-signin" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <Button type="submit" disabled={isLoading || !supabaseConfigured} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-6">
                <LogIn className="mr-2 h-5 w-5" /> {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleSignUp} className="space-y-4">
              <div>
                <Label htmlFor="fullName-signup">Full Name</Label>
                <Input id="fullName-signup" type="text" placeholder="Enter your full name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
              </div>
              <div>
                <Label htmlFor="email-signup">Email</Label>
                <Input id="email-signup" type="email" placeholder="Enter your email address" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div>
                <Label htmlFor="password-signup">Password</Label>
                <Input id="password-signup" type="password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <div>
                <Label htmlFor="confirm-password-signup">Confirm Password</Label>
                <Input id="confirm-password-signup" type="password" placeholder="Confirm your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
              </div>
              <div>
                <Label htmlFor="role-signup">I am a...</Label>
                <Select value={selectedRole} onValueChange={(value) => setSelectedRole(value as UserRole)} required>
                  <SelectTrigger id="role-signup">
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="patient">Patient</SelectItem>
                    <SelectItem value="doctor">Doctor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" disabled={isLoading || !supabaseConfigured} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-6">
                <UserPlus className="mr-2 h-5 w-5" /> {isLoading ? 'Registering...' : 'Register'}
              </Button>
            </form>
          )}
        </CardContent>
        <CardFooter className="flex flex-col items-center">
          <Button variant="link" onClick={toggleView}>
            {view === 'signIn' ? "Don't have an account? Register" : "Already have an account? Sign In"}
          </Button>
        </CardFooter>
      </Card>
      <footer className="absolute bottom-4 text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} HealthWise AI
      </footer>
    </div>
  );
}
