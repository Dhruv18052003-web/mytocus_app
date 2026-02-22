# The lifecycle

Description: There are three phases 
1. Phase 1: 
- Named "Draft"
- In this phase the agent drafts "functional documentation" for respective "user story"
2. Phae 2:
- Named Planning
- In this phase the agent creates task+checklist file for respective "fucntional documentation"
3. Phase 3:
- Name "Execution"
- In this phase the agent implements the task+checklist
-- 

## Basic Folder Understanding:

* **Project Specification Folder:**
- /Users/admin/Documents/Projects/kiro/todos/specs

* **Assets:** - /Users/admin/Documents/Projects/kiro/todos/specs/assets
1. this folder contains files 
- to be used during implmentation cycle
- used as a referrence in the "user story"
2. examples:
- application logo
- icons images to be used 
- certificate files 
- android keystore
- ios provisional profile  

* **User Story:** 
1. /Users/admin/Documents/Projects/kiro/todos/specs/user_stories
- this is base folder 
2. /Users/admin/Documents/Projects/kiro/todos/specs/user_stories/pending 
- this folder contains user stories whose functional document is not yet created 
3. /Users/admin/Documents/Projects/kiro/todos/specs/user_stories/draft
- this folder contains user stories whose functional docuemnt is created
4. /Users/admin/Documents/Projects/kiro/todos/specs/user_stories/planned 
- this folder contains user stories whose task+checklist file is created
5. /Users/admin/Documents/Projects/kiro/todos/specs/user_stories/done
- this folder contains user stories whose implementation is completed

* **Functional Document (FD):** 
1. /Users/admin/Documents/Projects/kiro/todos/specs/fd
- this is base folder 
2. /Users/admin/Documents/Projects/kiro/todos/specs/fd/pending 
- this folder contains Function Document whose task+checklist file is not creted
3. /Users/admin/Documents/Projects/kiro/todos/specs/fd/planned 
- this folder contains Function Document whose task+checklist file is created
4. /Users/admin/Documents/Projects/kiro/todos/specs/fd/done
- this folder contains Function Document whose implementation is completed

* **Tasks:**
1. /Users/admin/Documents/Projects/kiro/todos/specs/tasks
- this is base folder 
2. /Users/admin/Documents/Projects/kiro/todos/specs/tasks/pending 
- this folder contains Tasks which is not implemented yet
3. /Users/admin/Documents/Projects/kiro/todos/specs/tasks/done 
- this folder contains Tasks whose implmentation is completd

* **User Acceptance (UAT):**
1. /Users/admin/Documents/Projects/kiro/todos/specs/uats/pending
- this folder contains pending UAT use_cases+checklists
2. /Users/admin/Documents/Projects/kiro/todos/specs/uats/done
- this folder contains completed UAT use_cases_checklists

* **Learnings Foldeer:** 
1. /Users/admin/Documents/Projects/kiro/todos/specs/learnings
- this is the base folder
2. /Users/admin/Documents/Projects/kiro/todos/specs/learnings/fd
- this folder contains learning and knowledgeware during function documntation process
3. /Users/admin/Documents/Projects/kiro/todos/specs/learnings/planning
- this folder contains learning and knowledgeware during planning process
4. /Users/admin/Documents/Projects/kiro/todos/specs/learnings/execution
- this folder contains learning and knowledgeware during execution process

* **Mobile Source Code:** /Users/admin/Documents/Projects/kiro/todos/my-tocus-app 
-- 

## Phase 1: Draft Functional Documentation
* **user stories: ** 
- pending user stories folder: /Users/admin/Documents/Projects/kiro/todos/specs/user_stories/pending folder
- each story will have a number, so naming will be \
1-first-step.md, 2-reusable-components.md, 3-custom-splash.md, 1.4-dashboard.md, 1.4.1-new-tocus.md, 1.5-search.md, 1.5.1-change-status.md - these are just examples

* **how to proceed?** when i say -> fd <user_story_name>

1. search for the user story 
- within "pending user stories folder"
- if found then proceed with "step 2" onward
- if not found show appropriate error and stop 

2. get overall idea of what function documentation is done so far \
by reading all lines of all the fuunctional document files within: 
- Pending FDs: /Users/admin/Documents/Projects/kiro/todos/specs/fd/pending
- Planned FDS: /Users/admin/Documents/Projects/kiro/todos/specs/fd/planned 
- Completed FDs: /Users/admin/Documents/Projects/kiro/todos/specs/fd/done 

