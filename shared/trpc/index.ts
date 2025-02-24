import { router, procedure } from './server';

export const appRouter = router({
    getUser: procedure.query(async ({ ctx }) => ctx.user),
    logout: procedure.mutation(async ({ ctx }) => {
        await ctx.stackServerUser?.signOut();
    }),
});

export type AppRouter = typeof appRouter;
