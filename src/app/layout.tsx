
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
import { Shield } from 'lucide-react';
import NextLink from 'next/link';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const PLATFORM_SETTINGS_KEY = 'healthWisePlatformSettings';
const SESSION_STORAGE_KEY = 'currentUserSession';
const DEFAULT_PLATFORM_NAME = "HealthWise AI";

type UserRole = 'patient' | 'doctor' | 'hospital' | 'admin';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [currentUserRole, setCurrentUserRole] = useState<UserRole | null>(null);
  const [currentUserName, setCurrentUserName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMaintenanceMode, setIsMaintenanceMode] = useState(false);
  const [platformName, setPlatformNameState] = useState(DEFAULT_PLATFORM_NAME);
  const pathname = usePathname();

  const updateAuthStatus = useCallback(() => {
    setIsLoading(true);
    try {
      const sessionString = localStorage.getItem(SESSION_STORAGE_KEY);
      if (sessionString) {
        const session = JSON.parse(sessionString);
        // Robust check for valid session and role
        if (session && typeof session === 'object' && session.role) {
          setCurrentUserRole(session.role as UserRole);
          setCurrentUserName(session.fullName || session.username || null);
        } else {
          setCurrentUserRole(null);
          setCurrentUserName(null);
          localStorage.removeItem(SESSION_STORAGE_KEY); // Clean up invalid session
        }
      } else {
        setCurrentUserRole(null);
        setCurrentUserName(null);
      }
    } catch (error) {
      console.error("Error reading/parsing currentUserSession from localStorage:", error);
      setCurrentUserRole(null);
      setCurrentUserName(null);
      localStorage.removeItem(SESSION_STORAGE_KEY); // Clean up potentially corrupted session
    }
    setIsLoading(false);
  }, []);

  const updatePlatformSettings = useCallback(() => {
    try {
      const storedSettings = localStorage.getItem(PLATFORM_SETTINGS_KEY);
      if (storedSettings) {
        const settings = JSON.parse(storedSettings);
        setIsMaintenanceMode(settings.maintenanceMode || false);
        setPlatformNameState(settings.platformName || DEFAULT_PLATFORM_NAME);
      } else {
        setIsMaintenanceMode(false);
        setPlatformNameState(DEFAULT_PLATFORM_NAME);
      }
    } catch (error) {
      console.error("Error reading platform settings from localStorage:", error);
      setIsMaintenanceMode(false);
      setPlatformNameState(DEFAULT_PLATFORM_NAME);
    }
  }, []);

  useEffect(() => {
    updateAuthStatus();
    updatePlatformSettings();

    const handleAuthChange = () => updateAuthStatus();
    const handleSettingsChange = () => updatePlatformSettings();
    const handleStorageEvent = (event: StorageEvent) => {
      if (event.key === SESSION_STORAGE_KEY) updateAuthStatus();
      if (event.key === PLATFORM_SETTINGS_KEY) updatePlatformSettings();
    };

    window.addEventListener('authChange', handleAuthChange);
    window.addEventListener('settingsChange', handleSettingsChange);
    window.addEventListener('storage', handleStorageEvent);

    return () => {
      window.removeEventListener('authChange', handleAuthChange);
      window.removeEventListener('settingsChange', handleSettingsChange);
      window.removeEventListener('storage', handleStorageEvent);
    };
  }, [updateAuthStatus, updatePlatformSettings]);

  useEffect(() => {
    // Re-check auth status on navigation, e.g., if user hits back/forward to login page
    // This can help if the authChange event is missed or if state gets out of sync
    updateAuthStatus();
  }, [pathname, updateAuthStatus]);
  

  if (isLoading) {
    return (
      <html lang="en" suppressHydrationWarning key="loading-html-wrapper">
        <head><title>{platformName} - Loading...</title></head>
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

  const isAdminRoute = pathname.startsWith('/admin-dashboard');
  if (isMaintenanceMode && currentUserRole !== 'admin' && !isAdminRoute) {
    const maintenanceKey = `maintenance-${isMaintenanceMode}-${currentUserRole === 'admin'}`;
    return (
      <html lang="en" suppressHydrationWarning key={maintenanceKey}>
        <head><title>{platformName} - Under Maintenance</title></head>
        <body className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans bg-background text-foreground")}>
          <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
            <Shield className="h-20 w-20 text-primary mb-6" />
            <h1 className="text-3xl font-bold text-foreground mb-4">Under Maintenance</h1>
            <p className="text-lg text-muted-foreground mb-8">
              {platformName} is currently undergoing scheduled maintenance. We'll be back shortly!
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
    const unauthKey = `unauthenticated-${pathname}`; // Key changes on path to help re-renders if needed
    return (
      <html lang="en" suppressHydrationWarning key={unauthKey}>
        <head><title>{platformName} - Welcome</title></head>
        <body key="unauthenticated-body-wrapper" className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans bg-background text-foreground")}>
          <Toaster />
          {children}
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
  } else {
     // Fallback: Should not be reached if !currentUserRole && !isLoading handles unauth view
     // but as a safeguard, render children in a simple body.
     const fallbackKey = `fallback-unauth-${pathname}`;
     return (
      <html lang="en" suppressHydrationWarning key={fallbackKey}>
        <head><title>{platformName} - Error</title></head>
        <body key="fallback-unauthenticated-body-wrapper" className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans bg-background text-foreground")}>
          <Toaster />
          {children}
        </body>
      </html>
    );
  }
  
  return (
    <html lang="en" suppressHydrationWarning key={`authenticated-${currentUserRole}-${pathname}`}>
      <head><title>{platformName} - {currentUserRole ? `${currentUserRole.charAt(0).toUpperCase() + currentUserRole.slice(1)} Portal` : 'Platform'}</title></head>
      <body className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans")}>
        <SidebarProvider defaultOpen={true} key={`${currentUserRole}-sidebar-provider`}>
          <div className="flex min-h-screen w-full bg-background">
            {SidebarContentComponent && (
              <Sidebar className="bg-sidebar text-sidebar-foreground data-[variant=inset]:bg-sidebar data-[collapsible=icon]:bg-sidebar">
                <SidebarContentComponent key={`sidebar-content-${currentUserRole}`} />
              </Sidebar>
            )}
            <SidebarInset className="flex flex-col flex-1">
              <SiteHeader key={`site-header-${currentUserRole}-${currentUserName}`} userName={currentUserName} userRole={currentUserRole} />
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

// Helper Link component for maintenance page (already present)
const Link = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
  <NextLink href={href} legacyBehavior>
    <a className={className}>{children}</a>
  </NextLink>
);
