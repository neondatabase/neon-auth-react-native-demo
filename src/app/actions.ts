'use server';

import { neonPool } from '@/singletons/database';

export async function getUserDetails(userId: string | undefined) {
    if (!process.env.DATABASE_URL) {
        throw new Error('DATABASE_URL is not set');
    }

    if (!userId) {
        return null;
    }

    const [user] = (await neonPool.query('SELECT * FROM neon_auth.users_sync WHERE id = $1', [userId])).rows;
    return user as {
        id: string;
        name: string | null;
        email: string | null;
        created_at: string | null;
        updated_at: string | null;
        deleted_at: string | null;
        raw_json: {
            profile_image_url: string | null;
        };
    } | null;
}
