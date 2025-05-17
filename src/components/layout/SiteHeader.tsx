
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LogOut, Settings, User, Bell } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

interface SiteHeaderProps {
  userRole?: 'patient' | 'doctor' | 'hospital' | 'admin' | null;
}

export default function SiteHeader({ userRole = 'patient' }: SiteHeaderProps) {
  const router = useRouter();
  const { toast } = useToast();
  
  const userDisplayName = userRole ? userRole.charAt(0).toUpperCase() + userRole.slice(1) + " User" : "Guest";
  const userInitial = userDisplayName[0] || "U";

  const handleLogout = () => {
    try {
      localStorage.removeItem('userRole');
      localStorage.removeItem('registeredUsers'); // Also clear registered users for full simulation reset
      window.dispatchEvent(new CustomEvent('authChange')); // Notify layout
      toast({ title: "Signed Out (Simulated)", description: "You have been successfully signed out." });
      router.push('/login');
    } catch (error) {
      console.error("Error during logout:", error);
      toast({ variant: "destructive", title: "Logout Error", description: "Could not clear session."});
      // Still attempt to navigate to login even if localStorage fails
      router.push('/login');
    }
  };
  
  const roleDisplay = userRole ? userRole.charAt(0).toUpperCase() + userRole.slice(1) : "User";

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-card px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-4">
      <SidebarTrigger className="md:hidden" />
      <Link href={userRole === 'patient' ? "/dashboard" : userRole ? `/${userRole}-dashboard` : "/dashboard"} className="text-2xl font-bold text-primary hover:text-primary/90 transition-colors">
        HealthWise AI
      </Link>
      <div className="relative ml-auto flex-1 md:grow-0">
        {/* Search or other header elements can go here */}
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
              <AvatarFallback>{userInitial.toUpperCase()}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>My Account ({roleDisplay})</DropdownMenuLabel>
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
