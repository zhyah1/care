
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
import { Skeleton } from '@/components/ui/skeleton';
import { usePathname } from 'next/navigation';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [currentUserRole, setCurrentUserRole] = useState<'patient' | 'doctor' | 'hospital' | 'admin' | null>(null);
  const [currentUserName, setCurrentUserName] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false); // To manage overall auth status
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();

  const updateAuthStatus = useCallback(() => {
    setIsLoading(true); 
    try {
      const sessionString = localStorage.getItem('currentUserSession');
      if (sessionString) {
        const session = JSON.parse(sessionString);
        if (session && typeof session === 'object' && session.role) {
          setCurrentUserRole(session.role);
          setCurrentUserName(session.userName || session.username || null);
          setIsAuthenticated(true);
        } else {
          setCurrentUserRole(null);
          setCurrentUserName(null);
          setIsAuthenticated(false);
        }
      } else {
        setCurrentUserRole(null);
        setCurrentUserName(null);
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error("Error reading/parsing currentUserSession from localStorage:", error);
      setCurrentUserRole(null);
      setCurrentUserName(null);
      setIsAuthenticated(false);
    }
    setIsLoading(false);
  }, []); 

  useEffect(() => {
    updateAuthStatus(); 

    const handleAuthChange = () => {
      updateAuthStatus();
    };

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'currentUserSession') {
        updateAuthStatus();
      }
    };

    window.addEventListener('authChange', handleAuthChange);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('authChange', handleAuthChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [updateAuthStatus]); 

  useEffect(() => {
    updateAuthStatus();
  }, [pathname, updateAuthStatus]);

  if (isLoading) {
    return (
      <html lang="en" suppressHydrationWarning>
        <head><title>HealthWise AI - Loading...</title></head>
        <body className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans bg-background text-foreground")}>
          <div className="flex flex-col items-center justify-center min-h-screen p-4 space-y-4">
            <Skeleton className="h-12 w-1/2" />
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-64 w-full max-w-md" />
          </div>
          <Toaster />
        </body>
      </html>
    );
  }

  let SidebarContentComponent;
  if (currentUserRole) {
    switch (currentUserRole) {
      case 'doctor':
        SidebarContentComponent = DoctorSidebarContent;
        break;
      case 'hospital':
        SidebarContentComponent = HospitalSidebarContent;
        break;
      case 'admin':
        SidebarContentComponent = AdminSidebarContent;
        break;
      case 'patient':
      default:
        SidebarContentComponent = SiteSidebarContent;
        break;
    }
  }

  if (!currentUserRole && !isLoading) { // Check currentUserRole instead of isAuthenticated for more direct logic
    return (
      <html lang="en" suppressHydrationWarning>
        <head><title>HealthWise AI - Login</title></head>
        <body key="unauthenticated-layout" className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans bg-background text-foreground")}>
          <Toaster />
          {children}
        </body>
      </html>
    );
  }
  
  // This is the authenticated view
  return (
    <html lang="en" suppressHydrationWarning>
      <head><title>HealthWise AI - {currentUserRole ? (currentUserRole.charAt(0).toUpperCase() + currentUserRole.slice(1)) : 'User'}</title></head>
      <body className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans")}>
        <SidebarProvider defaultOpen={true} key={currentUserRole || 'authenticated-layout-wrapper'}>
          <div className="flex min-h-screen w-full bg-background">
            <Sidebar className="bg-sidebar text-sidebar-foreground data-[variant=inset]:bg-sidebar data-[collapsible=icon]:bg-sidebar">
              {SidebarContentComponent && <SidebarContentComponent />}
            </Sidebar>
            <SidebarInset className="flex flex-col flex-1">
              <SiteHeader userName={currentUserName} userRole={currentUserRole} />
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
