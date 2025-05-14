import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import SiteHeader from '@/components/layout/SiteHeader';
import SiteSidebarContent from '@/components/layout/SiteSidebarContent';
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
  // For this build, we assume the user is always authenticated to show the main app layout.
  // In a real app, this would be based on actual authentication state.
  const isAuthenticated = true; 

  if (!isAuthenticated) {
    // Render a different layout for unauthenticated users (e.g., a simple landing page or login page)
    // For this exercise, the homepage (app/page.tsx) will handle its own full-page display
    // if we were to set isAuthenticated = false and modify its content.
    // However, the request implies building out the app structure, so we proceed as if authenticated.
    // The homepage content below will be rendered within the authenticated layout.
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(geistSans.variable, geistMono.variable, "antialiased font-sans")}>
        <SidebarProvider defaultOpen={true}>
          <div className="flex min-h-screen w-full bg-background">
            <Sidebar className="bg-sidebar text-sidebar-foreground data-[variant=inset]:bg-sidebar data-[collapsible=icon]:bg-sidebar">
              <SiteSidebarContent />
            </Sidebar>
            <SidebarInset className="flex flex-col flex-1">
              <SiteHeader />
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
