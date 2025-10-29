import { createBrowserClient } from "@supabase/ssr";
import { env } from "@/constatnts/env";

const supabase_url = env.SUPABASE_URL;
const supabase_anon_key = env.SUPABASE_ANON_KEY;

// Client-side Supabase client with ANON key only
// For actual data operations, use API routes instead
export const supabase = createBrowserClient(supabase_url!, supabase_anon_key!, {
	auth: {
		persistSession: true,
		autoRefreshToken: true,
	},
});
