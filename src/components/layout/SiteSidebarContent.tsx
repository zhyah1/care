
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter, SidebarSeparator } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, UserCircle, Settings, LogOut, HeartPulse,
  Stethoscope, MonitorPlay, Thermometer, Leaf, ClipboardCheck, Brain, Dumbbell, Bot, Database
} from 'lucide-react';
import { cn } from '@/lib/utils';

const mainNavItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/profile', label: 'Patient Profile', icon: UserCircle },
  // AI Doctor Chat is now part of Preconsultation
  // { href: '/chat', label: 'AI Doctor Chat', icon: MessageSquare }, 
];

const featureNavItems = [
  { href: '/preconsultation', label: 'Preconsultation', icon: Stethoscope },
  { href: '/find-a-doctor', label: 'Find a Doctor', icon: MonitorPlay },
  { href: '/symptom-check', label: 'Symptom Check', icon: Thermometer },
  { href: '/well-being', label: 'Well Being', icon: Leaf },
  { href: '/check-a-report', label: 'Check a Report', icon: ClipboardCheck },
  { href: '/report-analysis', label: 'Report Analysis', icon: Brain },
  { href: '/fitness-insights', label: 'Fitness Insights', icon: Dumbbell },
  { href: '/ai-check', label: 'AI Check', icon: Bot },
];

const developerNavItems = [
  { href: '/db-test', label: 'DB Test', icon: Database },
];

export default function SiteSidebarContent() {
  const pathname = usePathname();

  const renderNavItems = (items: {href: string; label: string; icon: React.ElementType}[]) => {
    return items.map((item) => (
      <SidebarMenuItem key={item.href}>
        <Link href={item.href} legacyBehavior passHref>
          <SidebarMenuButton
            variant="default"
            className={cn(
              "w-full justify-start",
              pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href)) 
                ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            )}
            isActive={pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))}
            tooltip={{ children: item.label, side: "right", align: "center" }}
          >
            <item.icon className="mr-2 h-5 w-5" />
            <span>{item.label}</span>
          </SidebarMenuButton>
        </Link>
      </SidebarMenuItem>
    ));
  }

  return (
    <>
      <SidebarHeader className="p-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <HeartPulse className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-semibold text-sidebar-foreground">HealthWise AI</h1>
        </Link>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarMenu className="flex-1 p-4 space-y-1">
        {renderNavItems(mainNavItems)}
        <SidebarSeparator className="my-2" />
        <p className="px-2 text-xs font-semibold text-sidebar-foreground/70">Features</p>
        {renderNavItems(featureNavItems)}
        <SidebarSeparator className="my-2" />
        <p className="px-2 text-xs font-semibold text-sidebar-foreground/70">Developer</p>
        {renderNavItems(developerNavItems)}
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
