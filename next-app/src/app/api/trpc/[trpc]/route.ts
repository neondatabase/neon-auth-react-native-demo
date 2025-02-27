import { createContext } from 'shared/trpc/context';
import { appRouter } from 'shared/trpc';
import { fetchRequestHandler } from '@trpc/server/adapters/fetch';

const handler = (req: Request) =>
    fetchRequestHandler({
        router: appRouter,
        endpoint: '/api/trpc',
        req,
        createContext,
    });

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const PUT = handler;
export const DELETE = handler;
