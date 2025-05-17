
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileEdit, PlusCircle, ListOrdered, Newspaper, Bell, Languages } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ContentSection {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  actions: { label: string; variant?: "default" | "outline" | "secondary" }[];
}

const contentSections: ContentSection[] = [
  {
    id: "faqs",
    title: "FAQ Management",
    description: "Create, edit, and organize Frequently Asked Questions for users.",
    icon: ListOrdered,
    actions: [
      { label: "Manage FAQs" },
      { label: "Add New FAQ", variant: "outline" },
    ],
  },
  {
    id: "articles",
    title: "Health Articles & Blog",
    description: "Publish and manage informational health articles and blog posts.",
    icon: Newspaper,
    actions: [
      { label: "View All Articles" },
      { label: "Add New Article", variant: "outline" },
    ],
  },
  {
    id: "notifications",
    title: "Notifications & Announcements",
    description: "Create and schedule platform-wide notifications or announcements.",
    icon: Bell,
    actions: [
      { label: "Manage Notifications" },
      { label: "Create Announcement", variant: "outline" },
    ],
  },
  {
    id: "uiText",
    title: "UI Text & Localization",
    description: "Manage static text strings within the application for different languages (conceptual).",
    icon: Languages,
    actions: [
      { label: "Manage UI Strings" },
    ],
  },
];

export default function ContentManagementPage() {
  const { toast } = useToast();

  const handleActionClick = (actionLabel: string, sectionTitle: string) => {
    toast({
      title: "Action Clicked",
      description: `"${actionLabel}" for "${sectionTitle}" (Placeholder).`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <FileEdit className="h-8 w-8 text-primary" />
          Content Management
        </h1>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Platform Content Control</CardTitle>
          <CardDescription>
            Manage various types of content displayed throughout the HealthWise AI application.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Use the sections below to add, edit, or remove content.
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {contentSections.map((section) => (
          <Card key={section.id} className="shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <section.icon className="h-6 w-6 text-primary" />
                {section.title}
              </CardTitle>
              <CardDescription>{section.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col space-y-2 sm:flex-row sm:space-y-0 sm:space-x-2">
              {section.actions.map((action) => (
                <Button
                  key={action.label}
                  variant={action.variant || "default"}
                  size="sm"
                  className={action.variant === "default" ? "bg-accent text-accent-foreground hover:bg-accent/90" : ""}
                  onClick={() => handleActionClick(action.label, section.title)}
                >
                  {action.variant === "outline" && <PlusCircle className="mr-2 h-4 w-4" />}
                  {action.label}
                </Button>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-lg">
        <CardHeader>
            <CardTitle>Content Strategy & Guidelines</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground">
                Ensure all content is accurate, up-to-date, and aligns with platform policies.
                Regularly review and update content to maintain relevance and user trust.
                For medical information, always cite sources or indicate if it's AI-generated and for informational purposes only.
            </p>
        </CardContent>
      </Card>
    </div>
  );
}
