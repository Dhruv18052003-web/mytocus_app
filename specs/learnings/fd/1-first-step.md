# Learning Document: 1-first-step.md Functional Documentation

**Date**: 2026-02-13  
**Phase**: Draft (User Story → Functional Documentation)  
**User Story**: 1-first-step.md  
**Functional Documents Created**: 6 FDs (1.1 through 1.6)

---

## Summary

Successfully drafted comprehensive functional documentation for the "First Step" user story, which establishes the foundation of the My Tocus mobile application. The user story was logically divided into 6 functional documents covering project initialization, database schema, navigation, feedback components, search/filter components, and display components.

---

## What Worked

### 1. Logical Grouping Strategy
- Divided complex user story into 6 focused FDs based on technical domains
- Each FD is self-contained and can be planned/executed independently
- Clear dependencies between FDs (e.g., 1.1 must complete before others)

### 2. Comprehensive Coverage
- All acceptance criteria from user story mapped to FDs
- No requirements left unaddressed
- Each FD covers functional, technical, and UX aspects

### 3. Structured Documentation Format
- Consistent structure across all 6 FDs
- Clear acceptance criteria for each FD
- Detailed technical specifications with TypeScript interfaces
- Explicit edge cases and error handling
- Platform-specific considerations (iOS/Android)

### 4. Cross-Reference Integration
- FDs reference coding-rules.md, design-guideline.md, and tech-stack.md
- Ensures consistency with established standards
- Leverages existing technology decisions

### 5. Testability Focus
- Each FD includes comprehensive testing scenarios
- Clear definition of done criteria
- Acceptance sign-off requirements

---

## What Didn't Work

### 1. Initial Scope Assessment
- User story was more complex than initially apparent
- Required 6 FDs instead of 1-2
- Could have flagged this earlier in the process

### 2. Color Token Inconsistency
- Some components use semantic tokens (e.g., `brand.primary`)
- Other components use specific hex colors (e.g., status bubbles)
- Need to clarify when to use semantic vs. specific colors

### 3. Date/Time Handling Complexity
- Multiple date formats needed (ISO 8601 storage, dd/mm/yyyy display)
- Timezone handling not explicitly addressed in all FDs
- Should create a centralized date utility service

---

## Challenges & Solutions

### Challenge 1: Database Schema Design
**Problem**: Foreign key constraints and seed data initialization order  
**Solution**: 
- Defined explicit table creation order
- Used `ON DELETE RESTRICT` to prevent orphaned records
- Seed data inserted in separate transaction after schema creation

### Challenge 2: Component Reusability
**Problem**: Balancing specificity vs. reusability for UI components  
**Solution**:
- Created atomic sub-components (StatusBubble, ActionIcon)
- Composed larger components from atoms
- Followed Atomic Design architecture strictly

### Challenge 3: Platform Parity
**Problem**: iOS and Android have different native patterns  
**Solution**:
- Used React Navigation for consistent behavior
- Leveraged platform-specific styling where needed
- Documented platform differences explicitly

### Challenge 4: Ends At Display Logic
**Problem**: Complex conditional logic for date display based on status and date  
**Solution**:
- Created detailed truth table for all scenarios
- Specified exact colors and text for each condition
- Recommended `date-fns` for reliable date calculations

---

## Best Practices

### 1. FD Naming Convention
- Use hierarchical numbering: 1.1, 1.2, 1.3, etc.
- Include descriptive suffix: `-initialization`, `-database`, `-navigation`
- Makes dependencies and order clear

### 2. TypeScript Interface Definition
- Define interfaces in FD before implementation
- Ensures type safety from the start
- Serves as contract between components

### 3. Acceptance Criteria Granularity
- Break down into specific, testable criteria
- Use checkboxes for easy verification
- Include both functional and non-functional requirements

### 4. Edge Case Documentation
- Explicitly list edge cases and handling strategies
- Prevents surprises during implementation
- Improves code quality and robustness

### 5. Cross-Platform Considerations
- Address iOS and Android differences upfront
- Specify platform-specific libraries and patterns
- Ensure parity in functionality, not just appearance

---

## Reusable Patterns

### Pattern 1: Service Layer Abstraction
```typescript
// Database operations abstracted behind service interface
interface IDatabaseService {
  initDatabase(): Promise<void>;
  getAllCategories(): Promise<ICategory[]>;
  // ... other methods
}
```
**Benefit**: Components never call SQLite directly, easier to test and maintain

### Pattern 2: Semantic Color Tokens
```typescript
// Use semantic tokens for theme-aware colors
const styles = StyleSheet.create({
  background: { backgroundColor: Colors.surface.card },
  text: { color: Colors.text.primary },
});
```
**Benefit**: Automatic dark mode support, consistent theming

