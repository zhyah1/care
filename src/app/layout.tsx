
import type { Metadata } from 'next';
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

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'HealthWise AI',
  description: 'Empowering Patients with Intelligent Health Management',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // --- SIMULATED USER AND ROLE ---
  // Change currentUserRole to 'doctor', 'hospital', or 'admin' to see different views.
  // In a real app, this would come from an authentication context.
  const isAuthenticated = true; 
  const currentUserRole: 'patient' | 'doctor' | 'hospital' | 'admin' = 'patient'; // Default role
  // const currentUserRole: 'patient' | 'doctor' | 'hospital' | 'admin' = 'doctor';
  // const currentUserRole: 'patient' | 'doctor' | 'hospital' | 'admin' = 'hospital';
  // const currentUserRole: 'patient' | 'doctor' | 'hospital' | 'admin' = 'admin';

  let SidebarContentComponent;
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

  if (!isAuthenticated) {
    // Render a simpler layout for unauthenticated users (e.g., login page)
    return (
      <html lang="en" suppressHydrationWarning>
        <body className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans bg-background text-foreground")}>
          <Toaster />
          {children} {/* This will render src/app/login/page.tsx for example */}
        </body>
      </html>
    );
  }

  // Render the main application layout for authenticated users
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans")}>
        <SidebarProvider defaultOpen={true}>
          <div className="flex min-h-screen w-full bg-background">
            <Sidebar className="bg-sidebar text-sidebar-foreground data-[variant=inset]:bg-sidebar data-[collapsible=icon]:bg-sidebar">
              <SidebarContentComponent />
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
