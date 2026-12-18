import { countAndRedirect } from './_lib.js';
export const onRequest = (ctx) => countAndRedirect(ctx, 'portable');
