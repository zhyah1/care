
'use client';

import { useEffect, useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LogIn, UserPlus, Shield, HospitalIcon, UserCog } from 'lucide-react';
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

const PLATFORM_SETTINGS_KEY = 'healthWisePlatformSettings';
const USERS_STORAGE_KEY = 'healthWiseUsers';
const SESSION_STORAGE_KEY = 'currentUserSession';

export default function LoginPage() {
  const router = useRouter();
  const [isPageLoading, setIsPageLoading] = useState(true); // For initial check if already logged in
  const { toast } = useToast();
  const [view, setView] = useState<'signIn' | 'signUp'>('signIn');

  // Form fields
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('patient');
  const [allowNewRegistrations, setAllowNewRegistrations] = useState(true);

  const updateRegistrationSetting = useCallback(() => {
    try {
      const storedSettings = localStorage.getItem(PLATFORM_SETTINGS_KEY);
      if (storedSettings) {
        const settings = JSON.parse(storedSettings);
        setAllowNewRegistrations(settings.allowNewRegistrations !== undefined ? settings.allowNewRegistrations : true);
      } else {
        setAllowNewRegistrations(true); // Default if no settings found
      }
    } catch (error) {
      console.error("Error reading registration setting from localStorage:", error);
      setAllowNewRegistrations(true); // Fallback to true on error
    }
  }, []);

  // Effect to check if user is already logged in on mount
  useEffect(() => {
    updateRegistrationSetting(); // Check registration setting

    try {
      const sessionString = localStorage.getItem(SESSION_STORAGE_KEY);
      if (sessionString) {
        const session = JSON.parse(sessionString);
        if (session && session.role) {
          // User is already logged in, redirect them
          let redirectPath = '/dashboard';
          switch (session.role) {
            case 'doctor': redirectPath = '/doctor-dashboard'; break;
            case 'hospital': redirectPath = '/hospital-dashboard'; break;
            case 'admin': redirectPath = '/admin-dashboard'; break;
          }
          router.replace(redirectPath); // Use replace to avoid login page in history
          return; // Skip setting page loading to false if redirecting
        }
      }
    } catch (error) {
      console.error("Error reading session from localStorage on login page:", error);
      // Potentially clear corrupted session data if needed
      // localStorage.removeItem(SESSION_STORAGE_KEY);
    }
    setIsPageLoading(false); // Only set if not redirecting

    // Listener for platform settings changes (e.g., allowNewRegistrations)
    const handleSettingsUpdate = () => updateRegistrationSetting();
    window.addEventListener('settingsChange', handleSettingsUpdate);
    // Also listen to 'storage' event for cross-tab updates of platform settings
    const handleStorageEvent = (event: StorageEvent) => {
      if (event.key === PLATFORM_SETTINGS_KEY) {
        handleSettingsUpdate();
      }
    };
    window.addEventListener('storage', handleStorageEvent);

    return () => {
      window.removeEventListener('settingsChange', handleSettingsUpdate);
      window.removeEventListener('storage', handleStorageEvent);
    };
  }, [router, updateRegistrationSetting]);


  const getStoredUsers = (): StoredUser[] => {
    try {
      const usersString = localStorage.getItem(USERS_STORAGE_KEY);
      return usersString ? JSON.parse(usersString) : [];
    } catch (error) {
      console.error("Error reading users from localStorage:", error);
      return []; // Return empty array on error
    }
  };

  const saveStoredUsers = (users: StoredUser[]) => {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    } catch (error) {
      console.error("Error saving users to localStorage:", error);
      toast({ variant: "destructive", title: "Storage Error", description: "Could not save user data." });
    }
  };

  const performLoginNavigation = (user: StoredUser, useReplace: boolean = false) => {
    const session = { username: user.username, role: user.role, fullName: user.fullName };
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
      window.dispatchEvent(new CustomEvent('authChange')); // Crucial for layout update
      toast({ title: `Signed In (${user.role})`, description: `Welcome back, ${user.fullName || user.username}!` });

      let redirectPath = '/dashboard';
      switch (user.role) {
        case 'doctor': redirectPath = '/doctor-dashboard'; break;
        case 'hospital': redirectPath = '/hospital-dashboard'; break;
        case 'admin': redirectPath = '/admin-dashboard'; break;
      }

      if (useReplace) {
        router.replace(redirectPath);
      } else {
        router.push(redirectPath);
      }
    } catch (error) {
      console.error("Error during login navigation or localStorage set:", error);
      toast({ variant: "destructive", title: "Login Error", description: "Could not establish session." });
    }
  };

  const handleSignIn = () => {
    if (!username || !password) {
      toast({ variant: "destructive", title: "Missing Fields", description: "Please enter username and password." });
      return;
    }
    const storedUsers = getStoredUsers();
    const user = storedUsers.find(u => u.username === username);

    // SIMULATED password check
    if (user && user.passwordHash === `mockHash_${password}`) {
      performLoginNavigation(user, true); // Use replace for main sign-in
    } else {
      toast({ variant: "destructive", title: "Login Failed", description: "Invalid username or password." });
    }
  };

  const handleSignUp = () => {
    if (!allowNewRegistrations) {
      toast({ variant: "destructive", title: "Registrations Disabled", description: "New user registrations are currently not allowed." });
      return;
    }
    if (!username || !password || !confirmPassword || !fullName || !email || !selectedRole) {
      toast({ variant: "destructive", title: "Missing Fields", description: "Please fill all fields for registration." });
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
      passwordHash: `mockHash_${password}`, // SIMULATED password storage
      role: selectedRole,
      fullName,
      email
    };
    saveStoredUsers([...storedUsers, newUser]);
    toast({ title: "Sign Up Successful!", description: "You can now sign in with your new account." });
    performLoginNavigation(newUser, true); // Use replace for navigation after sign-up
  };

  const simulateLogin = (role: UserRole, simulatedUsername: string, simulatedFullName?: string) => {
    const mockUser: StoredUser = {
      username: simulatedUsername,
      passwordHash: 'mockPassword', // Not used for direct validation here for this quick button
      role: role,
      fullName: simulatedFullName || simulatedUsername,
      email: `${simulatedUsername.toLowerCase().replace(/\s+/g, '.')}@example.com`
    };
    
    // Ensure this mock user exists for consistency, or add them
    const storedUsers = getStoredUsers();
    const existingUser = storedUsers.find(u => u.username === mockUser.username && u.role === mockUser.role);
    if (!existingUser) {
      // For this simulation, we might want to auto-register them if they don't exist
      // to make the button always work for testing.
      // Or, assume they are pre-registered. For simplicity, let's add them if not present.
      saveStoredUsers([...storedUsers, { ...mockUser, passwordHash: `mockHash_password` }]); // Add with a mock hash
    }
    
    performLoginNavigation(mockUser); // Use push for these simulated convenience logins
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

  if (isPageLoading) {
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
            {view === 'signIn' ? 'Sign in to your account' : 'Create your HealthWise AI account'}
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
            allowNewRegistrations ? (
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
                      {/* Hospital and Admin roles typically wouldn't self-register like this */}
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={handleSignUp} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-6">
                  <UserPlus className="mr-2 h-5 w-5" /> Register
                </Button>
              </>
            ) : (
              <p className="text-center text-muted-foreground">New user registrations are currently disabled by the administrator.</p>
            )
          )}

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or try a simulated role
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <Button
              onClick={() => simulateLogin('doctor', 'dr_simulate', 'Dr. Simulate')}
              variant="outline"
              className="w-full text-base py-5"
            >
              <Shield className="mr-2 h-5 w-5" /> Sign in as Doctor (Simulated)
            </Button>
            <Button
              onClick={() => simulateLogin('hospital', 'city_hospital_admin', 'City Hospital Admin')}
              variant="outline"
              className="w-full text-base py-5"
            >
              <HospitalIcon className="mr-2 h-5 w-5" /> Sign in as Hospital (Simulated)
            </Button>
            <Button
              onClick={() => simulateLogin('admin', 'platform_admin', 'Platform Admin')}
              variant="outline"
              className="w-full text-base py-5"
            >
              <UserCog className="mr-2 h-5 w-5" /> Sign in as Admin (Simulated)
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-center">
          {allowNewRegistrations && (
            <Button variant="link" onClick={toggleView}>
              {view === 'signIn' ? "Don't have an account? Register" : "Already have an account? Sign In"}
            </Button>
          )}
          <p className="mt-4 text-center text-xs text-muted-foreground">
            This is a simulated login/signup system using localStorage.
          </p>
        </CardFooter>
      </Card>
      <footer className="absolute bottom-4 text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} HealthWise AI
      </footer>
    </div>
  );
}
