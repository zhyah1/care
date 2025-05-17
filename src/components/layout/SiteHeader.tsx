
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LogOut, Settings, User, Bell } from 'lucide-react';
import { auth } from '@/lib/firebase/config';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext'; // To get user info for display
import { useToast } from '@/hooks/use-toast';


interface SiteHeaderProps {
  userRole?: 'patient' | 'doctor' | 'hospital' | 'admin' | null;
}

export default function SiteHeader({ userRole = 'patient' }: SiteHeaderProps) {
  const router = useRouter();
  const { user } = useAuth(); // Get Firebase user from context
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem('userRole'); // Clear the simulated role
      toast({ title: "Signed Out", description: "You have been successfully signed out." });
      router.push('/login');
    } catch (error: any) {
      console.error('Logout Error:', error);
      toast({ title: "Logout Failed", description: error.message, variant: "destructive" });
    }
  };
  
  const roleDisplay = userRole ? userRole.charAt(0).toUpperCase() + userRole.slice(1) : "User";
  const userInitial = user?.displayName?.[0] || user?.email?.[0] || roleDisplay[0] || "U";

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
              {user?.photoURL ? (
                <AvatarImage src={user.photoURL} alt="User Avatar" data-ai-hint="user avatar" />
              ) : (
                 <AvatarImage src="https://placehold.co/40x40.png" alt="User Avatar" data-ai-hint="user avatar" />
              )}
              <AvatarFallback>{userInitial.toUpperCase()}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>My Account ({user?.displayName || user?.email || roleDisplay})</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {userRole === 'patient' && (
            <DropdownMenuItem asChild>
              <Link href="/profile" className="flex items-center gap-2 cursor-pointer">
                <User className="h-4 w-4" /> Profile
              </Link>
            </DropdownMenuItem>
          )}
          {/* Add role-specific profile/settings links if needed */}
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
