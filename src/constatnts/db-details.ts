import zod from "zod";

const env_schema = zod.object({
	tables: zod.object({
		SAVED_USER_TABLE: zod.string().min(1),
		ONLINE_PAYMENTS: zod.string().min(1),
		// INDIVIDUAL_PAYMENTS: zod.string().min(1),
		USER_EVENT_PAIRS: zod.string().min(1),
		TEAMS_TABLE: zod.string().min(1),
		TEAMS_USERS_TABLE: zod.string().min(1),
	}),
});

const _env = env_schema.safeParse({
	tables: {
		SAVED_USER_TABLE: process.env.NEXT_PUBLIC_SAVED_USER_TABLE,
		ONLINE_PAYMENTS: process.env.NEXT_PUBLIC_ONLINE_PAYMENTS,
		// INDIVIDUAL_PAYMENTS: process.env.NEXT_PUBLIC_INDIVIDUAL_PAYMENTS,
		USER_EVENT_PAIRS: process.env.NEXT_PUBLIC_USER_EVENT_PAIRS,
		TEAMS_TABLE: process.env.NEXT_PUBLIC_TEAMS_TABLE,
		TEAMS_USERS_TABLE: process.env.NEXT_PUBLIC_TEAMS_USERS_TABLE,
	},
});

if (!_env.success) {
	console.error(
		"❌ Invalid environment variables: ",
		_env.error.format((issue) => `${issue.path.join(".")}: ${issue.message}`)
	);
	throw new Error("Invalid environment variables");
}

export const db = _env.data;