### Pattern 3: Compound Components
```typescript
// Compose complex components from atoms
<TodoEntry>
  <ActionIcon status={status} />
  <StatusBubble text={priority} color={priorityColor} />
</TodoEntry>
```
**Benefit**: Reusability, testability, maintainability

### Pattern 4: Imperative Service APIs
```typescript
// Imperative API for modals/toasts
ToastService.success("Todo created");
AlertService.confirm("Delete todo?", onConfirm);
```
**Benefit**: Easier to use than declarative state management for transient UI

---

## Design Decisions

### Decision 1: SQLite Over AsyncStorage
**Rationale**: 
- Structured data with relationships
- Query capabilities (filtering, sorting)
- Better performance for large datasets
- Foreign key constraints for data integrity

### Decision 2: React Navigation Bottom Tabs
**Rationale**:
- Industry standard for React Native
- Native performance and feel
- TypeScript support
- Extensive documentation

### Decision 3: react-native-toast-message Library
**Rationale**:
- Mature, well-maintained library
- Supports stacking and auto-dismiss
- Customizable styling
- Better than building from scratch

### Decision 4: Multi-Select Filters
**Rationale**:
- Users often need to filter by multiple categories/priorities
- More powerful than single-select
- Common pattern in productivity apps

### Decision 5: Date Format (dd/mm/yyyy)
**Rationale**:
- International standard (non-US)
- Consistent with user story specification
- Clear and unambiguous

---

## Gotchas

### 1. SQLite Foreign Keys
- Foreign keys are **disabled by default** in SQLite
- Must execute `PRAGMA foreign_keys = ON;` after opening database
- Affects data integrity if forgotten

### 2. React Navigation Gesture Handler
- Must initialize `react-native-gesture-handler` **before** React Navigation
- Import at top of `index.js` or `App.tsx`
- Causes crashes if order is wrong

### 3. Date Picker Platform Differences
- iOS: Modal calendar picker
- Android: Native dialog
- Different UX, but both functional
- Cannot fully unify without custom component

### 4. FlatList Performance
- Must provide `keyExtractor` for optimal performance
- Use `getItemLayout` if items have fixed height
- Avoid inline functions in `renderItem`

### 5. TypeScript Strict Mode
- Strict null checks can be challenging with SQLite results
- Use optional chaining (`?.`) and nullish coalescing (`??`)
- Define interfaces with `| null` for nullable fields

---

## Future Improvements

### 1. Database Migrations
- Current: No migration system (v1 only)
- Future: Implement version-based migration system
- Store schema version in metadata table

### 2. Offline Sync
- Current: Fully offline, no sync
- Future: Optional cloud backup/sync
- Conflict resolution strategy needed

### 3. Advanced Search
- Current: Basic filtering
- Future: Full-text search, search operators (AND/OR)
- May require FTS (Full-Text Search) extension

### 4. Swipe Actions
- Current: Tap-only interaction
- Future: Swipe to complete/delete
- Improves UX for common actions

### 5. Custom Themes
- Current: Light/dark mode only
- Future: User-customizable color themes
- Requires theme management system

---

## Key Takeaways

1. **Divide Complex Stories**: Large user stories should be divided into focused FDs (6 FDs for this story)

2. **Define Interfaces Early**: TypeScript interfaces in FD prevent implementation confusion

3. **Platform Parity Requires Planning**: iOS/Android differences must be addressed in FD, not during implementation

4. **Edge Cases Are Critical**: Explicitly documenting edge cases prevents bugs and improves UX

5. **Reusable Components Save Time**: Atomic Design approach pays off in consistency and maintainability

6. **Service Layer Is Essential**: Abstracting database/API calls behind services improves testability

7. **Date Handling Is Complex**: Use established libraries (`date-fns`) and define formats clearly

8. **Accessibility From Start**: Including accessibility requirements in FD ensures they're not forgotten

9. **Testing Scenarios Guide Implementation**: Comprehensive test scenarios in FD serve as implementation checklist

10. **Cross-Reference Standards**: Referencing coding-rules.md, design-guideline.md, and tech-stack.md ensures consistency

---

## Code Snippets for Future Reference

### Database Initialization Pattern
```typescript
export class DatabaseService {
  private db: SQLite.SQLiteDatabase | null = null;

  async initDatabase(): Promise<void> {
    this.db = await SQLite.openDatabase({ name: 'mytocus.db' });
    await this.db.executeSql('PRAGMA foreign_keys = ON;');
    await this.createTables();
    await this.seedData();
  }

  private async createTables(): Promise<void> {
    const tables = [
      `CREATE TABLE IF NOT EXISTS categories (...)`,
      `CREATE TABLE IF NOT EXISTS priorities (...)`,
      // ... more tables
    ];
    for (const sql of tables) {
      await this.db!.executeSql(sql);
    }
  }
}
```

