# Skyward

A premium, cross-platform weather application built with Expo, React Native, and Open-Meteo API.

## Features
- Real-time weather data and 7-day forecast.
- Air Quality Index (AQI) integration.
- Interactive weather map.
- Lifestyle recommendations (Clothing, Activity Indices).
- Premium dark-mode UI with bottom navigation.

## Getting Started

### Prerequisites
- Node.js (v18 or newer)
- npm or yarn
- Expo Go app on your mobile device (for development)

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

---

## Deployment & Build Guide

### 1. Build Android APK (using EAS)
To generate an APK for Android testing:

1. Install EAS CLI:
   ```bash
   npm install -g eas-cli
   ```
2. Log in to your Expo account:
   ```bash
   eas login
   ```
3. Configure the project:
   ```bash
   eas build:configure
   ```
4. Build the APK (Preview profile):
   ```bash
   eas build --platform android --profile preview
   ```
   *Note: This will provide a download link for the APK once completed.*

### 2. Deploy to Vercel (for iOS & Web access)
You can host the web version of the app on Vercel to access it from any browser (including iOS Safari).

1. Export the project for web:
   ```bash
   npx expo export --platform web
   ```
2. Install Vercel CLI (optional):
   ```bash
   npm install -g vercel
   ```
3. Deploy the `dist` folder:
   - Link your project to Vercel via the [Vercel Dashboard](https://vercel.com).
   - Set the **Output Directory** to `dist`.
   - Alternatively, use the CLI:
     ```bash
     vercel deploy --prod
     ```
4. Open the generated Vercel URL on your iOS device to use the app.

---

## Technical Stack
- **Framework**: Expo / React Native
- **Navigation**: React Navigation (Bottom Tabs)
- **Styling**: NativeWind (Tailwind CSS)
- **State Management**: Zustand
- **API**: Open-Meteo (Weather, Geocoding, Air Quality)
- **Icons**: Lucide React Native
# Skyward
# Skyward
