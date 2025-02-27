import { atom } from 'atomtree';
import type { User } from 'shared/user';
import trpcClient from '@/singletons/trpcClient';
import { setStackAccess } from '@/singletons/trpcClient/headers';
import { Loading } from '@/components/Loading';
import React from 'react';
import { WebView } from 'react-native-webview';
import { Platform } from 'react-native';

const userAtom = atom<User | null | undefined>(undefined);

/** Log out the currently signed in user. */
export async function logoutUser() {
    await trpcClient.logout.mutate();
    await setStackAccess(null);
    userAtom.set(null);
}

/** Get a result back from the server on the users current state. */
async function userLoadingLoop() {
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
}
userLoadingLoop();

/** Logs in the user. */
function Login() {
    // This only needs to be hooked on Android.
    const wvRef = React.useRef<WebView>(null);

    // Handle when the login is happening.
    const handleLogin = (req: { url: string }) => {
        const url = new URL(req.url);
        if (
            url.pathname === '/api/mobile-auth/loopback' ||
            (url.hostname === new URL(process.env.EXPO_PUBLIC_NEXT_URL!).hostname && url.pathname === '/')
        ) {
            // This is for us to handle.
            wvRef.current?.stopLoading();
            const stackAccessCookie = url.searchParams.get('stackAccessCookie')!;
            setStackAccess(stackAccessCookie);
            userAtom.set(undefined);
            userLoadingLoop();
            return false;
        }
        return true;
    };

    // Return the webview to do the login in.
    return (
        <WebView
            originWhitelist={['*']}
            source={{ uri: `${process.env.EXPO_PUBLIC_NEXT_URL}/api/mobile-auth` }}
            onShouldStartLoadWithRequest={Platform.OS === 'ios' ? handleLogin : undefined}
            onNavigationStateChange={Platform.OS === 'android' ? handleLogin : undefined}
            ref={Platform.OS === 'android' ? wvRef : undefined}
        />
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
