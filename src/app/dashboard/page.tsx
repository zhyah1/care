
import HealthSummaryCard from '@/components/HealthSummaryCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, Pill, TestTube2, TrendingUp, Lightbulb, User, ActivityIcon, FileText } from 'lucide-react';
import HealthTrendsChart from '@/components/HealthTrendsChart'; 
import Link from 'next/link';
import { Button } from '@/components/ui/button';

// Example function to fetch data (replace with actual API call)
async function getDashboardData() {
  // Mock data for demonstration
  return {
    userName: "Jane Doe",
    appointments: { 
      count: 2, 
      next: { date: '2024-12-15', doctor: 'Dr. Smith', type: 'Check-up', time: '10:00 AM' },
      upcoming: [
        { id: 'appt1', date: '2024-12-15', doctor: 'Dr. Smith', type: 'Check-up', time: '10:00 AM' },
        { id: 'appt2', date: '2025-01-10', doctor: 'Dr. Lee', type: 'Follow-up', time: '02:30 PM' },
      ]
    },
    medications: { 
      count: 3, 
      active: [
        { id: 'med1', name: 'Lisinopril', dosage: '10mg', needsRefill: true },
        { id: 'med2', name: 'Metformin', dosage: '500mg', needsRefill: false },
        { id: 'med3', name: 'Atorvastatin', dosage: '20mg', needsRefill: false },
      ],
      refillNeededCount: 1,
    },
    latestLab: { 
      name: 'Cholesterol Panel', 
      results: [
        { test: 'Total Cholesterol', value: 180, unit: 'mg/dL', trend: 'stable' },
        { test: 'LDL', value: 100, unit: 'mg/dL', trend: 'improving' },
        { test: 'HDL', value: 50, unit: 'mg/dL', trend: 'stable' },
      ],
      date: '2024-11-01' 
    },
    profileSummary: {
      activeConditions: 2, // e.g., Hypertension, Type 2 Diabetes
      allergiesCount: 1, // e.g., Peanuts
      lastVitalsDate: '2024-11-28' // Assuming vitals captured in preconsultation
    },
    fitnessSummary: {
      stepsToday: 7500,
      stepsGoal: 10000,
      activeMinutesToday: 45,
      activeMinutesGoal: 60,
      weeklyGoalMetRatio: '3/5 days',
    },
    reportSummary: {
      unreadCount: 1,
      lastUploadedDate: '2024-11-20',
      recentReportName: 'Blood Test Results - CBC'
    },
    healthTrends: [
      { month: "Aug", steps: 7200, sleep: 6.8, mood: 3 },
      { month: "Sep", steps: 8500, sleep: 7.5, mood: 4 },
      { month: "Oct", steps: 7800, sleep: 7.1, mood: 4 },
      { month: "Nov", steps: 8200, sleep: 7.3, mood: 5 },
      { month: "Dec", steps: 7500, sleep: 7.0, mood: 3 },
    ],
  };
}

interface DashboardInsight {
  id: string;
  text: string;
  category: 'Appointments' | 'Medications' | 'Labs' | 'Fitness' | 'Profile' | 'Reports' | 'General';
  link?: string;
  linkText?: string;
}

function generateInsights(data: Awaited<ReturnType<typeof getDashboardData>>): DashboardInsight[] {
  const insights: DashboardInsight[] = [];

  // Appointment insights
  if (data.appointments.next) {
    insights.push({
      id: 'apptNext',
      text: `Your next appointment is a ${data.appointments.next.type} with ${data.appointments.next.doctor} on ${data.appointments.next.date} at ${data.appointments.next.time}.`,
      category: 'Appointments',
      link: '/find-a-doctor', // Or a specific appointment detail page if exists
      linkText: 'View Appointments'
    });
  }

  // Medication insights
  const medsToRefill = data.medications.active.filter(med => med.needsRefill);
  if (medsToRefill.length > 0) {
    insights.push({
      id: 'medRefill',
      text: `${medsToRefill.map(m => m.name).join(', ')} may need a refill soon.`,
      category: 'Medications',
      link: '/profile/medications',
      linkText: 'Check Medications'
    });
  }

  // Lab insights
  const improvingLabs = data.latestLab.results.filter(r => r.trend === 'improving');
  if (improvingLabs.length > 0) {
     insights.push({
      id: 'labImprove',
      text: `Positive trend noted: Your ${improvingLabs.map(r => r.test).join(', ')} levels are improving. Keep up the good work!`,
      category: 'Labs',
      link: '/check-a-report', // Assuming labs are part of reports
      linkText: 'View Lab Details'
    });
  } else {
    insights.push({
      id: 'labStable',
      text: `Your latest lab results from ${data.latestLab.date} (e.g., Total Cholesterol: ${data.latestLab.results[0].value} ${data.latestLab.results[0].unit}) are stable.`,
      category: 'Labs',
      link: '/check-a-report',
      linkText: 'View Lab Details'
    });
  }

  // Fitness insights
  if (data.fitnessSummary.stepsToday < data.fitnessSummary.stepsGoal) {
    insights.push({
      id: 'fitnessSteps',
      text: `You're at ${data.fitnessSummary.stepsToday} steps today. Only ${data.fitnessSummary.stepsGoal - data.fitnessSummary.stepsToday} more to reach your goal!`,
      category: 'Fitness',
      link: '/fitness-insights',
      linkText: 'Log Activity'
    });
  } else {
     insights.push({
      id: 'fitnessGoalMet',
      text: `Great job reaching your step goal today (${data.fitnessSummary.stepsToday} steps)!`,
      category: 'Fitness',
      link: '/fitness-insights',
      linkText: 'View Fitness'
    });
  }

  // Profile insights
  if (data.profileSummary.activeConditions > 0) {
    insights.push({
      id: 'profileConditions',
      text: `Remember to manage your ${data.profileSummary.activeConditions} active condition(s). Stay proactive with your health plan.`,
      category: 'Profile',
      link: '/profile/conditions',
      linkText: 'View Conditions'
    });
  }

  // Report insights
  if (data.reportSummary.unreadCount > 0) {
    insights.push({
      id: 'reportUnread',
      text: `You have ${data.reportSummary.unreadCount} unread report(s), including "${data.reportSummary.recentReportName}".`,
      category: 'Reports',
      link: '/check-a-report',
      linkText: 'Review Reports'
    });
  }
  
  // Generic Well-being
   insights.push({
      id: 'wellbeingTip',
      text: "Don't forget to take a few moments for mindfulness today. Even 5 minutes can make a difference.",
      category: 'General',
      link: '/well-being',
      linkText: 'Explore Well-being'
    });


  return insights.slice(0, 5); // Limit to 5 insights for brevity
}


