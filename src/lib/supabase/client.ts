
'use client';

import { createClient as createSupabaseClient } from '@supabase/supabase-js';

// Note: supabase-js is isomorphic, so it can be used in both browser and server environments.
export function createClient() {
  // Create a supabase client on the browser with project's credentials
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
