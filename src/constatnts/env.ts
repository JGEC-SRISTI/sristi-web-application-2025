import zod from "zod";

const env_schema = zod.object({
	SUPABASE_URL: zod.string().url(),
	SUPABASE_ANON_KEY: zod.string().min(1),
	SUPABASE_SERVICE_ROLE_KEY: zod.string().min(1),
	BASE_URL: zod.string().url(),
	MIN_TEAM_MEMBERS: zod.number().min(2).default(2),
	MAX_TEAM_MEMBERS: zod.number().max(100).default(10),
	FULL_PACKAGE_AMOUNT: zod.number().min(1).default(1000),
	// NEXT_PUBLIC_RAZORPAY_KEY_ID: zod.string().min(3),
	// RAZORPAY_KEY_SECRET: zod.string(),
});

const _env = env_schema.safeParse({
	SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
	SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
	SUPABASE_SERVICE_ROLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY,
	BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
	MIN_TEAM_MEMBERS: process.env.NEXT_PUBLIC_MIN_TEAM_MEMBERS
		? parseInt(process.env.NEXT_PUBLIC_MIN_TEAM_MEMBERS, 10)
		: undefined,
	MAX_TEAM_MEMBERS: process.env.NEXT_PUBLIC_MAX_TEAM_MEMBERS
		? parseInt(process.env.NEXT_PUBLIC_MAX_TEAM_MEMBERS, 10)
		: undefined,
	FULL_PACKAGE_AMOUNT: process.env.NEXT_PUBLIC_FULL_PACKAGE_AMOUNT
		? parseInt(process.env.NEXT_PUBLIC_FULL_PACKAGE_AMOUNT, 10)
		: undefined,
	// NEXT_PUBLIC_RAZORPAY_KEY_ID: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
	// RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET,
});

if (!_env.success) {
	console.error(
		"❌ Invalid environment variables: ",
		_env.error.format((issue) => `${issue.path.join(".")}: ${issue.message}`)
	);
	throw new Error("Invalid environment variables");
}

export const env = _env.data;
