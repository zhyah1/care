
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LogOut, Settings, User, Bell } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { createClient } from '@/lib/supabase/client';

interface SiteHeaderProps {
  userName?: string | null;
  userRole?: 'patient' | 'doctor' | 'hospital' | 'admin' | null;
}

const DEFAULT_PLATFORM_NAME = "HealthWise AI";

export default function SiteHeader({ userName, userRole }: SiteHeaderProps) {
  const router = useRouter();
  const { toast } = useToast();
  const platformName = DEFAULT_PLATFORM_NAME;
  const supabase = createClient();
  
  const userDisplayName = userName || (userRole ? userRole.charAt(0).toUpperCase() + userRole.slice(1) + " User" : "Guest");
  const userInitial = userDisplayName ? userDisplayName[0].toUpperCase() : "U";

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({ variant: "destructive", title: "Logout Error", description: error.message });
    } else {
      toast({ title: "Signed Out", description: "You have been successfully signed out." });
      // The onAuthStateChange listener in layout.tsx will handle the redirect.
      router.refresh(); 
    }
  };
  
  const roleDisplay = userRole ? userRole.charAt(0).toUpperCase() + userRole.slice(1) : "User";

  let dashboardLink = "/dashboard";
  if (userRole === 'doctor') {
    dashboardLink = '/doctor-dashboard';
  } else if (userRole === 'hospital') {
    dashboardLink = '/hospital-dashboard';
  } else if (userRole === 'admin') {
    dashboardLink = '/admin-dashboard';
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-card px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-4">
      <SidebarTrigger className="md:hidden" />
      <Link href={dashboardLink} className="text-2xl font-bold text-primary hover:text-primary/90 transition-colors">
        {platformName}
      </Link>
      <div className="relative ml-auto flex-1 md:grow-0">
      </div>
      <Button variant="ghost" size="icon" className="rounded-full">
        <Bell className="h-5 w-5" />
        <span className="sr-only">Toggle notifications</span>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" className="overflow-hidden rounded-full">
            <Avatar>
              <AvatarImage src="https://placehold.co/40x40.png" alt="User Avatar" data-ai-hint="user avatar" />
              <AvatarFallback>{userInitial}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>{userDisplayName} ({roleDisplay})</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {userRole === 'patient' && (
            <DropdownMenuItem asChild>
              <Link href="/profile" className="flex items-center gap-2 cursor-pointer">
                <User className="h-4 w-4" /> Profile
              </Link>
            </DropdownMenuItem>
          )}
          <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
            <Settings className="h-4 w-4" /> Settings
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-2 text-destructive hover:!text-destructive-foreground hover:!bg-destructive/90 cursor-pointer">
            <LogOut className="h-4 w-4" /> Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
