import { neonPool } from './singletons/database';
import type { User } from './user';

export async function getUserDetails(userId: string | undefined) {
    if (!userId) {
        return null;
    }

    const [user] = (await neonPool.query('SELECT * FROM neon_auth.users_sync WHERE id = $1', [userId])).rows;
    return user as User | null;
}
