# Tasks: Navigation System + Customer Details Form + Feedback Form

**Input**: Design documents from `/specs/004-feedback-form/` (combined implementation of specs 002, 003, 004)
**Prerequisites**: plan.md, spec.md (002, 003, 004), research.md, data-model.md, contracts/

**Tests**: Manual testing per constitution (Phase 1). No automated test tasks included.

**Organisation**: Tasks are grouped by user story to enable independent implementation and testing of each vertical slice.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (Nav1, Nav2, CD1, FB1, etc.)
- Include exact file paths in descriptions

## User Story Mapping

| ID | Spec | Story | Priority | Description |
|----|------|-------|----------|-------------|
| Nav1 | 002 | View Forms in Sidebar | P1 | Display forms list in sidebar |
| Nav2 | 002 | Switch Between Forms | P1 | Click to switch active form |
| Nav3 | 002 | Visual Indication of Active Form | P2 | Highlight active form |
| Nav4 | 002 | Sidebar Collapse/Expand | P3 | Collapse/expand sidebar |
| CD1 | 003 | Create Customer Details Form | P1 | Create form from template |
| CD2 | 003 | Fill and Submit Form | P1 | Form submission with validation |
| CD3 | 003 | View Form Submissions | P1 | Display submissions list |
| CD4 | 003 | Field Validation Feedback | P2 | Inline validation errors |
| CD5 | 003 | Customise Form Name | P3 | Rename forms |
| FB1 | 004 | Create Feedback Form | P1 | Create feedback template |
| FB2 | 004 | Submit Star Rating | P1 | Star rating component |
| FB3 | 004 | Submit NPS Score | P1 | NPS score component |
| FB4 | 004 | Add Optional Comments | P2 | Comments textarea |
| FB5 | 004 | View Feedback Submissions | P1 | Display feedback submissions |
| FB6 | 004 | Customise Form Name | P3 | Rename feedback forms |

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialisation, dependencies, and type system extensions

- [X] T001 Install uuid package for form ID generation: `npm install uuid && npm install -D @types/uuid`
- [X] T002 [P] Add ShadCN dialog component: `npx shadcn@latest add dialog`
- [X] T003 [P] Add ShadCN textarea component: `npx shadcn@latest add textarea`
- [X] T004 [P] Add ShadCN scroll-area component: `npx shadcn@latest add scroll-area`
- [X] T005 [P] Add ShadCN tooltip component: `npx shadcn@latest add tooltip`
- [X] T006 [P] Add ShadCN table component: `npx shadcn@latest add table`
- [X] T007 [P] Add ShadCN badge component: `npx shadcn@latest add badge`
- [X] T008 [P] Add ShadCN alert component: `npx shadcn@latest add alert`
- [X] T009 Extend type definitions in src/types/index.ts: add FormTemplate type, extend FormFieldType with 'tel', 'star-rating', 'nps-score', add template field to Form interface, add SIDEBAR_COLLAPSED to STORAGE_KEYS

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before user stories can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T010 [P] Create useNavigationState hook in src/hooks/useNavigationState.ts: manage sidebar collapse state with localStorage persistence
- [X] T011 [P] Create useForms hook in src/hooks/useForms.ts: manage forms state, active form selection, CRUD operations
- [X] T012 Add navigation state functions to src/lib/storage.ts: getSidebarCollapsed() and setSidebarCollapsed()
- [X] T013 Create form templates module in src/lib/form-templates.ts: TemplateDefinition interface, CUSTOMER_DETAILS_TEMPLATE, FEEDBACK_TEMPLATE, getTemplateDefinitions(), createFormFromTemplate()
- [X] T014 Create directory structure: mkdir -p src/components/forms/fields src/components/navigation src/hooks

**Checkpoint**: Foundation ready; user story implementation can now begin

---

## Phase 3: Navigation - View Forms in Sidebar [Nav1] (Priority: P1) 🎯 MVP

**Goal**: Display all forms in sidebar with empty state when no forms exist

**Independent Test**: Load application with/without pre-existing forms in localStorage; verify sidebar displays all form names or empty state message

### Implementation for Nav1

