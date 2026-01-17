# Tasks: Infrastructure Setup

**Input**: Design documents from `/specs/001-infrastructure-setup/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/storage-api.md

**Tests**: Manual testing only (no automated tests requested in specification)

**Organization**: Tasks grouped by user story for independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Project Initialisation)

**Purpose**: Create Vite project with React, TypeScript, and ShadCN/UI

- [X] T001 Initialise Vite project with React TypeScript template using `npm create vite@latest growthforms -- --template react-ts`
- [X] T002 Install and configure ShadCN/UI using `npx shadcn@latest init` with default theme
- [X] T003 [P] Add ShadCN Button component using `npx shadcn@latest add button`
- [X] T004 [P] Add ShadCN Card component using `npx shadcn@latest add card`
- [X] T005 [P] Add ShadCN Input component using `npx shadcn@latest add input`
- [X] T006 [P] Add ShadCN Label component using `npx shadcn@latest add label`
- [X] T007 [P] Add ShadCN Separator component using `npx shadcn@latest add separator`
- [X] T008 Create directory structure: `src/components/layout/`, `src/lib/`, `src/types/`

**Checkpoint**: Project scaffolded with all dependencies installed

---

## Phase 2: Foundational (Type Definitions)

**Purpose**: Core type definitions that all user stories depend on

**⚠️ CRITICAL**: User story implementation requires these types

- [X] T009 Create Form, FormField, FormResponse, and FormAnswer types in `src/types/index.ts` per data-model.md
- [X] T010 Add STORAGE_KEYS constant to `src/types/index.ts`

**Checkpoint**: Foundation ready, user story implementation can begin

---

## Phase 3: User Story 1 - Development Environment Ready (Priority: P1) 🎯 MVP

**Goal**: Working React application with ShadCN components and basic layout displaying correctly

**Independent Test**: Run `npm run dev`, verify application renders without errors, displays header with title and sidebar placeholder (250px wide)

### Implementation for User Story 1

- [X] T011 [P] [US1] Create Header component with application title in `src/components/layout/Header.tsx`
- [X] T012 [P] [US1] Create Sidebar component (250px width) in `src/components/layout/Sidebar.tsx`
- [X] T013 [US1] Create Layout container component in `src/components/layout/Layout.tsx` (depends on T011, T012)
- [X] T014 [US1] Update App.tsx to use Layout component and render at least one ShadCN component
- [X] T015 [US1] Verify all UI text uses British English spelling in layout components

**Checkpoint**: User Story 1 complete. Application displays header and sidebar, ShadCN component visible.

---

## Phase 4: User Story 2 - Data Persistence Ready (Priority: P2)

**Goal**: Typed localStorage utility functions for Form and FormResponse persistence

**Independent Test**: Open browser console, call storage functions to save/retrieve Form object, verify data persists with correct typing

### Implementation for User Story 2

- [X] T016 [P] [US2] Implement generic `saveItem<T>` and `getItem<T>` functions in `src/lib/storage.ts`
- [X] T017 [P] [US2] Implement `removeItem` function in `src/lib/storage.ts`
- [X] T018 [US2] Implement Form-specific functions (`getForms`, `getFormById`, `saveForm`, `deleteForm`) in `src/lib/storage.ts`
- [X] T019 [US2] Implement FormResponse-specific functions (`getResponses`, `saveResponse`, `deleteResponse`) in `src/lib/storage.ts`
- [X] T020 [US2] Add error handling for storage quota exceeded, corrupted JSON, and localStorage unavailable in `src/lib/storage.ts`
- [X] T021 [US2] Export storage functions for console testing; add window assignment in development mode

**Checkpoint**: User Story 2 complete. Storage functions work correctly with proper typing and error handling.

---

## Phase 5: User Story 3 - Production Build Ready (Priority: P3)

**Goal**: Production build passes all TypeScript checks with zero errors

**Independent Test**: Run `npm run build`, verify build completes successfully with no TypeScript errors

### Implementation for User Story 3

- [X] T022 [US3] Verify TypeScript strict mode is enabled in `tsconfig.json`
- [X] T023 [US3] Run `npm run build` and fix any TypeScript errors
- [X] T024 [US3] Ensure all exports are properly typed (no implicit `any`)
- [X] T025 [US3] Verify build output appears in `dist/` directory

**Checkpoint**: User Story 3 complete. Production build succeeds with zero TypeScript errors.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final verification and cleanup

- [X] T026 Run quickstart.md verification steps for all three user stories
- [X] T027 [P] Verify British English spelling throughout all source files (comments and UI text)
- [X] T028 [P] Verify no em-dashes used in codebase or comments
- [X] T029 Final `npm run build` verification

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies, start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 completion
- **User Stories (Phase 3-5)**: All depend on Phase 2 completion
  - US1 (P1): Required before US2, US3 can proceed
  - US2 (P2): Can proceed after US1 is complete
  - US3 (P3): Can proceed after US2 is complete (verifies full build)
- **Polish (Phase 6)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2). Layout components only.
- **User Story 2 (P2)**: Can start after Phase 2. Uses types from Phase 2.
- **User Story 3 (P3)**: Depends on US1 and US2 being complete (build verification)

### Within Each User Story

- Components/utilities before integration
- Core implementation before error handling
- Commit after each logical task group

### Parallel Opportunities

**Phase 1 (Setup)**:
```text
T003, T004, T005, T006, T007 can run in parallel (separate ShadCN component installs)
```

**Phase 3 (User Story 1)**:
```text
T011, T012 can run in parallel (separate component files)
```

**Phase 4 (User Story 2)**:
```text
T016, T017 can run in parallel (different generic functions)
```

**Phase 6 (Polish)**:
```text
T027, T028 can run in parallel (different verification tasks)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (Vite + ShadCN)
2. Complete Phase 2: Foundational (Types)
3. Complete Phase 3: User Story 1 (Layout)
4. **STOP and VALIDATE**: Run `npm run dev`, verify layout displays
5. Demo MVP if ready

### Incremental Delivery

1. Setup + Foundational → Project ready
2. Add User Story 1 → Test layout → Demo (MVP!)
3. Add User Story 2 → Test storage → Demo
4. Add User Story 3 → Verify build → Deploy-ready

### Single Developer Strategy

Follow phases sequentially:
1. Phase 1: Setup (~5 tasks)
2. Phase 2: Foundational (~2 tasks)
3. Phase 3: User Story 1 (~5 tasks) → Verify
4. Phase 4: User Story 2 (~6 tasks) → Verify
5. Phase 5: User Story 3 (~4 tasks) → Verify
6. Phase 6: Polish (~4 tasks)

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- All UI text and comments must use British English
- No em-dashes anywhere in the codebase
- Run `npm run build` before final commit to verify TypeScript
