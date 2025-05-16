
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter, SidebarSeparator } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, UserCircle, Settings, LogOut, Building, Users, BedDouble, Container
} from 'lucide-react'; 
import { cn } from '@/lib/utils';

const hospitalNavItems = [
  { href: '/hospital-dashboard', label: 'Hospital Dashboard', icon: LayoutDashboard },
  { href: '/hospital-dashboard/doctor-management', label: 'Doctor Management', icon: Users }, 
  { href: '/hospital-dashboard/departments', label: 'Departments', icon: Building },
  { href: '/hospital-dashboard/patient-admissions', label: 'Patient Admissions', icon: BedDouble },
  { href: '/hospital-dashboard/resources', label: 'Resource Allocation', icon: Container },
];

export default function HospitalSidebarContent() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader className="p-4">
        <Link href="/hospital-dashboard" className="flex items-center gap-2">
          <Building className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-semibold text-sidebar-foreground">Hospital Portal</h1>
        </Link>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarMenu className="flex-1 p-4 space-y-1">
        {hospitalNavItems.map((item) => (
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
            <Settings className="h-5 w-5" /> Settings
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-2 text-destructive hover:!text-destructive-foreground hover:!bg-destructive/90">
            <LogOut className="h-5 w-5" /> Logout
          </Button>
      </SidebarFooter>
    </>
  );
}
