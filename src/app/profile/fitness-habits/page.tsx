
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Activity, Dumbbell, BedDouble, Apple, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function FitnessHabitsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Activity className="h-8 w-8 text-primary" />
          Fitness Habits
        </h1>
        <Button variant="outline" asChild>
          <Link href="/profile">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Profile
          </Link>
        </Button>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Track Your Fitness Activities</CardTitle>
          <CardDescription>Log your exercise, sleep patterns, and nutrition details.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Exercise Section */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
              <Dumbbell className="h-6 w-6 text-primary" />
              Exercise
            </h3>
            <div className="space-y-4 pl-2">
               {/* Placeholder for exercise form/questions */}
              <div className="p-4 border border-dashed rounded-md">
                <p className="text-muted-foreground text-sm italic">
                  Exercise tracking form/questions will be displayed here. (e.g., Type of exercise, duration, frequency)
                </p>
              </div>
              <Button variant="outline" size="sm">
                Log/Update Exercise
              </Button>
            </div>
          </div>

          <Separator />

          {/* Sleep Section */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
              <BedDouble className="h-6 w-6 text-primary" />
              Sleep
            </h3>
            <div className="space-y-4 pl-2">
              {/* Placeholder for sleep form/questions */}
              <div className="p-4 border border-dashed rounded-md">
                <p className="text-muted-foreground text-sm italic">
                  Sleep tracking form/questions will be displayed here. (e.g., Hours per night, sleep quality)
                </p>
              </div>
              <Button variant="outline" size="sm">
                Log/Update Sleep Patterns
              </Button>
            </div>
          </div>

          <Separator />

          {/* Nutrition Section */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
              <Apple className="h-6 w-6 text-primary" />
              Nutrition
            </h3>
            <div className="space-y-4 pl-2">
              {/* Placeholder for nutrition form/questions */}
              <div className="p-4 border border-dashed rounded-md">
                <p className="text-muted-foreground text-sm italic">
                  Nutrition tracking form/questions will be displayed here. (e.g., Dietary preferences, typical meals)
                </p>
              </div>
              <Button variant="outline" size="sm">
                Log/Update Nutrition Details
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
