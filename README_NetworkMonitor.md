# Network Monitor Mobile App

A React Native mobile application that monitors internet connectivity and network quality in real-time.

## Features

- **Real-time Network Monitoring**: Checks connectivity every 5 seconds
- **Network Quality Assessment**: Measures response times and categorizes quality
- **Custom Timestamp Format**: Displays date and time as dd-mm-yyyy || hh:mm am/pm
- **Visual Quality Indicators**: Color-coded status indicators
- **Dark/Light Mode Support**: Automatically adapts to device theme
- **Connection Type Detection**: Shows WiFi, Cellular, etc.

## Quality Ratings

- **EXCELLENT**: < 50ms response time (Green)
- **GOOD**: 50-100ms response time (Light Green)
- **FAIR**: 100-200ms response time (Orange)
- **POOR**: > 200ms response time (Red)

## Installation & Setup

1. Ensure you have React Native development environment set up
2. Install dependencies:
   ```
   npm install
   ```
3. For iOS (requires macOS):
   ```
   cd ios && pod install && cd ..
   npx react-native run-ios
   ```
4. For Android:
   ```
   npx react-native run-android
   ```

## Dependencies

- `@react-native-community/netinfo`: For network state detection
- React Native 0.81.1

## How it Works

1. **NetInfo Integration**: Uses @react-native-community/netinfo to detect network state changes
2. **Ping Measurement**: Measures response time by making HTTP HEAD requests to google.com
3. **Quality Assessment**: Categorizes network quality based on response times
4. **Real-time Updates**: Updates display every 5 seconds and responds to connectivity changes
5. **Timestamp Formatting**: Shows current date and time in the specified format

## App Structure

- **Connection Status Card**: Shows if connected/disconnected with connection type
- **Network Quality Card**: Displays quality rating and response time
- **Last Updated Card**: Shows timestamp of last measurement
- **Quality Scale Card**: Reference for quality ratings

## Permissions

The app may require internet permission on Android (usually granted by default for network requests).

## Troubleshooting

- Ensure device has internet connectivity for proper testing
- On Android emulator, make sure network is properly configured
- Response times may vary based on device performance and network conditions
