# MyTocus - Smart Todo Management App

A feature-rich, offline-first React Native todo application with advanced task management capabilities.

## Screenshots

<p align="center">
  <img src="specs/assets/scrteens/mytocus.png" width="200" alt="Task List" />
  <img src="specs/assets/scrteens/new-task.png" width="200" alt="New Task" />
  <img src="specs/assets/scrteens/task-detail.png" width="200" alt="Task Detail" />
  <img src="specs/assets/scrteens/edit-task.png" width="200" alt="Edit Task" />
  <img src="specs/assets/scrteens/settings.png" width="200" alt="Settings" />
</p>

## Features

### Core Functionality
- **Task Management**: Create, edit, delete, and complete tasks with detailed descriptions
- **Categories**: Organize tasks with custom categories (Meetings, Events, Occasions, Important Dates)
- **Priority Levels**: Set task priorities (Low, Medium, High)
- **Due Dates**: Schedule tasks with date and time pickers
- **Task Status**: Track tasks as Pending, Completed, or Cancelled

### Advanced Features
- **Today View**: Dedicated screen showing overdue and today's tasks
- **History**: View all completed and cancelled tasks
- **Filtering & Sorting**: Filter by status, category, priority with visual chips
- **Daily Notifications**: Configurable reminder notifications for pending tasks
- **Offline-First**: All data stored locally using SQLite
- **Tab Navigation**: Intuitive bottom tab navigation with 5 main screens

## Tech Stack

- **Framework**: React Native 0.79.0
- **Language**: TypeScript
- **State Management**: Zustand
- **Database**: SQLite (react-native-sqlite-storage)
- **Navigation**: React Navigation (Bottom Tabs + Native Stack)
- **UI Components**: React Native Elements (RNEUI)
- **Notifications**: Notifee
- **Date Handling**: date-fns
- **Icons**: React Native Vector Icons

## Prerequisites

- Node.js >= 18
- React Native development environment setup
  - For iOS: Xcode, CocoaPods
  - For Android: Android Studio, JDK

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Dhruv18052003-web/mytocus_app.git
cd mytocus_app
```

2. Install dependencies:
```bash
npm install
```

3. Install iOS pods (macOS only):
```bash
cd ios && pod install && cd ..
```

## Running the App

### Android
```bash
npm run android
```

### iOS
```bash
npm run ios
```

### Start Metro Bundler
```bash
npm start
```

## Project Structure

```
MyTocusApp/
├── src/
│   ├── components/       # Reusable UI components
│   ├── constants/        # App constants and configurations
│   ├── navigation/       # Navigation setup
│   ├── screens/          # App screens
│   ├── services/         # Database and notification services
│   ├── store/            # Zustand state management
│   ├── types/            # TypeScript type definitions
│   └── utils/            # Utility functions
├── android/              # Android native code
├── ios/                  # iOS native code
└── App.tsx               # Root component
```

## Database Schema

### Categories
- id (INTEGER, PRIMARY KEY)
- name (TEXT, NOT NULL)

### Priorities
- id (INTEGER, PRIMARY KEY)
- name (TEXT, NOT NULL)

### Status
- id (INTEGER, PRIMARY KEY)
- name (TEXT, NOT NULL)

### Todos
- id (INTEGER, PRIMARY KEY)
- title (TEXT, NOT NULL)
- description (TEXT)
- ends_at (TEXT)
- category_id (INTEGER, FOREIGN KEY)
- priority_id (INTEGER, FOREIGN KEY)
- status_id (INTEGER, FOREIGN KEY)
- created_at (TEXT, NOT NULL)
- updated_at (TEXT, NOT NULL)

## Scripts

- `npm start` - Start Metro bundler
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run lint` - Run ESLint
- `npm test` - Run Jest tests

## Development Guidelines

- TypeScript is used throughout the application
- Modular and reusable component architecture
- Offline-first approach with local SQLite storage
- Follow React Native best practices
- Use functional components with hooks

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is private and proprietary.

## Author

Dhruv Patel

## Acknowledgments

Built with React Native and powered by modern mobile development tools.
