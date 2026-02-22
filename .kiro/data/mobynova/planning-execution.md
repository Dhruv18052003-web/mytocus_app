# The Lifecycle

There are three phases:

1. **Phase 1: Draft**
   - Agent drafts "functional documentation" for respective "user story"

2. **Phase 2: Planning**
   - Agent creates task+checklist file for respective "functional documentation"

3. **Phase 3: Execution**
   - Agent implements the task+checklist

---

## Basic Folder Understanding

### Project Specification Folder
- `/Users/admin/Documents/Projects/kiro/todos/specs`

### Assets
- **Path:** `/Users/admin/Documents/Projects/kiro/todos/specs/assets`
- Contains files to be used during implementation cycle
- Used as reference in user stories
- Examples: application logo, icons, certificate files, android keystore, ios provisional profile

### User Story
- **Base:** `/Users/admin/Documents/Projects/kiro/todos/specs/user_stories`
- **Pending:** `/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/pending` - user stories whose functional document is not yet created
- **Draft:** `/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/draft` - user stories whose functional document is created
- **Planned:** `/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/planned` - user stories whose task+checklist file is created
- **Done:** `/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/done` - user stories whose implementation is completed

### Functional Document (FD)
- **Base:** `/Users/admin/Documents/Projects/kiro/todos/specs/fd`
- **Pending:** `/Users/admin/Documents/Projects/kiro/todos/specs/fd/pending` - FDs whose task+checklist file is not created
- **Planned:** `/Users/admin/Documents/Projects/kiro/todos/specs/fd/planned` - FDs whose task+checklist file is created
- **Done:** `/Users/admin/Documents/Projects/kiro/todos/specs/fd/done` - FDs whose implementation is completed

### Tasks
- **Base:** `/Users/admin/Documents/Projects/kiro/todos/specs/tasks`
- **Pending:** `/Users/admin/Documents/Projects/kiro/todos/specs/tasks/pending` - tasks not implemented yet
- **Done:** `/Users/admin/Documents/Projects/kiro/todos/specs/tasks/done` - tasks whose implementation is completed

### User Acceptance (UAT)
- **Pending:** `/Users/admin/Documents/Projects/kiro/todos/specs/uats/pending` - pending UAT use_cases+checklists
- **Done:** `/Users/admin/Documents/Projects/kiro/todos/specs/uats/done` - completed UAT use_cases+checklists

### Learnings Folder
- **Base:** `/Users/admin/Documents/Projects/kiro/todos/specs/learnings`
- **FD:** `/Users/admin/Documents/Projects/kiro/todos/specs/learnings/fd` - learning and knowledgeware during function documentation process
- **Planning:** `/Users/admin/Documents/Projects/kiro/todos/specs/learnings/planning` - learning and knowledgeware during planning process
- **Execution:** `/Users/admin/Documents/Projects/kiro/todos/specs/learnings/execution` - learning and knowledgeware during execution process

### Mobile Source Code
- `/Users/admin/Documents/Projects/kiro/todos/my-tocus-app`

---

## Phase 1: Draft Functional Documentation

### User Stories
- Pending user stories folder: `/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/pending`
- Naming examples: `1-first-step.md`, `2-reusable-components.md`, `3-custom-splash.md`, `1.4-dashboard.md`, `1.4.1-new-tocus.md`, `1.5-search.md`, `1.5.1-change-status.md`

### Command
```
fd <user_story_name>
```

### Process

**Step 1:** Search for the user story
- Within "pending user stories folder"
- If found, proceed with step 2 onward
- If not found, show appropriate error and stop

**Step 2:** Get overall idea of what function documentation is done so far
- Read all lines of all functional document files within:
  - Pending FDs: `/Users/admin/Documents/Projects/kiro/todos/specs/fd/pending`
  - Planned FDs: `/Users/admin/Documents/Projects/kiro/todos/specs/fd/planned`
  - Completed FDs: `/Users/admin/Documents/Projects/kiro/todos/specs/fd/done`

**Step 3:** Get overall idea of what planning (tasks-checklist) have been created so far
- Refer all lines of all tasks files within:
  - Pending Tasks: `/Users/admin/Documents/Projects/kiro/todos/specs/tasks/pending`
  - Completed Tasks: `/Users/admin/Documents/Projects/kiro/todos/specs/tasks/done`

**Step 4:** Get overall idea of what you have learned while creating functional document so far
- Refer all lines of all files within `/Users/admin/Documents/Projects/kiro/todos/specs/learnings/fd` folder

