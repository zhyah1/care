
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter, SidebarSeparator } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, UserCog, Settings, LogOut, BarChart3, Users, FileEdit, ShieldCheck
} from 'lucide-react';
import { cn } from '@/lib/utils';

const adminNavItems = [
  { href: '/admin-dashboard', label: 'Admin Dashboard', icon: LayoutDashboard },
  { href: '/admin-dashboard/user-management', label: 'User Management', icon: Users },
  { href: '/admin-dashboard/system-analytics', label: 'System Analytics', icon: BarChart3 },
  { href: '/admin-dashboard/content-management', label: 'Content Management', icon: FileEdit },
  { href: '/admin-dashboard/platform-settings', label: 'Platform Settings', icon: Settings },
];

export default function AdminSidebarContent() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader className="p-4">
        <Link href="/admin-dashboard" className="flex items-center gap-2">
          <ShieldCheck className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-semibold text-sidebar-foreground">Admin Panel</h1>
        </Link>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarMenu className="flex-1 p-4 space-y-1">
        {adminNavItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href} legacyBehavior passHref>
              <SidebarMenuButton
                variant="default"
                className={cn(
                  "w-full justify-start",
                  pathname === item.href || pathname.startsWith(item.href + '/') 
                    ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                    : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
                isActive={pathname === item.href || pathname.startsWith(item.href + '/')}
                tooltip={{ children: item.label, side: "right", align: "center" }}
              >
                <item.icon className="mr-2 h-5 w-5" />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarSeparator />
      <SidebarFooter className="p-4 space-y-2">
         <Button variant="ghost" className="w-full justify-start gap-2 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
            <UserCog className="h-5 w-5" /> Admin Profile
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2 text-destructive hover:!text-destructive-foreground hover:!bg-destructive/90">
            <LogOut className="h-5 w-5" /> Logout
          </Button>
      </SidebarFooter>
    </>
  );
}
