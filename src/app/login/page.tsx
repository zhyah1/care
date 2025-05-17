
'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LogIn, UserPlus, Shield } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const [view, setView] = useState<'signIn' | 'signUp'>('signIn');

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    // Check if already logged in (simulated)
    try {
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
    } catch (error) {
      console.error("Error accessing localStorage:", error);
      setIsLoading(false); // Proceed to show login form if localStorage fails
    }
  }, [router]);

  const handlePatientSignIn = () => {
    if (!username || !password) {
      toast({ variant: "destructive", title: "Missing Fields", description: "Please enter username and password." });
      return;
    }
    try {
      const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      // In a real app, passwords would be hashed and compared securely.
      // For this simulation, we just check if the username exists.
      // A more complex simulation might store user objects with hashed passwords.
      const userExists = storedUsers.some((user: string | {username: string}) => 
        typeof user === 'string' ? user === username : user.username === username
      );

      if (userExists) { // Simplified check: doesn't actually check password
        localStorage.setItem('userRole', 'patient');
        window.dispatchEvent(new CustomEvent('authChange')); // Notify layout
        toast({ title: "Signed In (Patient)", description: `Welcome back, ${username}!` });
        router.push('/dashboard');
      } else {
        toast({ variant: "destructive", title: "Login Failed", description: "Invalid username or password." });
      }
    } catch (error) {
      console.error("Error during sign in:", error);
      toast({ variant: "destructive", title: "Login Error", description: "An unexpected error occurred." });
    }
  };

  const handlePatientSignUp = () => {
    if (!username || !password || !confirmPassword || !fullName || !email) {
      toast({ variant: "destructive", title: "Missing Fields", description: "Please fill all fields." });
      return;
    }
    if (password !== confirmPassword) {
      toast({ variant: "destructive", title: "Password Mismatch", description: "Passwords do not match." });
      return;
    }
    // Basic email validation
    if (!/\S+@\S+\.\S+/.test(email)) {
      toast({ variant: "destructive", title: "Invalid Email", description: "Please enter a valid email address." });
      return;
    }

    try {
      let storedUsers : Array<string | {username: string, fullName?: string, email?: string}> = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const usernameExists = storedUsers.some(user => 
        typeof user === 'string' ? user === username : user.username === username
      );

      if (usernameExists) {
        toast({ variant: "destructive", title: "Sign Up Failed", description: "Username already taken." });
        return;
      }
      // Store new user (could be an object with more details in a real app)
      // For this simulation, just storing the username is enough for the login check
      // but we could store the object if needed for other features:
      // storedUsers.push({ username, fullName, email }); 
      storedUsers.push(username); // Keeping it simple for now
      localStorage.setItem('registeredUsers', JSON.stringify(storedUsers));
      
      // Simulate automatic login after sign up
      localStorage.setItem('userRole', 'patient');
      window.dispatchEvent(new CustomEvent('authChange')); // Notify layout
      toast({ title: "Sign Up Successful (Patient)", description: `Welcome, ${fullName}! Your account has been created.` });
      router.push('/dashboard');
    } catch (error) {
      console.error("Error during sign up:", error);
      toast({ variant: "destructive", title: "Sign Up Error", description: "An unexpected error occurred." });
    }
  };


  const handleDoctorLogin = () => {
    try {
      localStorage.setItem('userRole', 'doctor');
      window.dispatchEvent(new CustomEvent('authChange')); // Notify layout
      toast({ title: "Signed In (Doctor)", description: "Welcome, Doctor!" });
      router.push('/doctor-dashboard');
    } catch (error) {
      console.error("Error during doctor login:", error);
      toast({ variant: "destructive", title: "Login Error", description: "An unexpected error occurred." });
    }
  };

  const toggleView = () => {
    setView(view === 'signIn' ? 'signUp' : 'signIn');
    setUsername('');
    setPassword('');
    setConfirmPassword('');
    setFullName('');
    setEmail('');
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
          <CardDescription>
            {view === 'signIn' ? 'Sign in to your patient account (Simulated)' : 'Create your patient account (Simulated)'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {view === 'signIn' ? (
            <>
              <div>
                <Label htmlFor="username-signin">Username</Label>
                <Input id="username-signin" type="text" placeholder="Enter your username" value={username} onChange={(e) => setUsername(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="password-signin">Password</Label>
                <Input id="password-signin" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              <Button onClick={handlePatientSignIn} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-6">
                <LogIn className="mr-2 h-5 w-5" /> Sign In
              </Button>
            </>
          ) : (
            <>
              <div>
                <Label htmlFor="fullName-signup">Full Name</Label>
                <Input id="fullName-signup" type="text" placeholder="Enter your full name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="email-signup">Email</Label>
                <Input id="email-signup" type="email" placeholder="Enter your email address" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="username-signup">Username</Label>
                <Input id="username-signup" type="text" placeholder="Choose a username" value={username} onChange={(e) => setUsername(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="password-signup">Password</Label>
                <Input id="password-signup" type="password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="confirm-password-signup">Confirm Password</Label>
                <Input id="confirm-password-signup" type="password" placeholder="Confirm your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
              </div>
              <Button onClick={handlePatientSignUp} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-6">
                <UserPlus className="mr-2 h-5 w-5" /> Register
              </Button>
            </>
          )}

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or
              </span>
            </div>
          </div>

          <Button
            onClick={handleDoctorLogin}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6"
          >
            <Shield className="mr-2 h-5 w-5" /> Sign in as Doctor (Simulated)
          </Button>
        </CardContent>
        <CardFooter className="flex flex-col items-center">
          <Button variant="link" onClick={toggleView}>
            {view === 'signIn' ? "Don't have a patient account? Register" : "Already have a patient account? Sign In"}
          </Button>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            This is a simulated login/signup. No actual authentication is performed.
          </p>
        </CardFooter>
      </Card>
      <footer className="absolute bottom-4 text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} HealthWise AI
      </footer>
    </div>
  );
}
