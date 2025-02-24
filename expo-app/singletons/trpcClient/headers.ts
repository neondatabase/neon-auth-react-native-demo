import AsyncLocalStorage from '@react-native-async-storage/async-storage';

let cookie = AsyncLocalStorage.getItem('cookie');

export async function headers() {
    const cookieRes = await cookie;
    if (!cookieRes) {
        return {};
    }

    return {
        Cookie: cookieRes,
    };
}

export async function setStackAccess(accessToken: string | null) {
    cookie = Promise.resolve(accessToken);
    if (accessToken) {
        // Turn it into a cookie and then write it to the storage
        const cookieVal = `stack-access=${encodeURIComponent(accessToken)}`;
        await AsyncLocalStorage.setItem('cookie', cookieVal);
    } else {
        // Delete the cookie
        await AsyncLocalStorage.removeItem('cookie');
    }
}
