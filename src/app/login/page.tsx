
'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LogIn, UserPlus, Shield, HospitalIcon, UserCog } from 'lucide-react'; // Added HospitalIcon, UserCog
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type UserRole = 'patient' | 'doctor' | 'hospital' | 'admin';

interface StoredUser {
  username: string;
  passwordHash: string; // In a real app, this would be a securely hashed password
  role: UserRole;
  fullName?: string;
  email?: string;
}

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true); // Start as true to check auth status
  const { toast } = useToast();
  const [view, setView] = useState<'signIn' | 'signUp'>('signIn');

  // Form states
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('patient');

  useEffect(() => {
    // Check if already logged in
    try {
      const sessionString = localStorage.getItem('currentUserSession');
      if (sessionString) {
        const session = JSON.parse(sessionString);
        if (session && session.role) {
          // User is already logged in, redirect to their dashboard
          switch (session.role) {
            case 'patient':
              router.push('/dashboard');
              break;
            case 'doctor':
              router.push('/doctor-dashboard');
              break;
            case 'hospital':
              router.push('/hospital-dashboard');
              break;
            case 'admin':
              router.push('/admin-dashboard');
              break;
            default:
              router.push('/dashboard'); // Fallback to patient dashboard
          }
          return; // Skip setting isLoading to false
        }
      }
    } catch (error) {
      console.error("Error reading session from localStorage:", error);
      // Proceed to show login form if localStorage access fails
    }
    setIsLoading(false); // Only set to false if not redirected
  }, [router]);

  const getStoredUsers = (): StoredUser[] => {
    try {
      const usersString = localStorage.getItem('healthWiseUsers');
      return usersString ? JSON.parse(usersString) : [];
    } catch (error) {
      console.error("Error reading users from localStorage:", error);
      return [];
    }
  };

  const saveStoredUsers = (users: StoredUser[]) => {
    try {
      localStorage.setItem('healthWiseUsers', JSON.stringify(users));
    } catch (error) {
      console.error("Error saving users to localStorage:", error);
      toast({ variant: "destructive", title: "Storage Error", description: "Could not save user data." });
    }
  };

  const simulateLogin = (role: UserRole, simulatedUsername: string) => {
    try {
      const session = { username: simulatedUsername, role: role };
      localStorage.setItem('currentUserSession', JSON.stringify(session));
      window.dispatchEvent(new CustomEvent('authChange'));
      toast({ title: `Signed In (${role.charAt(0).toUpperCase() + role.slice(1)})`, description: `Welcome, ${simulatedUsername}!` });
      switch (role) {
        case 'doctor': router.push('/doctor-dashboard'); break;
        case 'hospital': router.push('/hospital-dashboard'); break;
        case 'admin': router.push('/admin-dashboard'); break;
        default: router.push('/dashboard');
      }
    } catch (error) {
      console.error(`Error during ${role} login:`, error);
      toast({ variant: "destructive", title: "Login Error", description: "An unexpected error occurred." });
    }
  };


  const handleSignIn = () => {
    if (!username || !password) {
      toast({ variant: "destructive", title: "Missing Fields", description: "Please enter username and password." });
      return;
    }
    const storedUsers = getStoredUsers();
    const user = storedUsers.find(u => u.username === username);

    // In a real app, compare hashed passwords. Here, we simulate by just checking if password is not empty.
    if (user && password) { // Simplified check
      const session = { username: user.username, role: user.role, fullName: user.fullName };
      localStorage.setItem('currentUserSession', JSON.stringify(session));
      window.dispatchEvent(new CustomEvent('authChange'));
      toast({ title: `Signed In (${user.role})`, description: `Welcome back, ${user.fullName || user.username}!` });
      switch (user.role) {
        case 'patient': router.push('/dashboard'); break;
        case 'doctor': router.push('/doctor-dashboard'); break;
        // Hospital and Admin roles typically wouldn't sign in via this general form
        default: router.push('/dashboard');
      }
    } else {
      toast({ variant: "destructive", title: "Login Failed", description: "Invalid username or password." });
    }
  };

  const handleSignUp = () => {
    if (!username || !password || !confirmPassword || !fullName || !email || !selectedRole) {
      toast({ variant: "destructive", title: "Missing Fields", description: "Please fill all fields." });
      return;
    }
    if (password !== confirmPassword) {
      toast({ variant: "destructive", title: "Password Mismatch", description: "Passwords do not match." });
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      toast({ variant: "destructive", title: "Invalid Email", description: "Please enter a valid email address." });
      return;
    }

    const storedUsers = getStoredUsers();
    if (storedUsers.some(u => u.username === username)) {
      toast({ variant: "destructive", title: "Sign Up Failed", description: "Username already taken." });
      return;
    }

    const newUser: StoredUser = {
      username,
      passwordHash: `mockHash_${password}`, // Simulate hashing
      role: selectedRole,
      fullName,
      email
    };
    saveStoredUsers([...storedUsers, newUser]);

    // Simulate automatic login after sign up
    const session = { username: newUser.username, role: newUser.role, fullName: newUser.fullName };
    localStorage.setItem('currentUserSession', JSON.stringify(session));
    window.dispatchEvent(new CustomEvent('authChange'));
    toast({ title: `Sign Up Successful (${selectedRole})`, description: `Welcome, ${fullName}! Your account has been created.` });
    
    switch (selectedRole) {
      case 'patient': router.push('/dashboard'); break;
      case 'doctor': router.push('/doctor-dashboard'); break;
      default: router.push('/dashboard');
    }
  };

  const toggleView = () => {
    setView(view === 'signIn' ? 'signUp' : 'signIn');
    setUsername('');
    setPassword('');
    setConfirmPassword('');
    setFullName('');
    setEmail('');
    setSelectedRole('patient');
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
            {view === 'signIn' ? 'Sign in to your account' : 'Create your account'}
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
              <Button onClick={handleSignIn} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-6">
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
              <div>
                <Label htmlFor="role-signup">Select Role</Label>
                <Select value={selectedRole} onValueChange={(value) => setSelectedRole(value as UserRole)}>
                  <SelectTrigger id="role-signup">
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="patient">Patient</SelectItem>
                    <SelectItem value="doctor">Doctor</SelectItem>
                    {/* Hospital and Admin roles are typically assigned, not self-selected */}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleSignUp} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-6">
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
          <div className="space-y-2">
            <Button
              onClick={() => simulateLogin('doctor', 'Dr. Simulate')}
              variant="outline"
              className="w-full text-lg py-6"
            >
              <Shield className="mr-2 h-5 w-5" /> Sign in as Doctor (Simulated)
            </Button>
            <Button
              onClick={() => simulateLogin('hospital', 'City Hospital Admin')}
              variant="outline"
              className="w-full text-lg py-6"
            >
              <HospitalIcon className="mr-2 h-5 w-5" /> Sign in as Hospital (Simulated)
            </Button>
            <Button
              onClick={() => simulateLogin('admin', 'Platform Admin')}
              variant="outline"
              className="w-full text-lg py-6"
            >
              <UserCog className="mr-2 h-5 w-5" /> Sign in as Admin (Simulated)
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-center">
          <Button variant="link" onClick={toggleView}>
            {view === 'signIn' ? "Don't have an account? Register" : "Already have an account? Sign In"}
          </Button>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            This is a simulated login/signup system.
          </p>
        </CardFooter>
      </Card>
      <footer className="absolute bottom-4 text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} HealthWise AI
      </footer>
    </div>
  );
}

