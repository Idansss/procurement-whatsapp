# Procurement WhatsApp Mobile App

React Native mobile application built with Expo and Expo Router.

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web
```

## Features

- **Authentication**: Login with MFA support
- **Dashboard**: Overview of key metrics and activities
- **Real-time Chat**: WebSocket-based messaging
- **Vendor Management**: Browse and manage vendors on the go
- **Approvals**: Quick approval/rejection of requests
- **Push Notifications**: Real-time alerts

## Project Structure

```
mobile/
├── app/                # Expo Router pages
│   ├── (tabs)/        # Tab navigation screens
│   ├── _layout.tsx    # Root layout
│   ├── index.tsx      # Splash/loading screen
│   └── login.tsx      # Login screen
├── assets/            # Images, fonts, etc.
└── package.json
```

## Building for Production

```bash
# Build for iOS
npx eas build --platform ios

# Build for Android
npx eas build --platform android
```

## Environment Variables

Create a `.env` file:

```
API_URL=https://api.procurementwhatsapp.com
WS_URL=wss://api.procurementwhatsapp.com
```

