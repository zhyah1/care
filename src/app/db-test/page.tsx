import { createClient } from "@/lib/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, Database } from "lucide-react";

async function testDatabaseConnection() {
  try {
    const supabase = createClient();
    // A simple query to check if we can connect and read from a table.
    // The profiles table is a good candidate as it should exist if auth is set up.
    const { data, error, count } = await supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true });

    if (error) {
      // Throw the error to be caught by the catch block
      throw new Error(error.message);
    }

    // If we get here, the connection and query were successful.
    return { success: true, message: `Successfully connected to Supabase. Found ${count ?? 0} profile(s).` };
  } catch (e: any) {
    let errorMessage = e.message;
    if (errorMessage.includes('relation "public.profiles" does not exist')) {
        errorMessage = "Connection successful, but the 'profiles' table was not found. Please ensure you have run the database schema setup script provided in the instructions."
    } else if (errorMessage.includes('fetch failed')) {
        errorMessage = "Failed to fetch from the database. This could be due to an incorrect Supabase URL, network issues, or a problem with the Supabase service."
    } else if (errorMessage.includes('Invalid API key')) {
        errorMessage = "Authentication failed. Please check if your Supabase Anon Key is correct in the .env.local file."
    }
    return { success: false, message: errorMessage };
  }
}


export default async function DbTestPage() {
  const { success, message } = await testDatabaseConnection();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
        <Database className="h-8 w-8 text-primary" />
        Database Connection Test
      </h1>
      
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Test Results
          </CardTitle>
          <CardDescription>
            This page attempts a simple query to your Supabase database to verify the connection.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className={`flex items-center p-4 rounded-md ${success ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
            {success ? (
              <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400 mr-4" />
            ) : (
              <XCircle className="h-8 w-8 text-red-600 dark:text-red-400 mr-4" />
            )}
            <div>
              <h3 className={`text-lg font-semibold ${success ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'}`}>
                {success ? 'Connection Successful' : 'Connection Failed'}
              </h3>
              <p className={`text-sm ${success ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
                {message}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
