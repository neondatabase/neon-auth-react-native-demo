import 'server-only';

import { Pool } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set');
}

export const neonPool = new Pool({
    connectionString: process.env.DATABASE_URL,
});
