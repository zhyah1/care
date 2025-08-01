
'use client';

import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteSidebarContent from '@/components/layout/SiteSidebarContent';
import DoctorSidebarContent from '@/components/layout/DoctorSidebarContent';
import HospitalSidebarContent from '@/components/layout/HospitalSidebarContent';
import AdminSidebarContent from '@/components/layout/AdminSidebarContent';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import React, { useEffect, useState, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const DEFAULT_PLATFORM_NAME = "HealthWise AI";

type UserRole = 'patient' | 'doctor' | 'hospital' | 'admin';

interface Profile {
  full_name: string;
  role: UserRole;
}

// Function to check if Supabase environment variables are configured
function isSupabaseConfigured() {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleAuthStateChange = useCallback(async (event: string, session: any) => {
    const user = session?.user ?? null;
    setCurrentUser(user);

    if (user) {
      // Fetch profile when user is logged in
      const { data, error } = await supabase
        .from('profiles')
        .select('full_name, role')
        .eq('id', user.id)
        .maybeSingle(); // Use maybeSingle() to prevent error if profile doesn't exist yet

      if (error) {
        console.error('Error fetching profile:', error.message);
        setProfile(null);
        // If profile fetch fails, treat as logged out to be safe
        await supabase.auth.signOut();
      } else {
        setProfile(data as Profile);
      }
    } else {
      setProfile(null);
    }
    
    // Set loading to false after the first auth event is handled.
    if(isLoading) setIsLoading(false);
  }, [supabase, router, isLoading]);

  // This effect runs once on mount to check the initial session and set up a listener.
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      handleAuthStateChange('INITIAL_SESSION', session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(handleAuthStateChange);
    
    return () => {
      subscription?.unsubscribe();
    };
  }, [supabase, handleAuthStateChange]);


  // This effect handles redirects based on authentication status
  useEffect(() => {
    if (isLoading) {
      return; // Don't do anything while we're still loading the initial session
    }
    
    const isLoggedIn = !!currentUser;
    const isPublicPage = ['/', '/login'].includes(pathname);
    const userRole = profile?.role;

    if (isLoggedIn && isPublicPage) {
      let redirectPath = '/dashboard'; // Default for patient
      if (userRole === 'doctor') redirectPath = '/doctor-dashboard';
      if (userRole === 'hospital') redirectPath = '/hospital-dashboard';
      if (userRole === 'admin') redirectPath = '/admin-dashboard';
      router.replace(redirectPath);
    } else if (!isLoggedIn && !isPublicPage) {
      router.replace('/login');
    }

  }, [currentUser, profile, isLoading, pathname, router]);
  
  const supabaseConfigured = isSupabaseConfigured();

  if (isLoading || (supabaseConfigured && !currentUser && !['/', '/login'].includes(pathname))) {
    return (
      <html lang="en" suppressHydrationWarning>
        <head>
          <title>{`${DEFAULT_PLATFORM_NAME} - Loading...`}</title>
        </head>
        <body className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans bg-background text-foreground")}>
          <div className="flex flex-col items-center justify-center min-h-screen p-4 space-y-4">
             <div className="flex items-center gap-2 text-2xl font-semibold text-primary">
                <svg className="animate-spin h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>{DEFAULT_PLATFORM_NAME}</span>
            </div>
            <p className="text-muted-foreground">Loading your session...</p>
          </div>
          <Toaster />
        </body>
      </html>
    );
  }

  const isPublicPage = ['/', '/login'].includes(pathname);

  if (isPublicPage) {
    if (currentUser) {
        return null; 
    }
    return (
      <html lang="en" suppressHydrationWarning>
        <head>
          <title>{`${DEFAULT_PLATFORM_NAME} - Welcome`}</title>
        </head>
        <body className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans bg-background text-foreground")}>
          <Toaster />
          {children}
        </body>
      </html>
    );
  }
  
  if (!currentUser) {
      return null;
  }

  let SidebarContentComponent;
  const userRole = profile?.role;
  switch (userRole) {
    case 'doctor': SidebarContentComponent = DoctorSidebarContent; break;
    case 'hospital': SidebarContentComponent = HospitalSidebarContent; break;
    case 'admin': SidebarContentComponent = AdminSidebarContent; break;
    case 'patient':
    default:
      SidebarContentComponent = SiteSidebarContent;
      break;
  }

  const pageTitle = `${DEFAULT_PLATFORM_NAME} - ${userRole ? (userRole.charAt(0).toUpperCase() + userRole.slice(1)) : 'Portal'}`;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
          <title>{pageTitle}</title>
      </head>
      <body className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans")}>
        <SidebarProvider>
          <div className="flex min-h-screen w-full bg-background">
            <Sidebar className="bg-sidebar text-sidebar-foreground data-[variant=inset]:bg-sidebar data-[collapsible=icon]:bg-sidebar">
              <SidebarContentComponent />
            </Sidebar>
            <SidebarInset className="flex flex-col flex-1">
              <SiteHeader
                userName={profile?.full_name}
                userRole={profile?.role}
              />
              <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-background">
                {children}
              </main>
            </SidebarInset>
          </div>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