**Step 5:** FD Naming Rules
You can divide a "user story" into multiple functional documents based on logical groupings:
- **Case 1:** Single FD for a user story
  - User story: `1-first-step.md` → FD name: `1.1-first-step.md`
- **Case 2:** Several FDs for a user story
  - User story: `1-first-step.md` → FD names: `1.1-first-step-initialization.md`, `1.2-first-step-db-setup.md`, `1.3-first-step-reusable-components.md`
- **Case 3:** Same as case #2
  - User story: `4-todos.md` → FD names: `4.1-todos-create.md`, `4.2-todos-listing.md`, `4.3-todos-change-status.md`

**Step 6:** Draft Functional Document
- Should be detailed, comprehensive
- Must cover all points mentioned in respective user story (not negotiable)
- Must have hierarchy of FD points
- Each section numbered as 1, 2, 3, 4, etc.
- Each sub-section numbered as 1.1, 1.2, 1.3, 1.4
- May have further levels as per understanding and knowledge

**Step 7:** Functional Documentation Structure
(You can reshuffle based on your understanding)

1. **User Story Statement**
   - As a [user type], I want [goal], so that [benefit]

2. **Acceptance Criteria**
   - Clear, testable conditions that define "done"
   - Given/When/Then format (Gherkin style) or bullet points
   - Cover happy path and edge cases

3. **Business Context**
   - Why this feature matters
   - Business value/impact
   - Priority and dependencies

4. **Functional Requirements**
   - Detailed behavior specifications
   - User interactions and workflows
   - Input/output expectations
   - Validation rules

5. **UI/UX Specifications**
   - Screen layouts or wireframes
   - User flow diagrams
   - Interaction patterns
   - Error states and messaging

6. **Technical Considerations**
   - API endpoints needed
   - Data models/schema
   - Third-party integrations
   - Performance requirements
   - Security/permissions

7. **Edge Cases & Error Handling**
   - What happens when things go wrong
   - Boundary conditions
   - Network failures, timeouts
   - Invalid inputs

8. **Out of Scope**
   - What's explicitly NOT included
   - Future enhancements

9. **Testing Scenarios**
   - Key test cases to validate
   - Avoid platform-specific (iOS/Android) build test cases

10. **Dependencies**
    - Related stories or features
    - External systems
    - Prerequisites

11. **Assumptions**
    - What we're assuming to be true
    - Constraints

**Step 8:** Where to create FD?
- Location: `/Users/admin/Documents/Projects/kiro/todos/specs/fd/pending`
- FD file naming should be same as respective `<user_story_name>`

**Step 9:** What to do on completing FD draft?
- Move respective user_story file from `/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/pending` to `/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/draft`

**Step 10:** Record your learning/knowledgeware while creating function document
- Create or update files within `/Users/admin/Documents/Projects/kiro/todos/specs/learnings/fd` folder

---

## Phase 2: Planning

### Function Documents
- Pending FDs folder: `/Users/admin/Documents/Projects/kiro/todos/specs/fd/pending`

### Command
```
plan <fd_name>
```

### Process

**Step 1:** Search for the FD file
- Within "pending FDs folder"
- If found, proceed with step 2 onward
- If not found, show appropriate error and stop

**Step 2:** Get overall idea of what function documentation you already have considered and planned so far
- Read all lines of all functional document files within:
  - Planned FDs: `/Users/admin/Documents/Projects/kiro/todos/specs/fd/planned`
  - Completed FDs: `/Users/admin/Documents/Projects/kiro/todos/specs/fd/done`

**Step 3:** Get overall idea of what you have planning (tasks-checklist) for so far
- Refer all lines of all tasks files within:
  - Pending Tasks: `/Users/admin/Documents/Projects/kiro/todos/specs/tasks/pending`
  - Completed Tasks: `/Users/admin/Documents/Projects/kiro/todos/specs/tasks/done`

**Step 4:** Get overall idea of what you have learned while planning so far
- Refer all lines of all files within `/Users/admin/Documents/Projects/kiro/todos/specs/learnings/planning` folder

