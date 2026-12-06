import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.qasedak.app',
  appName: 'Qasedak',
  webDir: 'www',
  bundledWebRuntime: false,
  backgroundColor: '#101a16',
  server: {
    androidScheme: 'https',
    iosScheme: 'capacitor'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#101a16',
      showSpinner: false
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#17251f',
      overlaysWebView: false
    },
    Keyboard: {
      resize: 'native',
      style: 'DARK'
    }
  }
};

export default config;
