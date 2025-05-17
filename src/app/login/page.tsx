
'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LogIn, Smartphone, Mail } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { auth } from '@/lib/firebase/config';
import { 
  GoogleAuthProvider, 
  signInWithPopup,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  type ConfirmationResult
} from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

declare global {
  interface Window {
    recaptchaVerifier?: RecaptchaVerifier;
    confirmationResult?: ConfirmationResult;
  }
}


export default function LoginPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { toast } = useToast();
  
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      const role = localStorage.getItem('userRole');
      if (role === 'doctor') {
        router.push('/doctor-dashboard');
      } else {
        router.push('/dashboard'); // Default to patient dashboard
      }
    }
  }, [user, loading, router]);

  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier && auth) {
       window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': (response: any) => {
          // reCAPTCHA solved, allow signInWithPhoneNumber.
          console.log("reCAPTCHA solved", response);
        },
        'expired-callback': () => {
          // Response expired. Ask user to solve reCAPTCHA again.
          toast({ title: "reCAPTCHA Expired", description: "Please try sending OTP again.", variant: "destructive" });
        }
      });
    }
  };

  const handleGoogleSignIn = async (role: 'patient' | 'doctor') => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      localStorage.setItem('userRole', role);
      toast({ title: "Signed In Successfully", description: `Welcome! You are signed in as a ${role}.` });
      router.push(role === 'doctor' ? '/doctor-dashboard' : '/dashboard');
    } catch (error: any) {
      console.error('Google Sign-In Error:', error);
      toast({ title: "Google Sign-In Failed", description: error.message, variant: "destructive" });
    }
  };

  const handlePhoneSignInSendOTP = async (role: 'patient' | 'doctor') => {
    if (!phoneNumber.match(/^\+[1-9]\d{1,14}$/)) { // Basic E.164 format validation
      toast({ title: "Invalid Phone Number", description: "Please enter a valid phone number with country code (e.g., +1234567890).", variant: "destructive" });
      return;
    }
    setIsSendingOtp(true);
    try {
      setupRecaptcha(); // Ensure reCAPTCHA is initialized
      const appVerifier = window.recaptchaVerifier!;
      const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
      window.confirmationResult = confirmationResult; // Store for OTP verification
      localStorage.setItem('pendingUserRole', role); // Store role temporarily
      setShowOtpInput(true);
      toast({ title: "OTP Sent", description: "An OTP has been sent to your phone number." });
    } catch (error: any) {
      console.error('Phone Sign-In Error (Send OTP):', error);
      toast({ title: "Failed to Send OTP", description: error.message, variant: "destructive" });
      // Reset reCAPTCHA if it exists, as it might have been used or expired
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.render().then(widgetId => {
          // @ts-ignore // grecaptcha might not be typed on window
          window.grecaptcha.reset(widgetId);
        });
      }
    } finally {
      setIsSendingOtp(false);
    }
  };
  
  const handlePhoneSignInVerifyOTP = async () => {
    if (!otp.trim() || !window.confirmationResult) {
      toast({ title: "Invalid OTP", description: "Please enter the OTP.", variant: "destructive" });
      return;
    }
    setIsVerifyingOtp(true);
    try {
      await window.confirmationResult.confirm(otp);
      const role = localStorage.getItem('pendingUserRole') as 'patient' | 'doctor' || 'patient';
      localStorage.setItem('userRole', role);
      localStorage.removeItem('pendingUserRole');
      toast({ title: "Signed In Successfully", description: `Welcome! You are signed in as a ${role}.` });
      router.push(role === 'doctor' ? '/doctor-dashboard' : '/dashboard');
    } catch (error: any) {
      console.error('Phone Sign-In Error (Verify OTP):', error);
      toast({ title: "Failed to Verify OTP", description: error.message, variant: "destructive" });
    } finally {
      setIsVerifyingOtp(false);
      setShowOtpInput(false); // Reset OTP input visibility
      setOtp('');
      setPhoneNumber('');
    }
  };


  if (loading || (!loading && user)) {
    // Show loading or let useEffect handle redirect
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
          <CardDescription>Sign in or create an account.</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="patient" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="patient">Patient</TabsTrigger>
              <TabsTrigger value="doctor">Doctor</TabsTrigger>
            </TabsList>
            <TabsContent value="patient" className="space-y-4 pt-4">
              <Button 
                onClick={() => handleGoogleSignIn('patient')} 
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-6"
              >
                <LogIn className="mr-2 h-5 w-5" /> Sign in as Patient with Google
              </Button>
              <Card className="p-4">
                <CardTitle className="text-lg mb-2 text-center">Patient Phone Sign-in</CardTitle>
                {!showOtpInput ? (
                  <>
                    <Label htmlFor="patient-phone">Phone Number (e.g., +16505551234)</Label>
                    <Input 
                      id="patient-phone" 
                      type="tel" 
                      placeholder="+1234567890" 
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)} 
                      className="mb-2"
                    />
                    <Button onClick={() => handlePhoneSignInSendOTP('patient')} className="w-full" disabled={isSendingOtp}>
                      {isSendingOtp ? 'Sending OTP...' : 'Send OTP'}
                    </Button>
                  </>
                ) : (
                  <>
                    <Label htmlFor="patient-otp">Enter OTP</Label>
                    <Input 
                      id="patient-otp" 
                      type="text" 
                      placeholder="123456" 
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="mb-2"
                    />
                    <Button onClick={handlePhoneSignInVerifyOTP} className="w-full" disabled={isVerifyingOtp}>
                      {isVerifyingOtp ? 'Verifying...' : 'Verify OTP & Sign In'}
                    </Button>
                     <Button variant="link" onClick={() => {setShowOtpInput(false); setOtp('');}} className="mt-2 w-full">
                      Back to phone number
                    </Button>
                  </>
                )}
              </Card>
            </TabsContent>
            <TabsContent value="doctor" className="space-y-4 pt-4">
              <Button 
                onClick={() => handleGoogleSignIn('doctor')} 
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6"
              >
                <LogIn className="mr-2 h-5 w-5" /> Sign in as Doctor with Google
              </Button>
               <Card className="p-4">
                <CardTitle className="text-lg mb-2 text-center">Doctor Phone Sign-in</CardTitle>
                 {!showOtpInput ? (
                  <>
                    <Label htmlFor="doctor-phone">Phone Number (e.g., +16505551234)</Label>
                    <Input 
                      id="doctor-phone" 
                      type="tel" 
                      placeholder="+1234567890" 
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)} 
                      className="mb-2"
                    />
                    <Button onClick={() => handlePhoneSignInSendOTP('doctor')} className="w-full" disabled={isSendingOtp}>
                      {isSendingOtp ? 'Sending OTP...' : 'Send OTP'}
                    </Button>
                  </>
                ) : (
                  <>
                    <Label htmlFor="doctor-otp">Enter OTP</Label>
                    <Input 
                      id="doctor-otp" 
                      type="text" 
                      placeholder="123456" 
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="mb-2"
                    />
                    <Button onClick={handlePhoneSignInVerifyOTP} className="w-full" disabled={isVerifyingOtp}>
                     {isVerifyingOtp ? 'Verifying...' : 'Verify OTP & Sign In'}
                    </Button>
                     <Button variant="link" onClick={() => {setShowOtpInput(false); setOtp('');}} className="mt-2 w-full">
                      Back to phone number
                    </Button>
                  </>
                )}
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex flex-col items-center">
          <div id="recaptcha-container" className="my-2"></div>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            By signing in, you agree to our (non-existent) Terms of Service and Privacy Policy.
          </p>
        </CardFooter>
      </Card>
      <footer className="absolute bottom-4 text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} HealthWise AI
      </footer>
    </div>
  );
}