### Date Comparison Utility
```typescript
import { isToday, isTomorrow, isYesterday, isBefore, format } from 'date-fns';

export const getEndsAtDisplay = (endsAt: string, statusId: number) => {
  const date = new Date(endsAt);
  const now = new Date();

  if (statusId === 1) { // Pending
    if (isYesterday(date)) return { text: 'Overdue', color: '#FFE0B2' };
    if (isBefore(date, now)) return { text: 'Critical', color: '#FFCDD2' };
    if (isToday(date)) return { text: 'Today', color: '#FFF9C4' };
    if (isTomorrow(date)) return { text: 'Tomorrow', color: '#FFF59D' };
    return { text: format(date, 'dd/MM/yyyy'), color: '#BBDEFB' };
  }
  
  return { text: format(date, 'dd/MM/yyyy'), color: getStatusColor(statusId) };
};
```

### Imperative Toast Service
```typescript
import Toast from 'react-native-toast-message';

export const ToastService = {
  success: (message: string) => {
    Toast.show({ type: 'success', text1: message, position: 'bottom' });
  },
  error: (message: string) => {
    Toast.show({ type: 'error', text1: message, position: 'bottom' });
  },
};
```

---

## Dependencies Used

### Core Dependencies
- `react-native-sqlite-storage` ^6.0.1 - Local database
- `@react-navigation/bottom-tabs` - Tab navigation
- `react-native-toast-message` ^2.3.3 - Toast notifications
- `react-native-element-dropdown` ^2.12.4 - Dropdown component
- `@react-native-community/datetimepicker` ^8.4.4 - Date picker
- `date-fns` ^4.1.0 - Date manipulation
- `zustand` ^5.0.6 - State management

### UI Dependencies
- `@rneui/themed` ^4.0.0-rc.8 - UI components
- `react-native-vector-icons` ^10.3.0 - Icons
- `react-native-gesture-handler` ^2.30.0 - Gestures

---

## Files Modified

### Created
- `/specs/fd/pending/1.1-first-step-initialization.md`
- `/specs/fd/pending/1.2-first-step-database.md`
- `/specs/fd/pending/1.3-first-step-navigation.md`
- `/specs/fd/pending/1.4-first-step-feedback-components.md`
- `/specs/fd/pending/1.5-first-step-input-components.md`
- `/specs/fd/pending/1.6-first-step-display-components.md`

### Moved
- `/specs/user_stories/pending/1-first-step.md` → `/specs/user_stories/draft/1-first-step.md`

---

## Performance Notes

### Database Performance
- Indexes on foreign keys critical for query performance
- Transactions for bulk operations (seed data)
- Prepared statements for repeated queries

### UI Performance
- FlatList optimization: keyExtractor, getItemLayout, windowSize
- React.memo for list item components
- Avoid inline styles and functions
- Use native driver for animations

### Bundle Size
- Tree-shakeable libraries preferred (`date-fns` over `moment`)
- Vector icons over image assets
- Lazy load screens with React Navigation

---

## Anti-Patterns Avoided

### ❌ Direct SQLite Calls from Components
**Why Bad**: Tight coupling, hard to test, no abstraction  
**Solution**: Service layer with clean interfaces

### ❌ Hardcoded Colors
**Why Bad**: No dark mode support, inconsistent theming  
**Solution**: Semantic color tokens (except status colors which are intentional)

### ❌ Inline Styles in Render
**Why Bad**: Performance impact, re-created on every render  
**Solution**: StyleSheet.create outside component

### ❌ Any Type in TypeScript
**Why Bad**: Defeats purpose of TypeScript, no type safety  
**Solution**: Explicit interfaces for all data structures

### ❌ Callback-Based SQLite API
**Why Bad**: Callback hell, hard to read  
**Solution**: Promise-based API with async/await

---

## Breaking Changes

None (this is the initial implementation)

---

## Next Steps

1. **Planning Phase**: Create task+checklist files for each FD (1.1 through 1.6)
2. **Execution Phase**: Implement tasks sequentially
3. **UAT Creation**: Identify checkpoints that require manual verification
4. **Integration Testing**: Verify all components work together

---

## Notes for Future FDs

1. **Consistency**: Use this FD structure as template for future stories
2. **Granularity**: Aim for 4-6 FDs per user story (not too many, not too few)
3. **Dependencies**: Always document dependencies between FDs
4. **Testing**: Include testing scenarios in every FD
5. **Accessibility**: Make accessibility a first-class requirement, not an afterthought
