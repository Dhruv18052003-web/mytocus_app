# Learning Document: mytocus-user-stories.md Functional Documentation

**Date:** 2026-02-14  
**Phase:** Draft (User Story → Functional Documentation)  
**User Story:** mytocus-user-stories.md  
**Functional Documents Created:** 6 FDs (1.1 through 1.6)

---

## Summary

Divided comprehensive user story document (6 Epics, 19 Stories, 42 Story Points) into 6 focused functional documents organized by Epic.

---

## FD Structure

| FD | Epic | Stories | Points |
|----|------|---------|--------|
| 1.1-task-management.md | Task Management | 1.1-1.5 | 11 |
| 1.2-categories.md | Categories | 2.1-2.4 | 10 |
| 1.3-priority-due-dates.md | Priority & Due Dates | 3.1-3.3 | 7 |
| 1.4-filtering-sorting.md | Filtering & Sorting | 4.1-4.2 | 5 |
| 1.5-daily-view.md | Daily Task View | 5.1-5.2 | 4 |
| 1.6-notifications.md | Notifications | 6.1-6.3 | 7 |

---

## What Worked

### 1. Epic-Based Division
- Each FD maps to one Epic
- Clear boundaries and dependencies
- Easier to track coverage

### 2. Consistent Structure
- All FDs follow same template
- TypeScript interfaces defined upfront
- UI wireframes in ASCII art

### 3. Dependency Chain
- FD 1.1 is foundational (no dependencies)
- FD 1.2-1.6 build on previous FDs
- Clear implementation order

---

## Key Decisions

### 1. Database Schema Evolution
- FD 1.1: Create tasks table
- FD 1.2: Add categories table + category_id to tasks
- FD 1.3: Add priority and due_date to tasks
- Schema grows incrementally

### 2. State Management
- Single Zustand store extended per FD
- Filter state separate from task state
- Persistence via SQLite/AsyncStorage

### 3. Date Library
- Using `date-fns` (not moment.js)
- Format: dd/MM/yyyy for display
- ISO 8601 for storage

---

## Dependencies Map

```
FD 1.1 (Tasks) ─────┬──► FD 1.2 (Categories)
                    │
                    ├──► FD 1.3 (Priority/Dates) ──► FD 1.5 (Today)
                    │                              │
                    └──► FD 1.4 (Filtering) ◄──────┘
                                                   │
                                                   └──► FD 1.6 (Notifications)
```

---

## Reusable Patterns

### Task Item Component
- Used in: Task List, Today View
- Shows: checkbox, title, category badge, priority, due date
- Supports: completion toggle, navigation to detail

### Filter/Sort Pattern
- Modal-based selection
- Chip display for active filters
- Persistence across sessions

### Empty State Pattern
- Icon + message + CTA
- Consistent across all list views

---

## Files Created

- `/specs/fd/pending/1.1-task-management.md`
- `/specs/fd/pending/1.2-categories.md`
- `/specs/fd/pending/1.3-priority-due-dates.md`
- `/specs/fd/pending/1.4-filtering-sorting.md`
- `/specs/fd/pending/1.5-daily-view.md`
- `/specs/fd/pending/1.6-notifications.md`

## Files Moved

- `/specs/user_stories/pending/mytocus-user-stories.md` → `/specs/user_stories/draft/`

---

## Next Steps

1. Plan each FD (create task+checklist files)
2. Execute in order: 1.1 → 1.2 → 1.3 → 1.4 → 1.5 → 1.6
3. Create UAT checklists for manual verification