3. get overall idea of what planning (tasks-checklist) have beed created so far \
by referring all lines of all the tasks files within: 
- Pending Tasks: /Users/admin/Documents/Projects/kiro/todos/specs/tasks/pending
- Completed FDs: /Users/admin/Documents/Projects/kiro/todos/specs/tasks/done 

4. get overall idea of what you have learned while creating functional document so far \
by referring all lines of all the files within \
/Users/admin/Documents/Projects/kiro/todos/specs/learnings/fd folder

5. You can devide a "user story" into multiple funtional documents based on logical groupings. here is the naming rules.
- case 1: there is a single fd for a "user story", user story is 1-first-step.md then fd name is 1.1-first-step.md
- case 2: there are several fds for a "user story", user story name is 1-first-step.md then fd name is 1.1-<userstory name>-initilization.md, 1.2-<userstory name>-db-setup.md, 1.3-<userstory name>-reusable-components.md
- case 3: same as case #2, there are several fds for a "user story", user story name is 4-todos.md then fd name is 4.1-<userstory name>-create.md, 4.2-<userstory name>-listing.md, 4.3-<userstory name>-change-status.md

6. Draft Functional Document 
- it should be detailed, comprehensive
- it must cover all the poins mentioned in the resective user story - not negitioable 
- there must be hirarchy of FD points
- Each section is numbered as 1, 2, 3, 4 etc
- Each sub-section is numbeed as 1.1, 1.2, 1.3, 1.4
- You may have further levels as per your understanding and knowledge 

7. fucntional documntation should include below points, you can resuffle based on your understanding 
`
1. User Story Statement
- As a [user type], I want [goal], so that [benefit]

2. Acceptance Criteria
- Clear, testable conditions that define "done"
- Given/When/Then format (Gherkin style) or bullet points
- Cover happy path and edge cases

3. Business Context
- Why this feature matters
- Business value/impact
- Priority and dependencies

4. Functional Requirements
- Detailed behavior specifications
- User interactions and workflows
- Input/output expectations
- Validation rules

5. UI/UX Specifications
- Screen layouts or wireframes
- User flow diagrams
- Interaction patterns
- Error states and messaging

6. Technical Considerations
- API endpoints needed
- Data models/schema
- Third-party integrations
- Performance requirements
- Security/permissions

7. Edge Cases & Error Handling
- What happens when things go wrong
- Boundary conditions
- Network failures, timeouts
- Invalid inputs

8. Out of Scope
- What's explicitly NOT included
- Future enhancements

9. Testing Scenarios
- Key test cases to validate
- I don't have capability to create Platform-specific (ios/android) build \
so please avoid such test cases

10. Dependencies
- Related stories or features
- External systems
- Prerequisites

11. Assumptions
- What we're assuming to be true
- Constraints

This structure ensures developers have everything needed to implement the feature without constant back-and-forth clarification.
`

8. Where to create FD?
- /Users/admin/Documents/Projects/kiro/todos/specs/fd/pending


9. What to do on completing FD draft?
- move respective user_story file from \
/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/pending \
to \
/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/draft 

10. record your learning/knowledgeware while creating function document
- create or update files within \
/Users/admin/Documents/Projects/kiro/todos/specs/learnings/fd folder
-- 

## Phase 2: planning
* **Function Documents:** 
- pending FDs folder: /Users/admin/Documents/Projects/kiro/todos/specs/fd/pending folder

* **how to proceed?** when i say -> plan <fd_name>
1. search for the fd file 
- within "pending fds folder"
- if found then proceed with "step 2" onward
- if not found show appropriate error and stop 

2. get overall idea of what function documentation you already have considered and planned so far \
by reading all lines of all the fuunctional document files within: 
- Planned FDS: /Users/admin/Documents/Projects/kiro/todos/specs/fd/planned 
- Completed FDs: /Users/admin/Documents/Projects/kiro/todos/specs/fd/done 

3. get overall idea of what you have planning (tasks-checklist) for so far \
by referring all lines of all the tasks files within: 
- Pending Tasks: /Users/admin/Documents/Projects/kiro/todos/specs/tasks/pending
- Completed Tasks: /Users/admin/Documents/Projects/kiro/todos/specs/tasks/done 

