import zod from "zod";

const env_schema = zod.object({
	tables: zod.object({
		SAVED_USER_TABLE: zod.string().min(1),
		ONLINE_PAYMENTS: zod.string().min(1),
		EVENT_TABLE: zod.string().min(1),
		USER_EVENT_PAIRS: zod.string().min(1),
		POSSIBLE_EVENTS_USERS_PAIR: zod.string().min(1),
		TEAMS_TABLE: zod.string().min(1),
		TEAMS_USERS_TABLE: zod.string().min(1),
		TEAMS_EVENTS_PAIR: zod.string().min(1),
		LEADS_USERS_TABLE: zod.string().min(1),
		EVENT_IMAGES: zod.string().min(1),
		EVENT_BROCHURE: zod.string().min(1),
		DISCOUNT_COUPONS: zod.string().min(1),
		PARTICIPATION_KEY: zod.string().min(1),
	}),
});

const _env = env_schema.safeParse({
	tables: {
		SAVED_USER_TABLE: process.env.NEXT_PUBLIC_SAVED_USER_TABLE,
		ONLINE_PAYMENTS: process.env.NEXT_PUBLIC_ONLINE_PAYMENTS,
		EVENT_TABLE: process.env.NEXT_PUBLIC_EVENT_TABLE,
		USER_EVENT_PAIRS: process.env.NEXT_PUBLIC_USER_EVENT_PAIRS,
		POSSIBLE_EVENTS_USERS_PAIR: process.env.NEXT_PUBLIC_POSSIBLE_EVENTS_USERS_PAIR ,
		TEAMS_TABLE: process.env.NEXT_PUBLIC_TEAMS_TABLE,
		TEAMS_USERS_TABLE: process.env.NEXT_PUBLIC_TEAMS_USERS_TABLE,
		TEAMS_EVENTS_PAIR: process.env.NEXT_PUBLIC_TEAMS_EVENTS_PAIR ,
		LEADS_USERS_TABLE: process.env.NEXT_PUBLIC_EVENT_LEADS_TABLE,
		EVENT_IMAGES: process.env.NEXT_PUBLIC_EVENT_IMAGES,
		EVENT_BROCHURE: process.env.NEXT_PUBLIC_EVENT_BROCHURE,
		DISCOUNT_COUPONS: process.env.NEXT_PUBLIC_DISCOUNT_COUPONS ,
		PARTICIPATION_KEY: process.env.NEXT_PUBLIC_PARTICIPATION_KEY ,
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
