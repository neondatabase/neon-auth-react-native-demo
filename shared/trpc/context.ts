import type { User } from '../user';
import { CurrentServerUser, StackServerApp } from '@stackframe/stack';
import { getUserDetails } from '../actions';

export type Context = {
    user: User | null;
    stackServerUser: CurrentServerUser | null;
};

const stackServerApp = new StackServerApp({
    tokenStore: 'nextjs-cookie',
});

export async function createContext(): Promise<Context> {
    const user = await stackServerApp.getUser();
    if (!user) {
        // User not found - bail early
        return {
            user: null,
            stackServerUser: null,
        };
    }

    const userDetails = await getUserDetails(user.id);
    return {
        user: userDetails,
        stackServerUser: user,
    };
}
