
'use client';

// import type { Metadata } from 'next'; // Metadata should be defined in server components or pages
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
import React, { useEffect, useState, useCallback } from 'react'; // Import useCallback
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
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();

  const updateAuthStatus = useCallback(() => {
    try {
      const role = localStorage.getItem('userRole') as 'patient' | 'doctor' | 'hospital' | 'admin' | null;
      if (role) {
        setCurrentUserRole(role);
      } else {
        setCurrentUserRole(null);
      }
    } catch (error) {
      console.error("Error reading userRole from localStorage:", error);
      setCurrentUserRole(null);
    }
    setIsLoading(false);
  }, [setCurrentUserRole, setIsLoading]); // Dependencies for useCallback

  useEffect(() => {
    updateAuthStatus(); // Initial check on mount

    const handleAuthChange = () => {
      updateAuthStatus();
    };

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'userRole') {
        updateAuthStatus();
      }
    };

    window.addEventListener('authChange', handleAuthChange);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('authChange', handleAuthChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [updateAuthStatus]); // updateAuthStatus is now a dependency

  useEffect(() => {
    updateAuthStatus();
  }, [pathname, updateAuthStatus]); // also depends on updateAuthStatus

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
        AdminSidebarContent; // This was missing the assignment
        SidebarContentComponent = AdminSidebarContent;
        break;
      case 'patient':
      default:
        SidebarContentComponent = SiteSidebarContent;
        break;
    }
  }

  if (!currentUserRole) {
    return (
      <html lang="en" suppressHydrationWarning>
        <head><title>HealthWise AI - Login</title></head>
        <body className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans bg-background text-foreground")}>
          <Toaster />
          {children}
        </body>
      </html>
    );
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <head><title>HealthWise AI - {currentUserRole.charAt(0).toUpperCase() + currentUserRole.slice(1)}</title></head>
      <body className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans")}>
        <SidebarProvider defaultOpen={true}>
          <div className="flex min-h-screen w-full bg-background">
            <Sidebar className="bg-sidebar text-sidebar-foreground data-[variant=inset]:bg-sidebar data-[collapsible=icon]:bg-sidebar">
              {SidebarContentComponent && <SidebarContentComponent />}
            </Sidebar>
            <SidebarInset className="flex flex-col flex-1">
              <SiteHeader userRole={currentUserRole} />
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
