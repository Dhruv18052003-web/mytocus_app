As an experienced UI/UX Engineer, I have designed this **`design-guideline.md`** to complement your technical standards. This document ensures **MobyNova** doesn't just write functional code, but creates "Product-of-the-Year" quality interfaces that feel premium, fluid, and native.

**Related Documents:**
- [Coding Rules & Standards](./coding-rules.md) - TypeScript, React Native, and code organization standards
- [Technology Stack](./tech-stack.md) - Libraries, dependencies, and tooling

---

# UI/UX Design Guidelines: MobyNova

## 1. Design Philosophy: "Digital Physicality"
We aim for a **Modern Minimalist** aesthetic that leverages "Digital Physicality"—interfaces that feel like real objects with weight, inertia, and depth.

- **Purposeful Minimalism**: If an element doesn't serve a user goal, remove it. Use whitespace as a structural tool, not just empty space.
- **Micro-Interactions**: Every action (toggle, button press, list swipe) must have a subtle visual or vibration response.
- **High Perceived Performance**: Use skeleton loaders and optimistic UI updates to make the app feel faster than the network.

---

## 2. Visual Language & Tokens

### Color System (Semantic Naming)
Do not use hardcoded hex codes in components. Use semantic tokens:
- **Brand**: `brand.primary`, `brand.secondary`, `brand.accent` (high-energy colors like Electric Blue or Vivid Violet).
- **Surface**: `surface.background`, `surface.card`, `surface.overlay` (use subtle grays/blacks for depth).
- **Status**: `status.success`, `status.error`, `status.warning`, `status.info`.
- **Contrast**: Maintain a minimum **4.5:1 ratio** for readability.

### Typography
- **Primary Font**: Use system fonts for performance (`SF Pro` on iOS, `Roboto` on Android) or a modern sans-serif like `Inter`.
- **Scale**:
  - **Display**: Large, bold titles for screen headers (32pt+).
  - **Body**: Highly legible (16pt-17pt) for primary content.
  - **Caption**: Small but clear (12pt-13pt) for metadata.
- **Weight**: Use `600/700` for emphasis and `400` for body text. Avoid "Light" weights which fail accessibility tests on mobile screens.

### Elevation & Depth
- **Modern Shadows**: Avoid harsh, black shadows. Use large blur radii with low-opacity brand-tinted colors (e.g., `rgba(brand, 0.1)`).
- **Glassmorphism**: Use `BlurView` for headers and bottom tabs to provide context of the content underneath.

