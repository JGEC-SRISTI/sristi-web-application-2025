import zod from "zod";

const env_schema = zod.object({
    tables: zod.object({
        TEAMS_TABLE: zod.string().min(1),
        TEAMS_USERS_TABLE: zod.string().min(1),
    })
});

const _env = env_schema.safeParse({
    tables: {
        TEAMS_TABLE: process.env.NEXT_PUBLIC_TEAMS_TABLE,
        TEAMS_USERS_TABLE: process.env.NEXT_PUBLIC_TEAMS_USERS_TABLE,
    }
});

if (!_env.success) {
    console.error("❌ Invalid environment variables: ", _env.error.format(
        (issue) => `${issue.path.join(".")}: ${issue.message}`
    ));
    throw new Error("Invalid environment variables");
}

export const db = _env.data;