- [X] T015 [Nav1] Create FormListItem component in src/components/navigation/FormListItem.tsx: display form title, handle truncation with ellipsis, keyboard focusable
- [X] T016 [Nav1] Update Sidebar component in src/components/layout/Sidebar.tsx: accept forms prop, render FormListItem for each form, display empty state when no forms ("No forms yet. Create your first form to get started.")
- [X] T017 [Nav1] Add ScrollArea to Sidebar for scrollable form list when content exceeds viewport
- [X] T018 [Nav1] Integrate Sidebar with App state in src/App.tsx: pass forms from useForms hook to Sidebar

**Checkpoint**: Nav1 complete; forms appear in sidebar (or empty state shows)

---

## Phase 4: Navigation - Switch Between Forms [Nav2] (Priority: P1)

**Goal**: Click form in sidebar to switch active form displayed in main content

**Independent Test**: Click different form names in sidebar; verify main content area updates to show selected form

### Implementation for Nav2

- [X] T019 [Nav2] Add onFormSelect prop to Sidebar in src/components/layout/Sidebar.tsx: handle form selection callback
- [X] T020 [Nav2] Update FormListItem in src/components/navigation/FormListItem.tsx: call onSelect on click and Enter key press
- [X] T021 [Nav2] Update App in src/App.tsx: wire onFormSelect to useForms.setActiveFormId, conditionally render active form in main content area

**Checkpoint**: Nav2 complete; clicking forms switches display

---

## Phase 5: Navigation - Visual Indication of Active Form [Nav3] (Priority: P2)

**Goal**: Visually highlight which form is currently selected in the sidebar

**Independent Test**: Select different forms; verify selected form has distinct visual styling (background colour)

### Implementation for Nav3

- [X] T022 [Nav3] Update Sidebar in src/components/layout/Sidebar.tsx: pass activeFormId prop, compare with each form
- [X] T023 [Nav3] Update FormListItem in src/components/navigation/FormListItem.tsx: accept isActive prop, apply accent background colour when active, add aria-current="page" for accessibility

**Checkpoint**: Nav3 complete; active form visually distinguished

---

## Phase 6: Customer Details - Create Form [CD1] (Priority: P1)

**Goal**: User can create a Customer Details form from template

**Independent Test**: Click "Create Form", select "Customer Details", verify new form appears with Full Name, Email, Phone, Company fields

### Implementation for CD1

- [X] T024 [CD1] Create CreateFormDialog component in src/components/forms/CreateFormDialog.tsx: modal dialog showing template cards (Customer Details, Feedback), call onFormCreated with new form
- [X] T025 [CD1] Add "Create New Form" button to Header in src/components/layout/Header.tsx: opens CreateFormDialog
- [X] T026 [CD1] Update App in src/App.tsx: manage dialog open state, handle onFormCreated by calling useForms.createForm and setting new form as active

**Checkpoint**: CD1 complete; can create Customer Details form

---

## Phase 7: Customer Details - Fill and Submit Form [CD2] (Priority: P1)

**Goal**: Visitor can fill in Customer Details form fields and submit

**Independent Test**: Fill Full Name and Email, submit, verify data saved and confirmation shown; leave required field empty, verify validation error

### Implementation for CD2

- [X] T027 [P] [CD2] Create TextField component in src/components/forms/fields/TextField.tsx: Label + Input with error display, support text/email/tel types, required indicator
- [X] T028 [P] [CD2] Create TextareaField component in src/components/forms/fields/TextareaField.tsx: Label + Textarea with error display (for future use and Comments field)
- [X] T029 [CD2] Create FormRenderer component in src/components/forms/FormRenderer.tsx: render form title/description, render fields by type, manage local form state, validate on submit, call onSubmit with answers
- [X] T030 [CD2] Implement validation logic in FormRenderer: required field check (trim whitespace), email format regex /^[^\s@]+@[^\s@]+\.[^\s@]+$/, collect all errors and display simultaneously
- [X] T031 [CD2] Create submission confirmation in FormRenderer: show Alert with success message, clear form after submission
- [X] T032 [CD2] Update App in src/App.tsx: render FormRenderer when form is active in 'form' view mode, handle onSubmit by calling useForms.submitResponse

