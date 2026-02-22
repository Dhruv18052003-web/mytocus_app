# Coding Rules & Standards: MobyNova Edition

## 1. TypeScript Standards

### Type Safety
- **Always use explicit types**: Avoid `any`. Use `unknown` if the type is truly dynamic.
- **Strict null checks**: Handle `null` and `undefined` explicitly using optional chaining (`?.`) or nullish coalescing (`??`).
- **Interface over type**: Use `interface` for object shapes and component props; use `type` for unions, intersections, and aliases.
- **Readonly by default**: Mark properties `readonly` in interfaces unless mutation is required.

### Naming Conventions
- **PascalCase**: Components, Interfaces, Types, Classes.
- **camelCase**: Variables, functions, methods, hooks.
- **UPPER_SNAKE_CASE**: Constants, environment variables.
- **Prefix interfaces with 'I'**: e.g., `ITodoTask`, `IPrimaryButtonProps`.
- **Prefix hooks with 'use'**: e.g., `useTodoOperations`.

---

## 2. React Native & UI Standards

### Atomic Design Architecture
Components must be organized by complexity:
- **Atoms**: Smallest units (Buttons, Inputs, Typography, Icons).
- **Molecules**: Groups of atoms (SearchInput, FormField, ListItem).
- **Organisms**: Complex UI sections (Header, TodoList, CommentSection).
- **Templates**: Page layouts/wireframes (ScrollableScreen, TabContainer).
- **Pages/Screens**: High-level components connected to state/navigation.

### Platform Parity
- **Platform-specific code**: Use `Platform.select()` for small tweaks. Use `.ios.tsx` and `.android.tsx` extensions for diverging logic.
- **Safe Areas**: Use React Native's built-in `SafeAreaView` to ensure content isn't cut off by notches or home indicators.
- **Keyboard Management**: Always implement `KeyboardAvoidingView` or equivalent for input-heavy screens.

### Component Structure
```typescript
// 1. Imports (React, Libraries, Hooks, Components, Utils, Types, Styles)
// 2. Interfaces (Prepend with 'I')
// 3. Main Component
// 4. Local Helpers (outside component to prevent re-instantiation)
// 5. Styles (using StyleSheet.create)
// 6. Export
```

---

## 3. Performance & State

### Optimization
- **Zustand**: Use for global state. Keep stores modular (e.g., `useAuthStore`, `useTodoStore`).
- **Memoization**: Use `React.memo` for components in large lists. Use `useCallback` for functions passed as props to children.
- **Lists**: Use `FlatList` with optimization (keyExtractor, getItemLayout, windowSize). Always provide proper configuration for performance.
- **Images**: Use caching for remote images; use optimized formats (WebP) for local assets.

### Persistence (Offline-First)
- **SQLite**: Primary engine for structured data.
- **Service Layer**: Components should never call SQLite directly; use a service class or custom hook.
- **Error Boundaries**: Wrap major navigation stacks in Error Boundaries to prevent total app crashes.

---

## 4. Code Organization

### File Structure
```text
src/
├── assets/             # Fonts, Images, SVGs
├── components/         # Atomic Design
│   ├── atoms/
│   ├── molecules/
│   ├── organisms/
│   └── templates/
├── constants/          # Colors, Config, Spacing, Enums
├── hooks/              # Custom reusable hooks (useAuth, useDatabase)
├── navigation/         # React Navigation stacks and types
├── screens/            # Screen components (connected to navigation)
├── services/           # SQLite logic, API clients, Business logic
├── store/              # Zustand stores
├── types/              # Global TS interfaces (ITodo, IUser)
└── utils/              # Pure helper functions (Dates, Formatters)
```

---

## 5. Error Handling & Security

### Secure Coding
- **Input Validation**: Sanitize all text inputs before SQLite insertion.
- **Sensitive Data**: Never log API keys, tokens, or PII (Personally Identifiable Information).
- **Graceful Failures**: Every async operation must reside within a `try/catch` block with user-facing feedback (Toasts/Alerts).

---

## 6. Testing & Quality Assurance

### Requirements
- **Unit Tests**: Mandatory for `utils/` and `services/`.
- **Component Tests**: Mandatory for `atoms/` and `molecules/` using React Testing Library.
- **A11y**: Every touchable element must have an `accessibilityLabel`. Touch targets must be at least 44x44 points.

---

## 7. Definition of Done
1. Code is linted and formatted (Prettier/ESLint).
2. No TypeScript errors (`any` types explained if used).
3. Component tested on both iOS and Android.
4. Performance benchmarks met (60 FPS).
5. Accessibility labels verified.
---