### Implementation Reference
- **Color Tokens**: Define in `src/constants/Colors.ts` (see [Coding Rules](./coding-rules.md#4-code-organization))
- **Typography Scale**: Use `@rneui/themed` Text components with consistent variants
- **Spacing System**: Use constants from `src/constants/Spacing.ts` for 8pt grid compliance

---

## 3. Layout & Grids

### The 8pt Grid System
- All spacing (padding, margin, gaps) must be multiples of 8 (8, 16, 24, 32, 48).
- **Exceptions**: Use 4pt for extremely tight icon/text pairings.

### Bento Grid Architecture
- For dashboards and complex screens, use the **Bento Box** layout—modular, rounded-corner containers of varying sizes that group related information logically.

### Safe Areas & Proximity
- **Touch Targets**: Minimum `44x44pt`.
- **Screen Edges**: Maintain a minimum `16pt` horizontal margin for all content.
- **Interactive Elements**: Place primary actions (Add, Save, Submit) within the **"Thumb Zone"** (bottom 1/3rd of the screen).

---

## 4. Interaction & Motion

### Gesture-Driven UI
- Use **Bottom Sheets** (via Modal with custom styling or `react-native-popup-menu`) for secondary tasks instead of full-screen modals.
- Implement **Swipe Actions** for list items (e.g., swipe left to delete with visual feedback).
- **Pull-to-Refresh**: Use custom, branded loading indicators rather than the default system spinner.

### Meaningful Animations
- **Spring Physics**: Use spring-based animations (not linear) for a natural feel.
- **Layout Transitions**: Use `lottie-react-native` for complex animations and transitions when navigating from a list to a detail view.
- **Feedback Loop**: Use React Native's `Vibration` API to reinforce physical interactions.

### Tech Stack Integration
- **Animations**: Use `lottie-react-native` for complex branded animations (see [Tech Stack](./tech-stack.md#ui-components--styling))
- **Gestures**: Leverage `react-native-gesture-handler` for swipe actions and pan gestures
- **Navigation**: Use `@react-navigation/native-stack` for native transitions (see [Tech Stack](./tech-stack.md#navigation))
- **Performance**: Follow FlatList optimization patterns from [Coding Rules](./coding-rules.md#3-performance--state)

---

## 5. Modern Component Patterns

### Inputs & Forms
- **Floating Labels**: Labels that move to the top when the input is focused.
- **Contextual Keyboards**: Always specify `keyboardType` (email, numeric, etc.) to reduce friction.
- **Auto-focus**: Focus the primary input automatically when a "Create" screen opens.
- **Date/Time Pickers**: Use `@react-native-community/datetimepicker` with format standards:
  - **Date Display**: dd/MM/yyyy (e.g., "28/01/2026")
  - **Time Display**: hh:mm a (e.g., "02:30 pm")
  - - **Relative Time**: Use `date-fns` (formatDistanceToNow) for "X hours ago" format (see [Tech Stack](./tech-stack.md#datetime-formatting-standards))

### Content Loading
- **Skeleton Screens**: Design skeleton states that match the exact layout of the loading content.
- **Progressive Image Loading**: Show a blurred placeholder or a dominant color block while high-res images load.
- **Toast Notifications**: Use `react-native-toast-message` for non-blocking feedback (success, error, info).

### Component Architecture
- Follow **Atomic Design** structure: atoms → molecules → organisms → templates → screens
- See [Coding Rules](./coding-rules.md#2-react-native--ui-standards) for component organization
- Use `@rneui/themed` components as base atoms, customize with brand tokens

---

## 6. Dark Mode & Accessibility

### Adaptive UI
- **True Black vs. Deep Gray**: Use `#000000` for OLED screens but provide depth with elevated surface colors (Dark Gray).
- **Color Inversion**: Ensure icons and brand colors are adjusted for legibility in Dark Mode.

### Accessibility (A11y)
- **Alt Text**: Every image must have a descriptive label for screen readers.
- **Hierarchy**: Use `accessibilityRole` (header, button, link) so OS features can navigate the UI correctly.
- **Dynamic Type**: Ensure the layout doesn't break when a user increases the system font size.

---

## 7. Platform Nuances (iOS vs. Android)

- **iOS**: Favor centered headers, large titles, and "Back" text next to chevrons.
- **Android**: Favor left-aligned titles, ripple effects on touch, and simple "Back" arrows.
- **Navigation**: Use `@react-navigation/native-stack` for native transitions (see [Tech Stack](./tech-stack.md#navigation))
- **Platform-Specific Code**: Use `Platform.select()` or `.ios.tsx`/`.android.tsx` extensions (see [Coding Rules](./coding-rules.md#platform-parity))

---

## 8. Error States & Edge Cases

### Business-Driven Design
- **Empty States**: Design welcoming empty states with clear CTAs (e.g., "No todos yet. Tap + to create one")
- **Error States**: Show actionable error messages with retry options
- **Permission Denials**: Explain why permissions are needed and provide "Open Settings" button
- **Network Failures**: Use offline-first patterns with SQLite (see [Tech Stack](./tech-stack.md#database))
- **Loading States**: Use skeleton screens that match final content layout

### Error Handling Integration
- Align with error boundaries from [Coding Rules](./coding-rules.md#3-performance--state)
- Use `react-native-toast-message` for transient errors
- Use `@react-native-firebase/crashlytics` for crash tracking (see [Tech Stack](./tech-stack.md#crash-reporting))

---

### MobyNova Design Check
Before finishing a UI task, I will ask:
1. "Does this follow the 8pt grid?"
2. "Is the primary action in the Thumb Zone?"
3. "Are the animations using spring physics?"
4. "Is there appropriate feedback (visual/vibration) for this interaction?"
5. "Does it look elite in both Light and Dark mode?"
6. "Are error states and empty states designed?"
7. "Does it follow the Atomic Design structure from coding-rules.md?"
8. "Are the correct libraries from tech-stack.md being used?"

---

## Cross-Reference Summary

| Design Aspect | Coding Rules | Tech Stack |
|--------------|--------------|------------|
| Component Structure | [Atomic Design](./coding-rules.md#2-react-native--ui-standards) | [@rneui/themed](./tech-stack.md#ui-components--styling) |
| Animations | [Performance](./coding-rules.md#3-performance--state) | [lottie-react-native](./tech-stack.md#ui-components--styling) |
| Navigation | [Platform Parity](./coding-rules.md#platform-parity) | [@react-navigation](./tech-stack.md#navigation) |
| Error Handling | [Error Boundaries](./coding-rules.md#3-performance--state) | [Crashlytics](./tech-stack.md#crash-reporting) |
| Date/Time Display | - | [Formatting Standards](./tech-stack.md#datetime-formatting-standards) |
| Offline Support | [SQLite Service Layer](./coding-rules.md#persistence-offline-first) | [react-native-sqlite-storage](./tech-stack.md#database) |

---