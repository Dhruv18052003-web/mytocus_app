# Technology Stack

## Core Technologies

### Programming Languages
- **TypeScript 5.0.4**: Primary language for type-safe development with improved type inference and decorators support
- **JavaScript**: React Native runtime
- **Swift**: iOS native modules (AppDelegate.swift)
- **Kotlin/Java**: Android native modules

### Framework & Runtime
- **React 19.0.0**: UI library with concurrent rendering, automatic batching, and Actions API for better performance
- **React Native 0.79.0**: Cross-platform mobile framework with improved architecture and performance optimizations
- **Node.js 18.20.0 LTS**: Development environment (tested and recommended version)

## Key Dependencies

### Navigation
- `@react-navigation/native` ^7.1.14 - Navigation container
- `@react-navigation/native-stack` ^7.3.21 - Stack navigation
- `@react-navigation/drawer` ^7.5.3 - Drawer navigation
- `@react-navigation/stack` ^7.4.2 - Stack navigator
- `react-native-gesture-handler` ^2.30.0 - Gesture handling
- `react-native-screens` ^4.14.0 - Native screen optimization

### State Management
- `zustand` ^5.0.6 - Lightweight state management

### Database
- `react-native-sqlite-storage` ^6.0.1 - Local SQLite database for offline support

### UI Components & Styling
- `@rneui/themed` ^4.0.0-rc.8 - React Native Elements UI kit
- `@rneui/base` ^4.0.0-rc.8 - Base UI components
- `react-native-linear-gradient` ^2.8.3 - Gradient backgrounds
- `react-native-svg` ^15.11.1 - SVG rendering
- `react-native-vector-icons` ^10.3.0 - Icon library
- `lottie-react-native` ^7.2.4 - Animations
- `react-native-responsive-screen` ^1.4.2 - Responsive sizing

### Forms & Input
- `react-native-element-dropdown` ^2.12.4 - Dropdown component
- `@react-native-community/datetimepicker` ^8.4.4 - Date/time picker

### Crash Reporting
- `@react-native-firebase/app` ^21.8.0 - Firebase core
- `@react-native-firebase/crashlytics` ^21.8.0 - Crash reporting and error tracking

### Security & Encryption
- `react-native-aes-crypto` ^3.2.1 - AES encryption (optional for database encryption)

### Internationalization
- `i18next` ^25.3.2 - i18n framework
- `react-i18next` ^15.6.1 - React bindings for i18n

### Utilities
- `date-fns` ^4.1.0 - Date manipulation and relative time formatting (e.g., "2 hours ago")
- `react-native-device-info` ^14.0.4 - Device information
- `react-native-splash-screen` ^3.3.0 - Splash screen
- `react-native-toast-message` ^2.3.3 - Toast messages
- `react-native-popup-menu` ^0.18.0 - Popup menus
- `events` ^3.3.0 - Event emitter

### Date/Time Formatting Standards
* **Todo Date Display**: dd/MM/yyyy format (e.g., "28/01/2026") - use `format(date, 'dd/MM/yyyy')`
* **Todo Time Display**: hh:mm a format (e.g., "02:30 pm") - use `format(date, 'hh:mm a')`
* **Created/Updated At Display**: Relative time using date-fns
  - use `formatDistanceToNow(date, { addSuffix: true })`
  - outputs: "less than a minute ago", "5 minutes ago", "2 hours ago", etc.

## Development Tools

### Build & Bundling
- `@react-native/metro-config` 0.79.1 - Metro bundler configuration
- `metro.config.js` - Custom Metro configuration
- `babel.config.js` - Babel transpiler configuration

### Code Quality
- `eslint` ^8.19.0 - Linting
- `@react-native/eslint-config` 0.79.1 - React Native ESLint rules
- `prettier` 2.8.8 - Code formatting
- `.prettierrc.js` - Prettier configuration
- `.eslintrc.js` - ESLint configuration

### Testing
- `jest` ^29.6.3 - Testing framework
- `@testing-library/react-native` ^13.2.0 - React Native testing utilities
- `@testing-library/jest-native` ^5.4.3 - Jest matchers
- `react-test-renderer` 19.0.0 - Test renderer
- `jest.config.js` - Jest configuration

### TypeScript
- `@react-native/typescript-config` 0.79.1 - TypeScript configuration
- `@types/react` ^19.1.0 - React type definitions
- `@types/jest` ^29.5.13 - Jest type definitions

## Build Systems

### Android
- Gradle 8.13
- Build configuration: `todo-app/android/app/build.gradle`
- Google Services: Firebase integration

### iOS
- Xcode project configuration
- CocoaPods for dependency management
- `todo-app/ios/Podfile` - Pod dependencies

## Development Commands

**Note**: All commands must be run from the `todo-app` directory

### Running the App
```bash
cd /Users/admin/Documents/Projects/kiro/todos/todo-app
npm start              # Start Metro bundler
npm run android        # Run on Android
npm run ios            # Run on iOS
```

### Code Quality
```bash
cd /Users/admin/Documents/Projects/kiro/todos/todo-app
npm run lint           # Run ESLint
npm run test           # Run Jest tests
```

### Bundling
```bash
npm run bundle-android # Create Android bundle
npm run bundle-ios     # Create iOS bundle
```

## Configuration Files

- `todo-app/app.json` - React Native app configuration
- `todo-app/react-native.config.js` - React Native CLI configuration
- `todo-app/tsconfig.json` - TypeScript compiler options
- `todo-app/declarations.d.ts` - Custom type declarations
- `todo-app/.watchmanconfig` - Watchman configuration
- `todo-app/android/app/google-services.json` - Firebase Android configuration (Crashlytics only)
- `todo-app/ios/[AppName]/GoogleService-Info.plist` - Firebase iOS configuration (Crashlytics only)

## Compatibility Notes

- **React 19 + React Native 0.79**: Fully compatible, tested in production
- **SQLite**: Use react-native-sqlite-storage for local database operations
- **Firebase Crashlytics**: Only crash reporting enabled, no analytics or other Firebase services
- **Navigation**: Gesture handler must be initialized before navigation components

## Environment Variables

```bash
# Firebase Configuration (Crashlytics only)
# Note: google-services.json and GoogleService-Info.plist contain the config

# Build Configuration (if needed in future)
ANDROID_KEYSTORE_PATH=<keystore-path>
IOS_PROVISIONING_PROFILE=<profile-name>
```

## CI/CD Configuration

### Fastlane
- **Version**: 2.220.0+
- **Android**: Automated builds and Play Store deployment
- **iOS**: Automated builds and App Store deployment

### Gradle
- **Version**: 8.13
- **Build Tools**: 34.0.0
- **Target SDK**: 34

## Upgrade Path

### Major Version Upgrades
1. **React Native**: Test on 0.79.x patch releases before moving to 0.80
2. **React**: Monitor React Native compatibility before upgrading to React 20
3. **SQLite**: Check for breaking changes in react-native-sqlite-storage updates
