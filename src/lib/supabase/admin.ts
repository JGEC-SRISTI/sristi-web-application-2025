import { createClient } from '@supabase/supabase-js';

// This file should ONLY be used in API routes (server-side)
// NEVER import this in client-side components

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY; // NOT NEXT_PUBLIC_

if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error('Missing Supabase environment variables for admin client');
}

// Create admin client with service role key (server-side only)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false
    }
});
