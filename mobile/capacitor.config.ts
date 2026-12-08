import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.qasedak.app',
  appName: 'Qasedak',
  webDir: 'www',
  bundledWebRuntime: false,
  backgroundColor: '#0b0d1b',
  server: {
    androidScheme: 'https',
    iosScheme: 'capacitor'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#0b0d1b',
      showSpinner: false
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#0b0d1b',
      overlaysWebView: false
    },
    Keyboard: {
      resize: 'native',
      style: 'DARK'
    }
  }
};

export default config;
