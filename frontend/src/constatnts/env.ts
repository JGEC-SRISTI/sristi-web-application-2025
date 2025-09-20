import zod from "zod";

const env_schema = zod.object({
    SUPABASE_URL: zod.string().url(),
    SUPABASE_ANON_KEY: zod.string().min(1),
    SUPABASE_SERVICE_ROLE_KEY: zod.string().min(1),
    BASE_URL: zod.string().url(),
});

const _env = env_schema.safeParse({
    SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY,
    BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
});

if (!_env.success) {
    console.error("❌ Invalid environment variables: ", _env.error.format(
        (issue) => `${issue.path.join(".")}: ${issue.message}`
    ));
    throw new Error("Invalid environment variables");
}

export const env = _env.data;
