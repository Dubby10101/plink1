# Terminal Commands Guide

This document contains the essential terminal commands to run and manage the Expo React Native application.

## Development Commands

### Start Development Server
```bash
npm run dev
```
This command starts the Expo development server with telemetry disabled. The app will be available at:
- Web: http://localhost:8081
- Mobile: Scan QR code with Expo Go app

### Alternative Start Command
```bash
npx expo start
```
Standard Expo start command (with telemetry enabled)

### Start with Specific Platform
```bash
npx expo start --web
```
Start only for web platform

```bash
npx expo start --ios
```
Start for iOS simulator

```bash
npx expo start --android
```
Start for Android emulator

## Build Commands

### Build for Web
```bash
npm run build:web
```
Exports the app for web deployment

### Build Development Client
```bash
npx expo install expo-dev-client
npx expo run:ios
```
For iOS development build

```bash
npx expo install expo-dev-client
npx expo run:android
```
For Android development build

## Package Management

### Install Dependencies
```bash
npm install
```
Install all project dependencies

### Install New Package
```bash
npx expo install <package-name>
```
Install Expo-compatible packages

### Update Dependencies
```bash
npx expo install --fix
```
Update to compatible versions

## Development Tools

### Clear Cache
```bash
npx expo start --clear
```
Start with cleared Metro cache

### Reset Project
```bash
npx expo start --reset-cache
```
Reset Metro bundler cache

### Lint Code
```bash
npm run lint
```
Run ESLint on the project

## Expo CLI Commands

### Check Project Status
```bash
npx expo doctor
```
Diagnose project issues

### View Project Info
```bash
npx expo config
```
Display project configuration

### Install Expo CLI Globally (Optional)
```bash
npm install -g @expo/cli
```
Install Expo CLI globally for shorter commands

## Platform-Specific Testing

### Test on iOS Simulator
1. Install Xcode and iOS Simulator
2. Run: `npx expo start --ios`

### Test on Android Emulator
1. Install Android Studio and create AVD
2. Run: `npx expo start --android`

### Test on Physical Device
1. Install Expo Go app from App Store/Play Store
2. Run: `npm run dev`
3. Scan QR code with Expo Go

## Troubleshooting Commands

### Clear All Caches
```bash
npx expo start --clear
rm -rf node_modules
npm install
```

### Reset Metro Cache
```bash
npx expo r -c
```

### Check Expo Version
```bash
npx expo --version
```

### Update Expo CLI
```bash
npm install -g @expo/cli@latest
```

## Environment Setup

### Check Node Version
```bash
node --version
```
Ensure Node.js 18+ is installed

### Check npm Version
```bash
npm --version
```

### Install Watchman (macOS)
```bash
brew install watchman
```
Improves file watching performance

## Production Deployment

### EAS Build Setup
```bash
npm install -g eas-cli
eas login
eas build:configure
```

### Build for App Stores
```bash
eas build --platform ios
eas build --platform android
```

### Submit to App Stores
```bash
eas submit --platform ios
eas submit --platform android
```

## Quick Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build:web` | Build for web |
| `npx expo start --clear` | Start with cache cleared |
| `npx expo doctor` | Diagnose issues |
| `npx expo install <package>` | Install compatible package |

## Notes

- Always use `npx expo install` instead of `npm install` for Expo packages
- The development server runs on port 8081 by default
- Use `--tunnel` flag if you need to test on a device not on the same network
- Metro bundler cache is stored in `node_modules/.cache/metro`