import { createBrowserClient } from '@supabase/ssr';
import { env } from '@/constatnts/env'

const supabase_url = env.SUPABASE_URL;
const supabase_anon_key = env.SUPABASE_ANON_KEY;

export const supabase = createBrowserClient(supabase_url!, supabase_anon_key!, {
    auth: {
        persistSession: true,
        autoRefreshToken: true,
    }
});
