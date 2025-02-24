import { createTRPCProxyClient, httpBatchLink } from '@trpc/client';
import type { AppRouter } from 'shared/trpc';
import { headers } from './headers';

const trpcClient = createTRPCProxyClient<AppRouter>({
    links: [httpBatchLink({ url: `${process.env.NEXT_URL}/api/trpc`, headers })],
});

export default trpcClient;
