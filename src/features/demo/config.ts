// Demo mode is a build-time switch for the separate demo deployment
// (demo.b2bar.tech). Without VITE_DEMO_MODE the constant is `false`, the
// bundler drops every `isDemoMode && ...` branch and the demo code never
// reaches the production bundle.
export const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';

// Address of the real platform, set per deployment (the test deployment is
// *.vercel.app, production uses subdomains), never written into the code.
// Without it the demo shows no link to the platform. VITE_PROD_URL is the old
// name of the same variable and still works.
const platformUrl = (
  import.meta.env.VITE_PLATFORM_URL || import.meta.env.VITE_PROD_URL
)?.trim();

export const prodSiteUrl: string | undefined = platformUrl || undefined;

// Only for local UI work: replaces the demo endpoints with a fake backend.
export const isDemoMock =
  import.meta.env.DEV && import.meta.env.VITE_DEMO_MOCK === 'true';

// Host of this demo deployment, shown in the sketch of the browser window on
// /demo. It comes from VITE_DEMO_URL; the current host is the fallback.
const readDemoHost = () => {
  const raw = import.meta.env.VITE_DEMO_URL?.trim();
  if (raw) {
    try {
      return new URL(raw).host;
    } catch {
      return raw;
    }
  }

  // Unit tests run without a window.
  return typeof window === 'undefined' ? '' : window.location.host;
};

export const demoHost = readDemoHost();
