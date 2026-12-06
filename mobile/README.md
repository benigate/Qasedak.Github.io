# Qasedak mobile app

This is the shared Android/iOS application project for Qasedak. It packages the current Qasedak interface and application logic locally inside a native Capacitor shell; it does **not** load the public website URL in a browser tab.

## What is reused

The mobile bundle is synchronized from the existing site files at the repository root:

- `index.html`
- `style.css`
- `app.js`
- `icon.svg`
- `manifest.webmanifest`

The Appwrite endpoint, project, database, account flow, and existing user data remain the same. No backend schema or account migration is part of this project.

## Build locally

Requirements: Node.js 22+, Android Studio + Android SDK for Android, and macOS + Xcode for iOS.

```sh
cd mobile
npm install
npm run sync:web
npx cap add android
npx cap add ios
npx cap sync
```

Open the native projects:

```sh
npx cap open android
npx cap open ios
```

## Automated builds

GitHub Actions workflows in `.github/workflows/` build:

- An installable Android debug APK.
- An iOS Simulator build artifact.

The iOS simulator artifact is for the simulator, not direct installation on a physical iPhone. A signed iPhone IPA and App Store/TestFlight distribution require an Apple Developer team, signing certificate, provisioning profile, and corresponding CI secrets. Those credentials have deliberately not been fabricated or committed.

## Appwrite and signup integration

The app continues to use the existing Appwrite project from the shared JavaScript client. Before distributing native builds, validate sign-in, session restoration, realtime messaging, media uploads, and signup on actual Android and iOS devices. Cloudflare Turnstile signup behavior inside native WebViews also needs a device-level check. No Appwrite platform settings are changed by this scaffold.

## Important implementation note

Capacitor gives Qasedak native Android and iOS application packages while reusing the existing web UI and business logic locally. It is a hybrid app architecture. A fully native Flutter/Swift/Kotlin interface would be a separate UI rewrite and is not silently represented as completed here.
