import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'g6_finalRequirement_MC_SD4A',
  webDir: 'www',
  server: {
    // Serve over http:// on Android so HTTP API calls are not blocked
    // as mixed content (the default https://localhost blocks plain HTTP requests).
    androidScheme: 'http'
  }
};

export default config;
