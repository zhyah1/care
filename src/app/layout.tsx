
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
import { Shield } from 'lucide-react'; // For maintenance mode

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const PLATFORM_SETTINGS_KEY = 'healthWisePlatformSettings';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [currentUserRole, setCurrentUserRole] = useState<'patient' | 'doctor' | 'hospital' | 'admin' | null>(null);
  const [currentUserName, setCurrentUserName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMaintenanceMode, setIsMaintenanceMode] = useState(false);
  const pathname = usePathname();

  const updatePlatformSettings = useCallback(() => {
    try {
      const storedSettings = localStorage.getItem(PLATFORM_SETTINGS_KEY);
      if (storedSettings) {
        const settings = JSON.parse(storedSettings);
        setIsMaintenanceMode(settings.maintenanceMode || false);
      } else {
        setIsMaintenanceMode(false);
      }
    } catch (error) {
      console.error("Error reading platform settings for maintenance mode:", error);
      setIsMaintenanceMode(false);
    }
  }, []);
  
  const updateAuthStatus = useCallback(() => {
    setIsLoading(true); 
    try {
      const sessionString = localStorage.getItem('currentUserSession');
      if (sessionString) {
        const session = JSON.parse(sessionString);
        if (session && typeof session === 'object' && session.role) {
          setCurrentUserRole(session.role);
          setCurrentUserName(session.userName || session.username || null);
        } else {
          setCurrentUserRole(null);
          setCurrentUserName(null);
        }
      } else {
        setCurrentUserRole(null);
        setCurrentUserName(null);
      }
    } catch (error) {
      console.error("Error reading/parsing currentUserSession from localStorage:", error);
      setCurrentUserRole(null);
      setCurrentUserName(null);
    }
    updatePlatformSettings(); // Also check maintenance mode
    setIsLoading(false);
  }, [updatePlatformSettings]); 

  useEffect(() => {
    updateAuthStatus(); 

    const handleAuthChange = () => {
      updateAuthStatus();
    };
    const handleSettingsChange = () => {
      updatePlatformSettings(); // Re-check maintenance mode and other settings
    };

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'currentUserSession') {
        updateAuthStatus();
      }
      if (event.key === PLATFORM_SETTINGS_KEY) {
        updatePlatformSettings();
      }
    };

    window.addEventListener('authChange', handleAuthChange);
    window.addEventListener('settingsChange', handleSettingsChange);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('authChange', handleAuthChange);
      window.removeEventListener('settingsChange', handleSettingsChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [updateAuthStatus, updatePlatformSettings]); 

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
  
  // Maintenance mode check
  const isAdminRoute = pathname.startsWith('/admin-dashboard');
  if (isMaintenanceMode && currentUserRole !== 'admin' && !isAdminRoute) {
    return (
      <html lang="en" suppressHydrationWarning>
        <head><title>HealthWise AI - Under Maintenance</title></head>
        <body className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans bg-background text-foreground")}>
          <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
            <Shield className="h-20 w-20 text-primary mb-6" />
            <h1 className="text-3xl font-bold text-foreground mb-4">Under Maintenance</h1>
            <p className="text-lg text-muted-foreground mb-8">
              HealthWise AI is currently undergoing scheduled maintenance. We'll be back shortly!
            </p>
            {currentUserRole === 'admin' && (
                <Link href="/admin-dashboard/platform-settings" className="text-sm text-accent hover:underline">
                    Go to Admin Settings to disable Maintenance Mode
                </Link>
            )}
          </div>
          <Toaster />
        </body>
      </html>
    );
  }


  if (!currentUserRole && !isLoading) { 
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
  
  return (
    <html lang="en" suppressHydrationWarning>
      <head><title>{currentUserRole ? `HealthWise AI - ${currentUserRole.charAt(0).toUpperCase() + currentUserRole.slice(1)}` : 'HealthWise AI'}</title></head>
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

// Helper Link component for maintenance page if Next/Link is needed there
// But it's not, simple anchor works if it leads to an external or non-SPA part.
// For internal link, NextLink is needed.
import NextLink from 'next/link';
const Link = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
  <NextLink href={href} legacyBehavior>
    <a className={className}>{children}</a>
  </NextLink>
);

    