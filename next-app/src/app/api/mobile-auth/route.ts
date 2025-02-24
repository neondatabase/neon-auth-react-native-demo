import { stackServerApp } from '@/stack';
import { cookies } from 'next/headers';

export async function GET(req: Request) {
    const user = await stackServerApp.getUser();
    if (!user) {
        return Response.redirect(new URL('/handler/sign-in', req.url));
    }

    const stackAccessToken = (await cookies()).get('stack-access')!.value;
    return Response.redirect(
        new URL(`/api/mobile-auth/loopback?stackAccessCookie=${encodeURIComponent(stackAccessToken)}`, req.url),
    );
}
