import { dev } from '$app/environment';
import { injectAnalytics } from '@vercel/analytics/sveltekit';
import { injectSpeedInsights } from '@vercel/speed-insights/sveltekit';

export const prerender = true;
export const trailingSlash = 'never';

injectAnalytics({ mode: dev ? 'development' : 'production' });
injectSpeedInsights();
