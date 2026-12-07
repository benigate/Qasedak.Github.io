import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.qasedak.app',
  appName: 'Qasedak',
  webDir: 'www',
  bundledWebRuntime: false,
  backgroundColor: '#101126',
  server: {
    androidScheme: 'https',
    iosScheme: 'capacitor'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#101126',
      showSpinner: false
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#17172d',
      overlaysWebView: false
    },
    Keyboard: {
      resize: 'native',
      style: 'DARK'
    }
  }
};

export default config;