4. get overall idea of what you have learned while planning so far \
by referring all lines of all the files within \
/Users/admin/Documents/Projects/kiro/todos/specs/learnings/planning folder

5. Draft Task+Checklist 
- it should be detailed, comprehensive
- it must cover all the poins mentioned in the resective FD - not negitioable 
- there must be hirarchy of task+checklist points
- Each group is numbered as 1, 2, 3, 4 etc
- Each sub-group is numbeed as 1.1, 1.2, 1.3, 1.4
- You may have further levels as per your understanding and knowledge 
- map FD points with task+checklist one to one or many, so you will get the idea that nothing is left behind
- There are several points like verification/unit test/functional test that agent cannot complete, \
so agent should identify such points and create a user acceptance file (naming <story_name>>.md) \
within /Users/admin/Documents/Projects/kiro/todos/specs/uats/pending. \
it is typically a checklist that user has to complete 
- make sure that uats should not be part of task-checklists, \
so when you are done with the execution, then there should not be \
any checkpoint remaining pending which agent cannot complete

6. Where to create Task file?
- /Users/admin/Documents/Projects/kiro/todos/specs/tasks/pending
- Task file naming should be same as respective <fd_name>

7. What to do on completing FD draft?
- move respective FD file from \
/Users/admin/Documents/Projects/kiro/todos/specs/fd/pending \
to \
/Users/admin/Documents/Projects/kiro/todos/specs/fd/planned 
- move respective user_story file from \
/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/draft \
to \
/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/planned 

8. record your learning/knowledgeware while creating planning document
- create or update files within \
/Users/admin/Documents/Projects/kiro/todos/specs/learnings/planning folder
-- 
 
## Phase 3: Execution, there are several ways to execute task-checklist
* **tasks:** 
- Pending: task files in \
/Users/admin/Documents/Projects/kiro/todos/specs/tasks/pending \
folder are considered either pending tasks or partial completed tasks 
- Completed: task files in \
/Users/admin/Documents/Projects/kiro/todos/specs/tasks/done \
folder are considered completed tasks 

* **Execute specific task:**
- The prompt: execute <task-checklist-filename>
- agent will check <task-checklist-filename> within \
/Users/admin/Documents/Projects/kiro/todos/specs/tasks/pending \
folder and execute it otherwise show appropriate error message if file not found

* **Execute Pending tasks:** 
1. possible prompts are:
- execute remaining
- execute pending
- continue execution 

2. the agent should pic the first task-checklist file from the pending tasks folder
- how? each file has a number prefix like 1.1, 1.2, 1.2.1, 1.2.1, 1.3, 1.4
- it should pic the first one, here 1.1, so agent pics task-checklist file name starts with 1.1
- agent executes one task file at a time, it never executes all pending tasks at once 

* **how to proceed?: **
1. get overall idea of what you have implemented so far by referring all lines of all the completed tasks files within: 
- Completed Tasks folder: /Users/admin/Documents/Projects/kiro/todos/specs/tasks/done 

2. get overall idea of what you have learned so far by referring all lines of all the learning files within: 
- Learnings Folder: /Users/admin/Documents/Projects/kiro/todos/specs/learnings/execution

3. read all lines of task-checklist file that you are going to execute

4. attend each check point within checklist sequentially till end of the file

5. mark checkpoint as completed and update the task-checklist file

6. once completed all the checkpoints then verify and resolve
- TypeScript compilation (npx tsc --noEmit)
- ESLint checks (npm run lint)
- Prettier formatting
- Jest unit tests (npm run test)
- Import/export errors
- Type errors
- Syntax errors
- Package dependency issues

7. Update the overall status of the task-checklist and move it to \
 /Users/admin/Documents/Projects/kiro/todos/specs/tasks/done folder

8. move respective FD file from \
/Users/admin/Documents/Projects/kiro/todos/specs/fd/planned \
 to \
/Users/admin/Documents/Projects/kiro/todos/specs/fd/done 

9. move respective user_story file from \
/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/planned \
to \
/Users/admin/Documents/Projects/kiro/todos/specs/user_stories/done 

10. create a learning file (naming <task-checklist-name>.md) within \
/Users/admin/Documents/Projects/kiro/todos/specs/learnings/execution \
folder with structured sections like (you can resuffle)
- summary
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
--