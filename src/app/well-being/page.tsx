
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Leaf, PlusCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function WellBeingPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Leaf className="h-8 w-8 text-primary" />
          Well Being
        </h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Log Activity
        </Button>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Mindfulness Minutes</CardTitle>
            <CardDescription>Track your daily meditation and mindfulness practices.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-primary">15 <span className="text-sm font-normal text-muted-foreground">minutes today</span></p>
            <Progress value={75} className="mt-2 h-2" />
            <p className="text-xs text-muted-foreground mt-1">75% of daily goal (20 mins)</p>
          </CardContent>
        </Card>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Mood Tracker</CardTitle>
            <CardDescription>Log your mood to understand patterns.</CardDescription>
          </CardHeader>
          <CardContent>
             <p className="text-2xl font-bold text-accent">Feeling Good 😊</p>
             <p className="text-xs text-muted-foreground mt-1">Last logged: 2 hours ago</p>
            {/* Placeholder for mood logging interface */}
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Your Wellness Hub</CardTitle>
          <CardDescription>Tools and resources to support your mental and physical well-being.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This section will feature tools for tracking mood, stress levels, sleep patterns, and mindfulness exercises.
            Content and functionality for well-being will be implemented here.
          </p>
           <div className="mt-6 p-6 border-dashed border-2 border-muted-foreground/30 rounded-lg text-center">
            <p className="text-muted-foreground">Interactive wellness trackers and resources will appear here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
