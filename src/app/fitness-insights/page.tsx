
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dumbbell, TrendingUp, Zap, Target, ArrowLeft } from "lucide-react";
import HealthTrendsChart from '@/components/HealthTrendsChart'; // Re-using dashboard chart for now
import { useState, useEffect } from 'react';
import Link from 'next/link';

// Mock data for demonstration, similar to dashboard
const fitnessData = {
  dailySteps: { current: 8540, goal: 10000, unit: "steps" },
  activeMinutes: { current: 45, goal: 60, unit: "minutes" },
  caloriesBurned: { current: 350, goal: 500, unit: "kcal" },
  healthTrends: [
    { month: "Jan", steps: 7000, sleep: 7.5, activeTime: 30 },
    { month: "Feb", steps: 7500, sleep: 7.0, activeTime: 35 },
    { month: "Mar", steps: 8000, sleep: 7.2, activeTime: 40 },
    { month: "Apr", steps: 7200, sleep: 6.8, activeTime: 38 },
    { month: "May", steps: 8500, sleep: 7.5, activeTime: 45 },
  ],
};


export default function FitnessInsightsPage() {
  const [dashboardUrl, setDashboardUrl] = useState<string>('/dashboard');

  useEffect(() => {
    const sessionString = localStorage.getItem('currentUserSession');
    if (sessionString) {
      try {
        const session = JSON.parse(sessionString);
        let url = '/dashboard'; // Default for patient
        if (session.role === 'doctor') {
          url = '/doctor-dashboard';
        } else if (session.role === 'hospital') {
          url = '/hospital-dashboard';
        } else if (session.role === 'admin') {
          url = '/admin-dashboard';
        }
        setDashboardUrl(url);
      } catch (e) {
        console.error("Error parsing session for dashboard URL", e);
        setDashboardUrl('/dashboard');
      }
    } else {
      setDashboardUrl('/dashboard');
    }
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Dumbbell className="h-8 w-8 text-primary" />
          Fitness Insights
        </h1>
        {dashboardUrl && (
            <Button variant="outline" asChild>
                <Link href={dashboardUrl}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to My Dashboard
                </Link>
            </Button>
        )}
        {/* <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Log Workout
        </Button> */}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-primary">Daily Steps</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{fitnessData.dailySteps.current.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Goal: {fitnessData.dailySteps.goal.toLocaleString()} {fitnessData.dailySteps.unit}</p>
          </CardContent>
        </Card>
         <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-primary">Active Minutes</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{fitnessData.activeMinutes.current}</div>
            <p className="text-xs text-muted-foreground">Goal: {fitnessData.activeMinutes.goal} {fitnessData.activeMinutes.unit}</p>
          </CardContent>
        </Card>
         <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-primary">Calories Burned</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{fitnessData.caloriesBurned.current}</div>
            <p className="text-xs text-muted-foreground">Goal: {fitnessData.caloriesBurned.goal} {fitnessData.caloriesBurned.unit}</p>
          </CardContent>
        </Card>
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-primary" />
            Activity Trends
          </CardTitle>
          <CardDescription>Analyze your fitness activity trends over time.</CardDescription>
        </CardHeader>
        <CardContent className="h-[350px] p-6">
           <HealthTrendsChart data={fitnessData.healthTrends.map(item => ({ month: item.month, steps: item.steps, sleep: item.activeTime }))} />
           <p className="text-xs text-muted-foreground mt-2 text-center">Displaying active time as 'sleep' in chart for demo purposes.</p>
        </CardContent>
      </Card>

       <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>AI Fitness Coach</CardTitle>
          <CardDescription>Personalized insights and recommendations based on your activity.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This section will provide AI-driven insights based on your fitness data,
            offering tips for improvement and goal achievement.
          </p>
          <div className="mt-6 p-6 border-dashed border-2 border-muted-foreground/30 rounded-lg text-center">
            <p className="text-muted-foreground">AI-generated fitness advice will appear here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
