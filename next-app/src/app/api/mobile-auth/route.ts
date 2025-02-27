import { stackServerApp } from '@/stack';
import { cookies } from 'next/headers';

const nextUrl = process.env.EXPO_PUBLIC_NEXT_URL;

export async function GET() {
    const user = await stackServerApp.getUser();
    if (!user) {
        return Response.redirect(new URL('/handler/sign-in', nextUrl));
    }

    const stackAccessToken = (await cookies()).get('stack-access')!.value;
    return Response.redirect(
        new URL(`/api/mobile-auth/loopback?stackAccessCookie=${encodeURIComponent(stackAccessToken)}`, nextUrl),
    );
}
