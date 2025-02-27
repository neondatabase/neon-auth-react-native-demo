import { router, procedure } from './server';

export const appRouter = router({
    getUser: procedure.query(async ({ ctx }) => ctx.user),
    logout: procedure.mutation(async ({ ctx }) => {
        try {
            await ctx.stackServerUser?.signOut();
        } catch {
            // Don't do the redirect here.
        }
    }),
});

export type AppRouter = typeof appRouter;