export default async function DashboardPage() {
  const data = await getDashboardData();
  const aiInsights = generateInsights(data);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground">Welcome back, {data.userName}!</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <HealthSummaryCard 
          title="Upcoming Appointments" 
          content={data.appointments.count}
          footer={data.appointments.next ? `Next: ${data.appointments.next.date}, ${data.appointments.next.doctor}` : 'No upcoming appointments'}
          icon={CalendarDays}
        />
        <HealthSummaryCard 
          title="Active Medications" 
          content={data.medications.count}
          footer={data.medications.refillNeededCount > 0 ? `${data.medications.active.find(m=>m.needsRefill)?.name} needs refill` : "All meds stocked"}
          icon={Pill}
        />
        <HealthSummaryCard 
          title="Latest Lab Result" 
          content={`${data.latestLab.results[0].value} ${data.latestLab.results[0].unit}`}
          footer={`${data.latestLab.results[0].test} on ${data.latestLab.date} (${data.latestLab.results[0].trend})`}
          icon={TestTube2}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              Health Trends
            </CardTitle>
            <CardDescription>Monthly average steps and sleep duration (mood simulated).</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] p-6">
            {/* Assuming HealthTrendsChart can take 'mood' or a generic third metric */}
            <HealthTrendsChart data={data.healthTrends.map(t => ({ month: t.month, steps: t.steps, sleep: t.sleep, genericMetric: t.mood }))} />
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-6 w-6 text-primary" />
              AI Insights & Actions
            </CardTitle>
            <CardDescription>Personalized recommendations and quick actions.</CardDescription>
          </CardHeader>
          <CardContent>
            {aiInsights.length > 0 ? (
              <ul className="space-y-4">
                {aiInsights.map((insight) => (
                  <li key={insight.id} className="p-3 border rounded-md bg-card hover:shadow-md transition-shadow">
                    <p className="text-sm text-foreground/90 mb-1">{insight.text}</p>
                    {insight.link && insight.linkText && (
                       <Button variant="link" size="sm" asChild className="p-0 h-auto text-xs text-accent hover:text-accent/80">
                        <Link href={insight.link}>{insight.linkText} &rarr;</Link>
                      </Button>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground text-center">No specific insights at the moment. Keep your profile updated!</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Summaries Section */}
       <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-6 w-6 text-primary" />
            Profile & Activity Quick View
          </CardTitle>
          <CardDescription>A snapshot of your key health profile and recent activity.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="p-3 border rounded-md">
            <h4 className="font-semibold text-primary mb-1">Profile Status</h4>
            <p>Active Conditions: {data.profileSummary.activeConditions}</p>
            <p>Allergies: {data.profileSummary.allergiesCount}</p>
            <p>Last Vitals: {data.profileSummary.lastVitalsDate}</p>
          </div>
          <div className="p-3 border rounded-md">
            <h4 className="font-semibold text-primary mb-1">Today's Fitness</h4>
            <p>Steps: {data.fitnessSummary.stepsToday} / {data.fitnessSummary.stepsGoal}</p>
            <p>Active Time: {data.fitnessSummary.activeMinutesToday} / {data.fitnessSummary.activeMinutesGoal} mins</p>
            <p>Weekly Goal: {data.fitnessSummary.weeklyGoalMetRatio}</p>
          </div>
          <div className="p-3 border rounded-md">
            <h4 className="font-semibold text-primary mb-1">Reports</h4>
            <p>Unread: {data.reportSummary.unreadCount}</p>
            <p>Last Upload: {data.reportSummary.lastUploadedDate}</p>
            <p>Latest: {data.reportSummary.recentReportName}</p>
          </div>
        </CardContent>
      </Card>

    </div>
  );
}

    