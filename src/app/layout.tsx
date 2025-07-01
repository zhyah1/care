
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
import React, { useEffect, useState } from 'react';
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

  // This effect runs once on mount to check the initial session and set up a listener.
  useEffect(() => {
    const supabase = createClient();

    // Function to fetch profile data
    const fetchProfile = async (user: User) => {
      const { data, error } = await supabase
        .from('profiles')
        .select('full_name, role')
        .eq('id', user.id)
        .single();
      
      if (error) {
        console.error('Error fetching profile:', error.message);
        // This can happen if the trigger to create a profile hasn't run yet.
        // Sign out to prevent an inconsistent state.
        await supabase.auth.signOut();
        return null;
      }
      return data as Profile;
    };

    // Check initial session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      const user = session?.user ?? null;
      if (user) {
        const profileData = await fetchProfile(user);
        if (profileData) {
          setCurrentUser(user);
          setProfile(profileData);
        }
      }
      setIsLoading(false);
    });

    // Set up auth state change listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      const user = session?.user ?? null;
      if (user) {
         const profileData = await fetchProfile(user);
         if (profileData) {
           setCurrentUser(user);
           setProfile(profileData);
         }
      } else {
        setCurrentUser(null);
        setProfile(null);
      }
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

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

  if (isLoading) {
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

  // If not loading and on a public page, render children without the main layout
  if (!isLoading && isPublicPage) {
    // We also need to check if a user is somehow on a public page while logged in. The redirect effect will handle it, but we can prevent a flash of content.
    if (currentUser) {
        return null; // or the loading component again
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
  
  // If not loading and not on a public page, but not logged in, the redirect effect will handle it.
  // We can return null to avoid rendering anything before the redirect happens.
  if (!isLoading && !currentUser && !isPublicPage) {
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
