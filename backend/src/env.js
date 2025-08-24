import zod from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = zod.object(
    {
        PORT: zod.number().min(3000).max(52000).optional().default(8000),
    },
    'Schema must be maintained.'
);

const parsedData = zod.safeParse(envSchema, process.env);

if (parsedData.error) {
    throw Error(parsedData.error);
}

export const env = parsedData.data;
