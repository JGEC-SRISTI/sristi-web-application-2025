import { createBrowserClient } from "@supabase/ssr";
import { env } from "@/constatnts/env";

const supabase_url = env.SUPABASE_URL;
const supabase_service_key = env.SUPABASE_SERVICE_ROLE_KEY;

export const supabase = createBrowserClient(supabase_url!, supabase_service_key!, {
	auth: {
		persistSession: true,
		autoRefreshToken: true,
	},
});
