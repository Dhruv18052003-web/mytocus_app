# MyTocus - User Stories & Acceptance Criteria

**Project:** MyTocus - Personal Task Management App  
**Version:** 1.0  
**Date:** February 13, 2026  
**Prepared by:** Business Analyst

---

## User Personas

### Primary Persona: Sarah - The Busy Professional
- **Age:** 32
- **Occupation:** Marketing Manager
- **Tech Savvy:** Medium
- **Goals:** Stay organized, meet deadlines, balance work and personal tasks
- **Pain Points:** Overwhelmed by multiple responsibilities, forgets tasks, needs simple tool
- **Usage Pattern:** Checks app 5-8 times daily, primarily during work hours

### Secondary Persona: Alex - The Student
- **Age:** 22
- **Occupation:** University Student
- **Tech Savvy:** High
- **Goals:** Track assignments, manage study schedule, organize projects
- **Pain Points:** Multiple deadlines, procrastination, needs visual organization
- **Usage Pattern:** Heavy usage during semester, checks multiple times daily

---

## Epic 1: Task Management

### Story 1.1: Create a Task
**As a** busy professional  
**I want to** quickly create a new task with a title and optional description  
**So that** I can capture my to-dos before I forget them

**Priority:** High  
**Story Points:** 3  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I'm on the home screen, when I tap the "Add Task" button, then a task creation form appears
- Given I'm on the task creation form, when I enter a title (1-200 characters) and tap "Save", then the task is created and I return to the task list
- Given I'm on the task creation form, when I try to save without a title, then I see an error message "Title is required"
- Given I'm creating a task, when I add a description (up to 1000 characters), then it's saved with the task
- Given I've created a task, when I return to the task list, then I see my new task at the top
- Given I've created a task, when I close and reopen the app, then my task is still there

**Technical Notes:**
- Validate title length (1-200 chars)
- Description max 1000 chars
- Auto-focus on title field when form opens
- Show character count for description

---

### Story 1.2: View Task List
**As a** user  
**I want to** see all my tasks in a list  
**So that** I have an overview of what needs to be done

**Priority:** High  
**Story Points:** 2  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I have tasks in the system, when I open the app, then I see all tasks sorted by creation date (newest first)
- Given I have no tasks, when I open the app, then I see an empty state with "No tasks yet" message and "Add Task" button
- Given I have both completed and active tasks, when I view the list, then completed tasks are visually distinct (strikethrough, different color)
- Given I have many tasks, when I scroll the list, then scrolling is smooth (60fps)
- Given I'm viewing the task list, when I tap a task, then I navigate to the task detail screen

**Technical Notes:**
- Use FlatList for performance
- Implement pull-to-refresh
- Show task count in header

---

### Story 1.3: Edit a Task
**As a** user  
**I want to** edit any field of an existing task  
**So that** I can update information as things change

**Priority:** High  
**Story Points:** 2  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I'm viewing a task, when I tap "Edit", then I see the task form pre-filled with current values
- Given I'm editing a task, when I change any field and tap "Save", then the changes are persisted
- Given I'm editing a task, when I tap "Cancel", then no changes are saved and I return to the previous screen
- Given I'm editing a task, when I clear the title, then I see an error "Title is required"
- Given I've edited a task, when I close and reopen the app, then my changes are still there

**Technical Notes:**
- Reuse task creation form component
- Pre-populate all fields
- Same validation as creation

---

### Story 1.4: Delete a Task
**As a** user  
**I want to** delete tasks I no longer need  
**So that** my task list stays clean and relevant

**Priority:** High  
**Story Points:** 2  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I'm viewing a task, when I tap "Delete", then I see a confirmation dialog "Are you sure you want to delete this task?"
- Given I see the delete confirmation, when I tap "Confirm", then the task is deleted and I return to the task list
- Given I see the delete confirmation, when I tap "Cancel", then the task is not deleted
- Given I've deleted a task, when I view the task list, then the deleted task is no longer visible
- Given I've deleted a task, when I close and reopen the app, then the task remains deleted

**Technical Notes:**
- Swipe-to-delete gesture (optional)
- Confirmation modal required
- Permanent deletion (no undo in MVP)

---

### Story 1.5: Mark Task as Complete/Incomplete
**As a** user  
**I want to** mark tasks as complete with a single tap  
**So that** I can quickly track my progress

