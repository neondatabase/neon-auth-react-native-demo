import { atom } from 'atomtree';
import type { User } from 'shared/user';
import trpcClient from '@/singletons/trpcClient';
import { setStackAccess } from '@/singletons/trpcClient/headers';
import { Loading } from '@/components/Loading';
import { View, Text } from 'react-native';

const userAtom = atom<User | null | undefined>(undefined);

/** Log out the currently signed in user. */
export async function logoutUser() {
    await trpcClient.logout.mutate();
    await setStackAccess(null);
    userAtom.set(null);
}

/** Get a result back from the server on the users current state. */
(async () => {
    for (;;) {
        try {
            const userRes = await trpcClient.getUser.query();
            userAtom.set(userRes);
            return;
        } catch (e) {
            console.error(e);
            await new Promise((resolve) => setTimeout(resolve, 1000));
        }
    }
})();

/** Logs in the user. */
function Login() {
    return (
        <View>
            <Text>Login</Text>
        </View>
    );
}

/** Wraps a React component and only renders it if the user is authenticated. */
export function authRequired(Component: React.ComponentType<{ user: User }>) {
    return () => {
        const user = userAtom.use();
        if (user === undefined) {
            // Render a loading state
            return <Loading />;
        }

        if (user === null) {
            // Render the login page
            return <Login />;
        }

        return <Component user={user} />;
    };
}
