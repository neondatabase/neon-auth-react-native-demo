'use server';

import 'server-only';

import * as sharedActions from 'shared/actions';

export async function getUserDetails(userId: string | undefined) {
    // A re-export is needed here due to Next's inspections.
    return await sharedActions.getUserDetails(userId);
}