**Priority:** High  
**Story Points:** 2  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I'm viewing the task list, when I tap the checkbox next to an incomplete task, then it's marked as complete immediately
- Given I'm viewing the task list, when I tap the checkbox next to a completed task, then it's marked as incomplete immediately
- Given a task is marked complete, when I view it in the list, then it has a strikethrough and different visual styling
- Given I've completed a task, when I close and reopen the app, then the task remains completed
- Given I complete a task, when the action completes, then I see brief success feedback (animation or haptic)

**Technical Notes:**
- Optimistic UI update
- Checkbox component with animation
- Haptic feedback on iOS/Android

---

## Epic 2: Categories/Projects

### Story 2.1: Create Categories
**As a** user  
**I want to** create custom categories with names and colors  
**So that** I can organize my tasks by project or area of life

**Priority:** High  
**Story Points:** 3  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I'm on the Categories screen, when I tap "Add Category", then I see a category creation form
- Given I'm creating a category, when I enter a name (1-50 characters) and select a color, then I can save the category
- Given I'm creating a category, when I try to save without a name, then I see an error "Category name is required"
- Given I'm creating a category, when I enter a name that already exists, then I see an error "Category name must be unique"
- Given I'm creating a category, when I don't select a color, then a default color is assigned
- Given I've created a category, when I view the Categories screen, then I see my new category with its color

**Technical Notes:**
- Provide 8 predefined colors
- Color picker component
- Validate unique names (case-insensitive)

---

### Story 2.2: Assign Task to Category
**As a** user  
**I want to** assign tasks to categories  
**So that** I can organize related tasks together

**Priority:** High  
**Story Points:** 2  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I'm creating or editing a task, when I tap the category field, then I see a list of all available categories
- Given I'm selecting a category, when I tap a category, then it's assigned to the task
- Given a task has no category, when I view it, then it shows "Uncategorized"
- Given a task has a category, when I view it in the list, then I see the category color indicator
- Given I'm viewing a task, when I change its category, then the change is saved immediately

**Technical Notes:**
- Dropdown/modal picker for categories
- Show category color badge on task
- Default to "Uncategorized"

---

### Story 2.3: Filter Tasks by Category
**As a** user  
**I want to** filter tasks by category  
**So that** I can focus on specific projects or areas

**Priority:** High  
**Story Points:** 2  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I'm on the home screen, when I tap the filter button, then I see category filter options
- Given I see category filters, when I select a category, then only tasks in that category are displayed
- Given I've applied a category filter, when I tap "All Categories", then all tasks are displayed again
- Given I've applied a category filter, when I close and reopen the app, then the filter is still applied
- Given I'm viewing filtered tasks, when I see the header, then it shows "Category: [Name]" and task count

**Technical Notes:**
- Persist filter preference
- Show active filter in UI
- Clear filter option

---

### Story 2.4: Manage Categories
**As a** user  
**I want to** edit and delete categories  
**So that** I can keep my organization system up to date

**Priority:** Medium  
**Story Points:** 3  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I'm on the Categories screen, when I tap a category, then I can edit its name and color
- Given I'm editing a category, when I save changes, then all tasks in that category reflect the updated color
- Given I'm viewing a category, when I tap "Delete", then I see a confirmation "Delete category? Tasks will be moved to Uncategorized"
- Given I confirm category deletion, when the action completes, then all tasks are moved to "Uncategorized"
- Given I've deleted a category, when I view the Categories screen, then it's no longer listed

**Technical Notes:**
- Cascade update for color changes
- Move tasks to Uncategorized on delete
- Show task count per category

---

## Epic 3: Priority and Due Dates

### Story 3.1: Set Task Priority
**As a** user  
**I want to** assign priority levels to tasks  
**So that** I can focus on what's most important

**Priority:** Medium  
**Story Points:** 2  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I'm creating or editing a task, when I tap the priority field, then I see options: High, Medium, Low
- Given I'm setting priority, when I select a level, then it's saved with the task
- Given I don't set a priority, when I save the task, then it defaults to Medium
- Given a task has a priority, when I view it in the list, then I see a color indicator (Red=High, Yellow=Medium, Green=Low)
- Given I'm viewing the task list, when tasks have different priorities, then the color coding is clearly visible

