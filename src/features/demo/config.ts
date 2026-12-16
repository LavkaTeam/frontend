import { DEMO_URL, PLATFORM_URL } from '@/config/site';

// Demo mode is a build-time switch for the separate demo deployment
// (demo.<domain>). Without VITE_DEMO_MODE the constant is `false`, the
// bundler drops every `isDemoMode && ...` branch and the demo code never
// reaches the production bundle.
export const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';

// Address of the real platform (see config/site.ts). Without it the demo shows
// no link to the platform.
export const prodSiteUrl: string | undefined = PLATFORM_URL;

// Only for local UI work: replaces the demo endpoints with a fake backend.
export const isDemoMock =
  import.meta.env.DEV && import.meta.env.VITE_DEMO_MOCK === 'true';

// Host of this demo deployment, shown in the sketch of the browser window on
// /demo. It comes from the demo address; the current host is the fallback.
const readDemoHost = () => {
  if (DEMO_URL) {
    try {
      return new URL(DEMO_URL).host;
    } catch {
      return DEMO_URL;
    }
  }

  // Unit tests run without a window.
  return typeof window === 'undefined' ? '' : window.location.host;
};

export const demoHost = readDemoHost();
