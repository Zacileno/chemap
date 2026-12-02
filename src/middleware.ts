import { defineMiddleware } from 'astro:middleware';
import { pevneMezery } from './lib/pevneMezery';

/** Runs at build time for every page and adds Czech non-breaking spaces to the HTML. */
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  // The content admin (Sanity Studio) is an app, not a page with Czech text.
  if (context.url.pathname.startsWith('/admin')) return response;
  if (!response.headers.get('content-type')?.includes('text/html')) return response;

  const html = await response.text();
  return new Response(pevneMezery(html), {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
});
