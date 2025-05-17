
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings, Palette, Bell, KeyRound, Users, BrainCircuit, Wrench, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Separator } from '@/components/ui/separator';

interface PlatformSettingsState {
  platformName: string;
  maintenanceMode: boolean;
  defaultAiModel: string;
  aiSafetyLevel: string;
  allowNewRegistrations: boolean;
  defaultUserRole: string;
  adminAlertEmail: string;
  primaryThemeColor: string;
}

export default function PlatformSettingsPage() {
  const { toast } = useToast();
  const [settings, setSettings] = useState<PlatformSettingsState>({
    platformName: "HealthWise AI",
    maintenanceMode: false,
    defaultAiModel: "gemini-2.0-flash",
    aiSafetyLevel: "medium",
    allowNewRegistrations: true,
    defaultUserRole: "patient",
    adminAlertEmail: "admin@healthwise.ai",
    primaryThemeColor: "#4db6ac", // Soft Teal
  });

  const handleInputChange = (field: keyof PlatformSettingsState, value: string | boolean) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveSettings = () => {
    // In a real app, this would make an API call to save settings
    console.log("Saving settings:", settings);
    toast({
      title: "Settings Saved (Simulated)",
      description: "Platform settings have been updated.",
    });
  };

  const settingSections = [
    {
      id: "general",
      title: "General Settings",
      icon: Wrench,
      description: "Basic platform configurations.",
      fields: [
        { id: "platformName", label: "Platform Name", type: "input", inputType: "text", disabled: true },
        { id: "maintenanceMode", label: "Maintenance Mode", description:"Temporarily disable access for users.", type: "switch" },
      ]
    },
    {
      id: "aiConfig",
      title: "AI Configuration",
      icon: BrainCircuit,
      description: "Settings related to AI models and behavior.",
      fields: [
        { id: "defaultAiModel", label: "Default AI Model", type: "select", options: ["gemini-2.0-flash", "gemini-pro", "gpt-4"] },
        { id: "aiSafetyLevel", label: "AI Content Safety Level", type: "select", options: ["low", "medium", "high", "block_none"] },
      ]
    },
    {
      id: "userManagement",
      title: "User Management Settings",
      icon: Users,
      description: "Control user registration and roles.",
      fields: [
        { id: "allowNewRegistrations", label: "Allow New User Registrations", type: "switch" },
        { id: "defaultUserRole", label: "Default Role on Signup", type: "select", options: ["patient", "doctor_pending_review"] },
      ]
    },
    {
      id: "notifications",
      title: "Notification Settings",
      icon: Bell,
      description: "Configure system alerts and notifications.",
      fields: [
        { id: "adminAlertEmail", label: "Admin Email for Critical Alerts", type: "input", inputType: "email" },
      ]
    },
    {
      id: "appearance",
      title: "Appearance & Branding",
      icon: Palette,
      description: "Customize the look and feel of the platform.",
      fields: [
        { id: "primaryThemeColor", label: "Primary Theme Color (Hex)", type: "input", inputType: "text" },
        { id: "platformLogo", label: "Platform Logo", type: "file", description: "Upload your platform logo (max 2MB)." },
      ]
    },
    {
      id: "apiKeys",
      title: "API Keys & Integrations",
      icon: KeyRound,
      description: "Manage third-party service integrations (handle with extreme care).",
      fields: [
        { id: "googleMapsApiKey", label: "Google Maps API Key", type: "input", inputType: "password", placeholder: "Enter Google Maps API Key" },
        { id: "paymentGatewayKey", label: "Payment Gateway API Key", type: "input", inputType: "password", placeholder: "Enter Payment Gateway API Key" },
      ]
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Settings className="h-8 w-8 text-primary" />
          Platform Settings
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {settingSections.map((section) => (
          <Card key={section.id} className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <section.icon className="h-6 w-6 text-primary" />
                {section.title}
              </CardTitle>
              <CardDescription>{section.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {section.fields.map((field) => (
                <div key={field.id} className="space-y-1.5">
                  <Label htmlFor={field.id} className="text-sm font-medium">
                    {field.label}
                  </Label>
                  {field.type === "input" && (
                    <Input
                      id={field.id}
                      type={field.inputType || "text"}
                      value={settings[field.id as keyof PlatformSettingsState] as string}
                      onChange={(e) => handleInputChange(field.id as keyof PlatformSettingsState, e.target.value)}
                      disabled={field.disabled}
                      placeholder={field.placeholder}
                    />
                  )}
                  {field.type === "switch" && (
                     <div className="flex items-center space-x-2">
                        <Switch
                        id={field.id}
                        checked={settings[field.id as keyof PlatformSettingsState] as boolean}
                        onCheckedChange={(checked) => handleInputChange(field.id as keyof PlatformSettingsState, checked)}
                        />
                        {field.description && <Label htmlFor={field.id} className="text-xs text-muted-foreground font-normal">{field.description}</Label>}
                     </div>
                  )}
                  {field.type === "select" && (
                    <Select
                      value={settings[field.id as keyof PlatformSettingsState] as string}
                      onValueChange={(value) => handleInputChange(field.id as keyof PlatformSettingsState, value)}
                    >
                      <SelectTrigger id={field.id}>
                        <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
                      </SelectTrigger>
                      <SelectContent>
                        {field.options?.map(option => (
                          <SelectItem key={option} value={option}>{option.charAt(0).toUpperCase() + option.slice(1).replace(/_/g, ' ')}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                  {field.type === "file" && (
                    <Input id={field.id} type="file" />
                  )}
                  {field.type !== "switch" && field.description && <p className="text-xs text-muted-foreground pt-1">{field.description}</p>}
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Separator className="my-8" />

      <div className="flex justify-end">
        <Button 
          onClick={handleSaveSettings} 
          className="bg-accent text-accent-foreground hover:bg-accent/90"
          size="lg"
        >
          <Save className="mr-2 h-5 w-5" /> Save All Settings
        </Button>
      </div>
    </div>
  );
}