**Checkpoint**: CD2 complete; can fill and submit Customer Details form

---

## Phase 8: Customer Details - View Submissions [CD3] (Priority: P1)

**Goal**: User can view all submissions for a Customer Details form

**Independent Test**: Submit form, navigate to submissions view, verify submitted data appears in list

### Implementation for CD3

- [X] T033 [CD3] Create SubmissionsView component in src/components/forms/SubmissionsView.tsx: display submissions in Table format, show Date (DD/MM/YYYY HH:mm), render columns based on form fields
- [X] T034 [CD3] Create date formatting utility: format ISO timestamp to British format DD/MM/YYYY HH:mm
- [X] T035 [CD3] Add view toggle to App in src/App.tsx: buttons to switch between 'form' and 'submissions' views, pass submissions from useForms to SubmissionsView
- [X] T036 [CD3] Handle empty state in SubmissionsView: display message when no submissions exist

**Checkpoint**: CD3 complete; can view Customer Details submissions

---

## Phase 9: Feedback - Create Form [FB1] (Priority: P1)

**Goal**: User can create a Feedback form from template

**Independent Test**: Click "Create Form", select "Feedback", verify new form appears with Star Rating, NPS Score, Comments fields

### Implementation for FB1

- [X] T037 [FB1] Add Feedback template card to CreateFormDialog in src/components/forms/CreateFormDialog.tsx: show both Customer Details and Feedback options with descriptions and icons

**Checkpoint**: FB1 complete; can create Feedback form

---

## Phase 10: Feedback - Star Rating [FB2] (Priority: P1)

**Goal**: Interactive star rating component (1-5 stars) with hover preview

**Independent Test**: Click on 3rd star, verify stars 1-3 highlighted; hover over different stars, verify preview; submit without selection, verify validation error

### Implementation for FB2

- [X] T038 [FB2] Create StarRating component in src/components/forms/fields/StarRating.tsx: 5 Lucide Star icons, selectedRating and hoverRating state, filled stars up to value, hover preview, click to select
- [X] T039 [FB2] Add keyboard navigation to StarRating: arrow keys to navigate, Enter/Space to select, role="radiogroup", aria-label on container
- [X] T040 [FB2] Update FormRenderer in src/components/forms/FormRenderer.tsx: render StarRating for 'star-rating' field type, pass value/onChange/error props

**Checkpoint**: FB2 complete; star rating interactive and validates

---

## Phase 11: Feedback - NPS Score [FB3] (Priority: P1)

**Goal**: Interactive NPS score selector (0-10) with visual feedback

**Independent Test**: Click on "8", verify button highlighted; click "9", verify selection changes; submit without selection, verify validation error

### Implementation for FB3

- [X] T041 [FB3] Create NPSScore component in src/components/forms/fields/NPSScore.tsx: row of 11 buttons (0-10), selectedScore state, highlight selected button, click to select
- [X] T042 [FB3] Add keyboard navigation to NPSScore: arrow keys to navigate, Enter/Space to select, role="radiogroup", aria-label on container
- [X] T043 [FB3] Update FormRenderer in src/components/forms/FormRenderer.tsx: render NPSScore for 'nps-score' field type, pass value/onChange/error props
- [X] T044 [FB3] Add NPS validation to FormRenderer: required, must be 0-10

**Checkpoint**: FB3 complete; NPS score interactive and validates

---

## Phase 12: Feedback - View Submissions [FB5] (Priority: P1)

**Goal**: View feedback submissions with visual star display and NPS badges

**Independent Test**: Submit feedback, view submissions, verify stars displayed visually, NPS shown with number and category badge

### Implementation for FB5

- [X] T045 [FB5] Create StarDisplay component in src/components/forms/fields/StarRating.tsx (or separate file): read-only star display for submissions view
- [X] T046 [FB5] Create NPSBadge component in src/components/forms/SubmissionsView.tsx: display NPS number with category badge (Detractor 0-6, Passive 7-8, Promoter 9-10)
- [X] T047 [FB5] Update SubmissionsView in src/components/forms/SubmissionsView.tsx: detect form template, render StarDisplay for star-rating fields, render NPSBadge for nps-score fields

