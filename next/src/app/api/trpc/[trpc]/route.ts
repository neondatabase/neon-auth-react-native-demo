import { createContext } from 'shared/trpc/context';
import { appRouter } from 'shared/trpc';
import { createNextApiHandler } from '@trpc/server/adapters/next';

const handler = createNextApiHandler({
    router: appRouter,
    createContext,
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const PUT = handler;
export const DELETE = handler;