**Technical Notes:**
- Color coding: Red (#FF0000), Yellow (#FFA500), Green (#00FF00)
- Priority badge/icon on task card
- Default to Medium

---

### Story 3.2: Set Task Due Date
**As a** user  
**I want to** set due dates for tasks  
**So that** I can track deadlines and plan my time

**Priority:** Medium  
**Story Points:** 3  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I'm creating or editing a task, when I tap the due date field, then I see a date picker
- Given I'm selecting a due date, when I choose a date and confirm, then it's saved with the task
- Given I'm creating a new task, when I try to select a past date, then past dates are disabled
- Given a task has a due date, when I view it in the list, then I see the date in relative format (Today, Tomorrow, In 3 days)
- Given a task is overdue (due date passed, not completed), when I view it, then it's highlighted with a warning color/icon

**Technical Notes:**
- Use native date picker
- Calculate relative dates
- Highlight overdue tasks in red
- Due date is optional

---

### Story 3.3: Sort Tasks by Priority and Due Date
**As a** user  
**I want to** sort tasks by priority or due date  
**So that** I can see what needs attention first

**Priority:** Medium  
**Story Points:** 2  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I'm on the home screen, when I tap the sort button, then I see options: Date Created, Due Date, Priority, Alphabetical
- Given I select "Priority", when the list updates, then tasks are ordered High → Medium → Low
- Given I select "Due Date", when the list updates, then tasks are ordered by nearest due date first
- Given I select "Alphabetical", when the list updates, then tasks are ordered A-Z by title
- Given I've selected a sort option, when I close and reopen the app, then the sort preference is maintained

**Technical Notes:**
- Persist sort preference
- Show active sort in UI
- Handle tasks without due dates (show at end)

---

## Epic 4: Task Filtering and Sorting

### Story 4.1: Filter Tasks by Status
**As a** user  
**I want to** filter tasks by completion status  
**So that** I can focus on active work or review completed items

**Priority:** Medium  
**Story Points:** 2  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I'm on the home screen, when I tap the filter button, then I see options: All, Active, Completed
- Given I select "Active", when the list updates, then only incomplete tasks are shown
- Given I select "Completed", when the list updates, then only completed tasks are shown
- Given I select "All", when the list updates, then all tasks are shown
- Given I've applied a filter, when I close and reopen the app, then the filter is still active

**Technical Notes:**
- Default filter: All
- Persist filter preference
- Show active filter in header

---

### Story 4.2: Combine Multiple Filters
**As a** user  
**I want to** apply multiple filters simultaneously  
**So that** I can narrow down to exactly what I need to see

**Priority:** Low  
**Story Points:** 3  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I'm on the home screen, when I apply both status and category filters, then only tasks matching both criteria are shown
- Given I'm on the home screen, when I apply status, category, and priority filters, then only tasks matching all criteria are shown
- Given I've applied multiple filters, when I view the header, then I see all active filters listed
- Given I've applied multiple filters, when I tap "Clear Filters", then all filters are removed
- Given I've applied multiple filters, when I close and reopen the app, then all filters are still active

**Technical Notes:**
- AND logic for filters
- Show filter chips/tags
- Clear all filters button

---

## Epic 5: Daily Task View

### Story 5.1: View Today's Tasks
**As a** user  
**I want to** see a focused view of tasks due today  
**So that** I can plan my day effectively

**Priority:** Medium  
**Story Points:** 3  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I tap the "Today" tab, when the screen loads, then I see tasks due today
- Given I have overdue tasks, when I view the Today screen, then overdue tasks appear at the top with a warning indicator
- Given I have no tasks due today, when I view the Today screen, then I see "No tasks due today" message
- Given I'm on the Today screen, when I view the header, then I see the count "X tasks today"
- Given I complete all today's tasks, when I view the Today screen, then I see a motivational message "Great job! All done for today!"

**Technical Notes:**
- Separate tab/screen for Today view
- Overdue section at top
- Task count in header
- Exclude tasks without due dates

---

### Story 5.2: Quick Complete from Today View
**As a** user  
**I want to** mark tasks complete directly from the Today view  
**So that** I can quickly update my progress

**Priority:** Medium  
**Story Points:** 1  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I'm on the Today screen, when I tap a task checkbox, then it's marked complete immediately
- Given I complete a task, when the action finishes, then the task is removed from the Today view
- Given I complete a task, when the count updates, then I see the new count "X tasks today"
- Given I complete the last task, when the view updates, then I see the motivational message

**Technical Notes:**
- Same checkbox behavior as main list
- Auto-remove completed tasks from view
- Update count in real-time

---

## Epic 6: Notifications and Reminders

### Story 6.1: Request Notification Permission
**As a** user  
**I want to** be asked for notification permission  
**So that** I can receive reminders for my tasks

**Priority:** Low  
**Story Points:** 2  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I'm launching the app for the first time, when the app loads, then I see a notification permission request
- Given I see the permission request, when I tap "Allow", then notifications are enabled
- Given I see the permission request, when I tap "Don't Allow", then notifications are disabled
- Given I've denied permissions, when I go to Settings, then I see an option to enable notifications with instructions
- Given I've granted permissions, when I go to Settings, then I see notifications are enabled

**Technical Notes:**
- Request on first launch only
- Handle permission states
- Link to system settings if denied

---

### Story 6.2: Daily Task Reminder
**As a** user  
**I want to** receive a daily reminder of tasks due today  
**So that** I don't forget what needs to be done

**Priority:** Low  
**Story Points:** 3  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I've enabled notifications, when it's 9:00 AM, then I receive a notification "You have X tasks due today"
- Given I have no tasks due today, when it's 9:00 AM, then I don't receive a notification
- Given I receive a notification, when I tap it, then the app opens to the Today screen
- Given I've disabled notifications, when it's 9:00 AM, then I don't receive any notification
- Given I'm in the Settings screen, when I change the reminder time, then future notifications use the new time

**Technical Notes:**
- Local notifications only
- Default time: 9:00 AM
- Customizable time in settings
- Deep link to Today screen

---

### Story 6.3: Notification Settings
**As a** user  
**I want to** customize notification preferences  
**So that** reminders work best for my schedule

**Priority:** Low  
**Story Points:** 2  
**Persona:** Sarah, Alex

**Acceptance Criteria:**
- Given I'm in Settings, when I view notification options, then I see toggle for "Enable Notifications"
- Given I'm in Settings, when I view notification options, then I see "Reminder Time" with current time
- Given I tap "Reminder Time", when the time picker opens, then I can select any time
- Given I change the reminder time, when I save, then the new time is used for future notifications
- Given I disable notifications, when I save, then all scheduled notifications are cancelled

**Technical Notes:**
- Time picker component
- Cancel scheduled notifications on disable
- Reschedule on time change

---

## Story Sizing Summary

### Story Points Distribution
- **3 points:** 7 stories (complex features)
- **2 points:** 11 stories (moderate features)
- **1 point:** 1 story (simple feature)

**Total Story Points:** 42

### Priority Breakdown
- **High Priority:** 11 stories (core MVP features)
- **Medium Priority:** 6 stories (important but not critical)
- **Low Priority:** 2 stories (nice-to-have)

---

## Sprint Recommendations

### Sprint 1 (13 points) - Core Task Management
- Story 1.1: Create a Task (3)
- Story 1.2: View Task List (2)
- Story 1.3: Edit a Task (2)
- Story 1.4: Delete a Task (2)
- Story 1.5: Mark Task Complete (2)
- Story 2.1: Create Categories (2)

### Sprint 2 (13 points) - Organization & Filtering
- Story 2.2: Assign Task to Category (2)
- Story 2.3: Filter by Category (2)
- Story 2.4: Manage Categories (3)
- Story 3.1: Set Task Priority (2)
- Story 3.2: Set Task Due Date (3)
- Story 4.1: Filter by Status (2)

### Sprint 3 (11 points) - Advanced Features
- Story 3.3: Sort Tasks (2)
- Story 4.2: Combine Filters (3)
- Story 5.1: Today View (3)
- Story 5.2: Quick Complete (1)
- Story 6.1: Notification Permission (2)

### Sprint 4 (5 points) - Polish & Notifications
- Story 6.2: Daily Reminder (3)
- Story 6.3: Notification Settings (2)

---

## Definition of Done

A user story is considered "Done" when:
- [ ] All acceptance criteria are met
- [ ] Code is written and peer-reviewed
- [ ] Unit tests written and passing
- [ ] Integration tests passing
- [ ] UI matches design specifications
- [ ] Works on both iOS and Android
- [ ] Accessibility requirements met
- [ ] Performance requirements met
- [ ] No critical or high-priority bugs
- [ ] Product Owner has accepted the story
- [ ] Documentation updated

---

## Notes for Development Team

**Technical Considerations:**
- Use TypeScript for type safety
- Implement proper error handling for all user actions
- Ensure data persistence with AsyncStorage or SQLite
- Follow React Native best practices
- Optimize FlatList rendering for large datasets
- Implement proper loading states
- Add haptic feedback for key interactions
- Support both light and dark themes
- Test on various screen sizes

**Design Considerations:**
- Follow platform-specific design guidelines (iOS HIG, Material Design)
- Ensure minimum touch target size (44x44 iOS, 48x48 Android)
- Use consistent spacing and typography
- Provide clear visual feedback for all actions
- Design for one-handed use
- Consider accessibility (color contrast, screen readers)

**Testing Focus:**
- Data persistence across app restarts
- Edge cases (empty states, max character limits)
- Performance with large datasets
- Notification delivery and timing
- Filter and sort combinations
- Category deletion cascade effects
