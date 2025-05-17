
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
import { usePathname } from 'next/navigation'; // Keep for potential future use, but primary trigger is events
import { Shield } from 'lucide-react';
import NextLink from 'next/link'; // Keep NextLink for the maintenance page Link component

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [currentUserRole, setCurrentUserRole] = useState<'patient' | 'doctor' | 'hospital' | 'admin' | null>(null);
  const [currentUserName, setCurrentUserName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Start as true until initial check
  const [isMaintenanceMode, setIsMaintenanceMode] = useState(false);
  const [platformName, setPlatformNameState] = useState(DEFAULT_PLATFORM_NAME);
  const pathname = usePathname(); // For maintenance mode admin route check

  const updateAuthStatus = useCallback(() => {
    setIsLoading(true); // Set loading true at the start of an auth update
    try {
      const sessionString = localStorage.getItem(SESSION_STORAGE_KEY);
      if (sessionString) {
        const session = JSON.parse(sessionString);
        // Robust check for valid session and role
        if (session && typeof session === 'object' && session.role) {
          setCurrentUserRole(session.role);
          setCurrentUserName(session.fullName || session.username || null); // Use fullName if available
        } else {
          // Invalid or incomplete session data
          setCurrentUserRole(null);
          setCurrentUserName(null);
          localStorage.removeItem(SESSION_STORAGE_KEY); // Clean up invalid session
        }
      } else {
        // No session data
        setCurrentUserRole(null);
        setCurrentUserName(null);
      }
    } catch (error) {
      console.error("Error reading/parsing currentUserSession from localStorage:", error);
      setCurrentUserRole(null);
      setCurrentUserName(null);
      localStorage.removeItem(SESSION_STORAGE_KEY); // Clean up potentially corrupted session
    }
    setIsLoading(false); // Set loading false after auth status is determined
  }, []); // Empty dependency array for useCallback as setters are stable

  const updatePlatformSettings = useCallback(() => {
    try {
      const storedSettings = localStorage.getItem(PLATFORM_SETTINGS_KEY);
      if (storedSettings) {
        const settings = JSON.parse(storedSettings);
        setIsMaintenanceMode(settings.maintenanceMode || false);
        setPlatformNameState(settings.platformName || DEFAULT_PLATFORM_NAME);
      } else {
        // Default if no settings found
        setIsMaintenanceMode(false);
        setPlatformNameState(DEFAULT_PLATFORM_NAME);
      }
    } catch (error) {
      console.error("Error reading platform settings from localStorage:", error);
      // Fallback to defaults on error
      setIsMaintenanceMode(false);
      setPlatformNameState(DEFAULT_PLATFORM_NAME);
    }
  }, []); // Empty dependency array

  useEffect(() => {
    // Initial checks on mount
    updateAuthStatus();
    updatePlatformSettings();

    // Event listeners for auth and settings changes
    const handleAuthChange = () => updateAuthStatus();
    const handleSettingsChange = () => updatePlatformSettings();
    
    // This listener handles changes made in other tabs/windows for session and settings
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === SESSION_STORAGE_KEY) {
        updateAuthStatus();
      }
      if (event.key === PLATFORM_SETTINGS_KEY) {
        updatePlatformSettings();
      }
    };

    window.addEventListener('authChange', handleAuthChange); // Custom event from login/logout
    window.addEventListener('settingsChange', handleSettingsChange); // Custom event from settings page
    window.addEventListener('storage', handleStorageChange); // Native event for cross-tab sync

    return () => {
      window.removeEventListener('authChange', handleAuthChange);
      window.removeEventListener('settingsChange', handleSettingsChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [updateAuthStatus, updatePlatformSettings]); // Dependencies are stable callbacks
  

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
    // This key will change if maintenance mode toggles or admin logs in/out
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
            {currentUserRole === 'admin' && ( // Show link only if admin happens to hit this page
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

  // Unauthenticated view (login page, etc.)
  if (!currentUserRole && !isLoading) { 
    return (
      <html lang="en" suppressHydrationWarning key="unauthenticated-html-wrapper">
        <head><title>{platformName} - Welcome</title></head>
        {/* Using body key to ensure full re-render if it was previously authenticated */}
        <body key="unauthenticated-body-wrapper" className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans bg-background text-foreground")}>
          <Toaster />
          {children} {/* This will render page.tsx (landing) or login.tsx */}
        </body>
      </html>
    );
  }
  
  // Authenticated view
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
     return (
      <html lang="en" suppressHydrationWarning key="fallback-unauthenticated-html-wrapper">
        <head><title>{platformName} - Error</title></head>
        <body key="fallback-unauthenticated-body-wrapper" className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans bg-background text-foreground")}>
          <Toaster />
          {children}
        </body>
      </html>
    );
  }
  
  return (
    // Key changes when role changes to force re-mount of authenticated view
    <html lang="en" suppressHydrationWarning key={currentUserRole || 'authenticated-html-wrapper'}>
      <head><title>{platformName} - {currentUserRole ? `${currentUserRole.charAt(0).toUpperCase() + currentUserRole.slice(1)} Portal` : 'Platform'}</title></head>
      <body className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans")}>
        <SidebarProvider defaultOpen={true} key={`${currentUserRole}-sidebar-provider`}> {/* Key for SidebarProvider too */}
          <div className="flex min-h-screen w-full bg-background">
            {SidebarContentComponent && (
              <Sidebar className="bg-sidebar text-sidebar-foreground data-[variant=inset]:bg-sidebar data-[collapsible=icon]:bg-sidebar">
                <SidebarContentComponent />
              </Sidebar>
            )}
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

// Helper Link component for maintenance page (already present)
const Link = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
  <NextLink href={href} legacyBehavior>
    <a className={className}>{children}</a>
  </NextLink>
);
