
'use client'; // Changed to client component to use AuthContext and localStorage

import type { Metadata } from 'next'; // Still can import for types if needed elsewhere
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
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// Metadata should ideally be defined in server components or pages directly
// export const metadata: Metadata = {
//   title: 'HealthWise AI',
//   description: 'Empowering Patients with Intelligent Health Management',
// };

function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const [currentUserRole, setCurrentUserRole] = useState<'patient' | 'doctor' | 'hospital' | 'admin' | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(true);


  useEffect(() => {
    if (!authLoading) {
      if (user) {
        const storedRole = localStorage.getItem('userRole') as 'patient' | 'doctor' | 'hospital' | 'admin' | null;
        setCurrentUserRole(storedRole || 'patient'); // Default to patient if role not found but user exists
      } else {
        setCurrentUserRole(null);
        localStorage.removeItem('userRole'); // Clean up role if user is not authenticated
      }
      setIsAuthenticating(false);
    }
  }, [user, authLoading]);

  if (isAuthenticating) {
     // Basic full-page loading skeleton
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
  if (user && currentUserRole) {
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

  if (!user || !currentUserRole) {
    // Render a simpler layout for unauthenticated users (e.g., login page)
    // The children here will be the login page itself.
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

  // Render the main application layout for authenticated users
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


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      <AppLayout>{children}</AppLayout>
    </AuthProvider>
  );
}