**Step 5:** Draft Task+Checklist
- Should be detailed, comprehensive
- Must cover all points mentioned in respective FD (not negotiable)
- Must have hierarchy of task+checklist points
- Each group numbered as 1, 2, 3, 4, etc.
- Each sub-group numbered as 1.1, 1.2, 1.3, 1.4
- May have further levels as per understanding and knowledge
- Map FD points with task+checklist one-to-one or many, so you get the idea that nothing is left behind
- There are several points like verification/unit test/functional test that agent cannot complete, so agent should identify such points and create a user acceptance file (naming `<story_name>.md`) within `/Users/admin/Documents/Projects/kiro/todos/specs/uats/pending`. It is typically a checklist that user has to complete
- Make sure that UATs should not be part of task-checklists, so when you are done with execution, there should not be any checkpoint remaining pending which agent cannot complete

**Step 6:** Where to create Task file?
- Location: `/Users/admin/Documents/Projects/kiro/todos/specs/tasks/pending`
- Task file naming should be same as respective `<fd_name>`

**Step 7:** What to do on completing planning?
- Move respective FD file from `/Users/admin/Documents/Projects/kiro/todos/specs/fd/pending` to `/Users/admin/Documents/Projects/kiro/todos/specs/fd/planned`
- Move respective user_story file from `/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/draft` to `/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/planned`

**Step 8:** Record your learning/knowledgeware while creating planning document
- Create or update files within `/Users/admin/Documents/Projects/kiro/todos/specs/learnings/planning` folder

---

## Phase 3: Execution

### Tasks
- **Pending:** Task files in `/Users/admin/Documents/Projects/kiro/todos/specs/tasks/pending` folder are considered either pending tasks or partial completed tasks
- **Completed:** Task files in `/Users/admin/Documents/Projects/kiro/todos/specs/tasks/done` folder are considered completed tasks

### Execute Specific Task
**Command:**
```
execute <task-checklist-filename>
```
- Agent will check `<task-checklist-filename>` within `/Users/admin/Documents/Projects/kiro/todos/specs/tasks/pending` folder and execute it
- Otherwise show appropriate error message if file not found

### Execute Pending Tasks
**Possible Commands:**
```
execute remaining
execute pending
continue execution
```

**How it works:**
- Agent should pick the first task-checklist file from the pending tasks folder
- Each file has a number prefix like 1.1, 1.2, 1.2.1, 1.3, 1.4
- It should pick the first one (e.g., 1.1), so agent picks task-checklist file name that starts with 1.1
- Agent executes one task file at a time, it never executes all pending tasks at once

### Process

**Step 1:** Get overall idea of what you have implemented so far
- Refer all lines of all completed tasks files within:
  - Completed Tasks folder: `/Users/admin/Documents/Projects/kiro/todos/specs/tasks/done`

**Step 2:** Get overall idea of what you have learned so far
- Refer all lines of all learning files within:
  - Learnings Folder: `/Users/admin/Documents/Projects/kiro/todos/specs/learnings/execution`

**Step 3:** Read all lines of task-checklist file that you are going to execute

**Step 4:** Attend each checkpoint within checklist sequentially till end of the file

**Step 5:** Mark checkpoint as completed and update the task-checklist file

**Step 6:** Once completed all checkpoints, verify and resolve:
- TypeScript compilation (`npx tsc --noEmit`)
- ESLint checks (`npm run lint`)
- Prettier formatting
- Jest unit tests (`npm run test`)
- Import/export errors
- Type errors
- Syntax errors
- Package dependency issues

**Step 7:** Update the overall status of the task-checklist and move it to `/Users/admin/Documents/Projects/kiro/todos/specs/tasks/done` folder

**Step 8:** Move respective FD file from `/Users/admin/Documents/Projects/kiro/todos/specs/fd/planned` to `/Users/admin/Documents/Projects/kiro/todos/specs/fd/done`

**Step 9:** Move respective user_story file from `/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/planned` to `/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/done`

**Step 10:** Create a learning file (naming `<task-checklist-name>.md`) within `/Users/admin/Documents/Projects/kiro/todos/specs/learnings/execution` folder with structured sections like (you can reshuffle):
- Summary
- What Worked
- What Didn't Work
- Challenges & Solutions
- Best Practices
- Reusable Patterns
- Design Decisions
- Gotchas
- Future Improvements
- Key Takeaways
- Code Snippets for Future Reference
- Dependencies Used
- Files Modified
- Performance Notes
- Anti-patterns avoided: What NOT to do
- Code snippets: Reusable code blocks
- Performance metrics: Before/after measurements
- Breaking changes: API changes that affect other stories
- Apply proven patterns and solutions
- Avoid known issues and pitfalls
- Leverage reusable code snippets
- Make informed design decisions
- Ensure consistency with previous implementations
