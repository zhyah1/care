
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MonitorPlay, Search } from "lucide-react";

export default function FindADoctorPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <MonitorPlay className="h-8 w-8 text-primary" />
          Find a Doctor
        </h1>
      </div>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Search for Healthcare Professionals</CardTitle>
          <CardDescription>Find doctors and specialists based on your needs and location.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex w-full max-w-lg items-center space-x-2 mx-auto mb-6">
            <Input type="text" placeholder="Search by specialty, name, or location..." className="flex-1" />
            <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/80">
              <Search className="mr-2 h-4 w-4" /> Search
            </Button>
          </div>
          <p className="text-muted-foreground text-center">
            Search results and doctor profiles will be displayed here.
            Content and functionality for finding a doctor will be implemented.
          </p>
          {/* Placeholder for search results */}
          <div className="mt-6 p-6 border-dashed border-2 border-muted-foreground/30 rounded-lg text-center">
            <p className="text-muted-foreground">Doctor listings and map integration will appear here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
