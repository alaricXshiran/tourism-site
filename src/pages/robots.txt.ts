import { hosting } from '../config/site';
import { asset } from '../lib/helpers';

export const GET = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(asset('sitemap-index.xml'), hosting.site).href}\n`);
