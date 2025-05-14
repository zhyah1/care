import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface HealthSummaryCardProps {
  title: string;
  content: string | number;
  icon?: LucideIcon;
  footer?: string;
  className?: string;
}

export default function HealthSummaryCard({ title, content, icon: Icon, footer, className }: HealthSummaryCardProps) {
  return (
    <Card className={`shadow-lg hover:shadow-xl transition-shadow duration-300 ${className}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-medium text-primary">{title}</CardTitle>
        {Icon && <Icon className="h-5 w-5 text-muted-foreground" />}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-foreground">{content}</div>
        {footer && <p className="text-xs text-muted-foreground pt-1">{footer}</p>}
      </CardContent>
    </Card>
  );
}
