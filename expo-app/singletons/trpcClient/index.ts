import { createTRPCProxyClient, httpBatchLink, loggerLink } from '@trpc/client';
import type { AppRouter } from 'shared/trpc';
import { headers } from './headers';

const trpcClient = createTRPCProxyClient<AppRouter>({
    links: [
        loggerLink({
            enabled: (opts) =>
                (process.env.NODE_ENV === 'development' && typeof window !== 'undefined') ||
                (opts.direction === 'down' && opts.result instanceof Error),
        }),
        httpBatchLink({ url: `${process.env.EXPO_PUBLIC_NEXT_URL}/api/trpc`, headers }),
    ],
});

export default trpcClient;