**Checkpoint**: FB5 complete; feedback submissions display correctly

---

## Phase 13: Customer Details - Field Validation Feedback [CD4] (Priority: P2)

**Goal**: Enhanced inline validation with immediate feedback

**Independent Test**: Enter invalid email, blur field, verify inline error appears; correct error, verify message disappears

### Implementation for CD4

- [X] T048 [CD4] Add onBlur validation to TextField in src/components/forms/fields/TextField.tsx: validate on blur, update error state
- [X] T049 [CD4] Update FormRenderer validation in src/components/forms/FormRenderer.tsx: validate individual fields on blur, update fieldErrors state, clear error when field becomes valid

**Checkpoint**: CD4 complete; inline validation provides immediate feedback

---

## Phase 14: Feedback - Optional Comments [FB4] (Priority: P2)

**Goal**: Comments textarea field works correctly (optional, saved with submission)

**Independent Test**: Type comment, submit with valid ratings, verify comment saved; submit without comment, verify form submits successfully

### Implementation for FB4

- [X] T050 [FB4] Update FormRenderer in src/components/forms/FormRenderer.tsx: render TextareaField for 'textarea' field type
- [X] T051 [FB4] Update SubmissionsView in src/components/forms/SubmissionsView.tsx: display comments, truncate long text (100 chars), add expandable view for full text

**Checkpoint**: FB4 complete; comments field works correctly

---

## Phase 15: Navigation - Sidebar Collapse/Expand [Nav4] (Priority: P3)

**Goal**: User can collapse/expand sidebar; state persists across sessions

**Independent Test**: Click collapse button, verify sidebar collapses; refresh page, verify sidebar remains collapsed; expand, refresh, verify expanded

### Implementation for Nav4

- [X] T052 [Nav4] Add collapse toggle button to Sidebar in src/components/layout/Sidebar.tsx: ChevronLeft/Right icon, call onToggleCollapse
- [X] T053 [Nav4] Implement collapsed mode in Sidebar: narrow width, hide text, show only icons/initials
- [X] T054 [Nav4] Update FormListItem for collapsed mode in src/components/navigation/FormListItem.tsx: show first letter/icon when collapsed, tooltip with full name
- [X] T055 [Nav4] Connect useNavigationState in App in src/App.tsx: pass isCollapsed and onToggleCollapse to Sidebar

**Checkpoint**: Nav4 complete; sidebar collapse works with persistence

---

## Phase 16: Form Renaming [CD5, FB6] (Priority: P3)

**Goal**: User can rename Customer Details and Feedback forms

**Independent Test**: Create form, edit name, verify new name saved and displayed in sidebar

### Implementation for CD5/FB6

- [X] T056 [CD5/FB6] Add form title editing to FormRenderer in src/components/forms/FormRenderer.tsx: editable title with inline edit or modal
- [X] T057 [CD5/FB6] Implement updateFormTitle in useForms hook in src/hooks/useForms.ts: update form title, save to storage
- [X] T058 [CD5/FB6] Connect title editing in App in src/App.tsx: pass onUpdateTitle handler to FormRenderer

**Checkpoint**: CD5/FB6 complete; can rename forms

---

## Phase 17: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility enhancements, edge cases, and final polish

- [X] T059 [P] Add Tooltip to FormListItem for truncated names in src/components/navigation/FormListItem.tsx: show full name on hover when truncated
- [X] T060 [P] Add ARIA labels to Sidebar in src/components/layout/Sidebar.tsx: role="navigation", aria-label="Form navigation"
- [X] T061 [P] Add focus management to CreateFormDialog: focus first element on open, return focus on close
- [X] T062 Handle localStorage quota exceeded error: display user-friendly error message in FormRenderer/SubmissionsView
- [X] T063 Run npm run lint and fix any linting errors
- [X] T064 Run npm run build and fix any TypeScript errors
- [ ] T065 Manual testing: verify all acceptance scenarios from specs 002, 003, 004

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion; BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - Navigation stories (Nav1-Nav4) enable form display but can proceed in parallel with form creation
  - Customer Details (CD1-CD5) can proceed once Nav2 is partially complete
  - Feedback (FB1-FB6) can proceed once CD2 establishes FormRenderer pattern
- **Polish (Phase 17)**: Depends on all P1 and P2 stories being complete

### User Story Dependencies

```
Phase 2 (Foundational)
    │
    ├──> Nav1 (forms list)
    │       │
    │       └──> Nav2 (switching) ──> Nav3 (highlight)
    │               │
    │               └──> Nav4 (collapse)
    │
    ├──> CD1 (create form)
    │       │
    │       └──> CD2 (submit) ──> CD3 (view submissions)
    │               │
    │               └──> CD4 (validation) ──> CD5 (rename)
    │
    └──> FB1 (create feedback, depends on CreateFormDialog from CD1)
            │
            ├──> FB2 (stars)
            ├──> FB3 (NPS)
            │       │
            │       └──> FB5 (view feedback)
            │
            └──> FB4 (comments) ──> FB6 (rename)
```

### Parallel Opportunities

**Setup (T001-T009)**:
- T002-T008 can all run in parallel (ShadCN component installs)

**Foundational (T010-T014)**:
- T010 and T011 can run in parallel (independent hooks)

**Within User Stories**:
- T027 and T028 can run in parallel (independent field components)
- T038 and T041 can run in parallel (star and NPS components)
- T059-T061 can all run in parallel (accessibility improvements)

---

## Parallel Example: Setup Phase

```bash
# Install all ShadCN components in parallel:
npx shadcn@latest add dialog &
npx shadcn@latest add textarea &
npx shadcn@latest add scroll-area &
npx shadcn@latest add tooltip &
npx shadcn@latest add table &
npx shadcn@latest add badge &
npx shadcn@latest add alert &
wait
```

---

## Implementation Strategy

### MVP First (P1 Stories Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Nav1 + Nav2: Basic navigation
4. Complete CD1 + CD2 + CD3: Full Customer Details flow
5. **STOP and VALIDATE**: Test Customer Details end-to-end
6. Complete FB1 + FB2 + FB3 + FB5: Full Feedback flow
7. **STOP and VALIDATE**: Test Feedback end-to-end

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Nav1 + Nav2 → Basic navigation works
3. CD1 + CD2 + CD3 → Customer Details MVP (can demo!)
4. FB1 + FB2 + FB3 + FB5 → Feedback MVP (can demo!)
5. Nav3 + CD4 + FB4 → P2 polish
6. Nav4 + CD5 + FB6 → P3 convenience features
7. Phase 17 → Final polish

---

## Summary

| Phase | Tasks | Stories Covered |
|-------|-------|-----------------|
| 1. Setup | T001-T009 (9 tasks) | Infrastructure |
| 2. Foundational | T010-T014 (5 tasks) | Core hooks and templates |
| 3. Nav1 | T015-T018 (4 tasks) | View forms in sidebar |
| 4. Nav2 | T019-T021 (3 tasks) | Switch between forms |
| 5. Nav3 | T022-T023 (2 tasks) | Active form highlight |
| 6. CD1 | T024-T026 (3 tasks) | Create Customer Details |
| 7. CD2 | T027-T032 (6 tasks) | Fill and submit form |
| 8. CD3 | T033-T036 (4 tasks) | View submissions |
| 9. FB1 | T037 (1 task) | Create Feedback form |
| 10. FB2 | T038-T040 (3 tasks) | Star rating |
| 11. FB3 | T041-T044 (4 tasks) | NPS score |
| 12. FB5 | T045-T047 (3 tasks) | View feedback submissions |
| 13. CD4 | T048-T049 (2 tasks) | Inline validation |
| 14. FB4 | T050-T051 (2 tasks) | Comments field |
| 15. Nav4 | T052-T055 (4 tasks) | Sidebar collapse |
| 16. CD5/FB6 | T056-T058 (3 tasks) | Form renaming |
| 17. Polish | T059-T065 (7 tasks) | Accessibility and cleanup |

**Total: 65 tasks**

**MVP Scope (P1 stories)**: Phases 1-12 = 47 tasks
