# Tasks: Production Readiness

**Input**: Design documents from `/specs/005-production-readiness/`
**Prerequisites**: plan.md, spec.md, research.md, quickstart.md

**Tests**: Tests are REQUIRED for this feature (explicitly requested in the specification).

**Organisation**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- Tests in `tests/unit/`, `tests/components/`, `tests/integration/`
- Documentation in `docs/`

---

## Phase 1: Setup (Testing Infrastructure)

**Purpose**: Project initialisation for Vitest and testing tools

- [X] T001 Install test dependencies: vitest, @testing-library/react, @testing-library/user-event, @testing-library/jest-dom, @vitest/coverage-v8, jsdom
- [X] T002 Create Vitest configuration file in vitest.config.ts
- [X] T003 Create test setup file with localStorage mock in tests/setup.ts
- [X] T004 [P] Create test directory structure: tests/unit/lib/, tests/unit/hooks/, tests/components/, tests/integration/
- [X] T005 [P] Add test scripts to package.json: test, test:run, test:coverage
- [X] T006 [P] Update tsconfig.json to include vitest/globals and @testing-library/jest-dom types

**Checkpoint**: Test infrastructure ready; `npm test` runs without errors (no tests yet)

---

## Phase 2: Foundational (TypeScript Configuration)

**Purpose**: Ensure build and lint pass before writing tests

**CRITICAL**: No user story work can begin until this phase is complete

- [X] T007 Run npm run build and fix any TypeScript errors
- [X] T008 Run npm run lint and fix any linting errors
- [X] T009 Verify vitest configuration by running npm test (should show 0 tests)

**Checkpoint**: Foundation ready; build and lint pass; test runner works

---

## Phase 3: User Story 1 - Developer Validates Code Quality (Priority: P1)

**Goal**: Comprehensive test suite with 80% coverage enabling developers to validate code before production deployment

**Independent Test**: Run `npm run test:coverage` and verify all tests pass with ≥80% coverage

### Unit Tests for lib/ (FR-001)

- [X] T010 [P] [US1] Write unit tests for utils.ts (cn function) in tests/unit/lib/utils.test.ts
- [X] T011 [P] [US1] Write unit tests for nps-utils.ts (NPS calculations) in tests/unit/lib/nps-utils.test.ts
- [X] T012 [P] [US1] Write unit tests for storage.ts (localStorage operations) in tests/unit/lib/storage.test.ts
- [X] T013 [P] [US1] Write unit tests for form-templates.ts in tests/unit/lib/form-templates.test.ts

### Unit Tests for hooks/ (FR-002)

- [X] T014 [P] [US1] Write unit tests for useForms hook in tests/unit/hooks/useForms.test.tsx
- [X] T015 [P] [US1] Write unit tests for useNavigationState hook in tests/unit/hooks/useNavigationState.test.tsx

### Component Tests for field components (FR-003)

- [X] T016 [P] [US1] Write component tests for NPSScore in tests/components/forms/fields/NPSScore.test.tsx
- [X] T017 [P] [US1] Write component tests for StarRating in tests/components/forms/fields/StarRating.test.tsx
- [X] T018 [P] [US1] Write component tests for TextField in tests/components/forms/fields/TextField.test.tsx
- [X] T019 [P] [US1] Write component tests for TextareaField in tests/components/forms/fields/TextareaField.test.tsx

### Component Tests for form components (FR-003)

- [X] T020 [P] [US1] Write component tests for FormRenderer in tests/components/forms/FormRenderer.test.tsx
- [X] T021 [P] [US1] Write component tests for CreateFormDialog in tests/components/forms/CreateFormDialog.test.tsx
- [X] T022 [P] [US1] Write component tests for SubmissionsView in tests/components/forms/SubmissionsView.test.tsx

### Component Tests for layout components (FR-003)

- [X] T023 [P] [US1] Write component tests for Header in tests/components/layout/Header.test.tsx
- [X] T024 [P] [US1] Write component tests for Sidebar in tests/components/layout/Sidebar.test.tsx
- [X] T025 [P] [US1] Write component tests for Layout in tests/components/layout/Layout.test.tsx

### Component Tests for navigation components (FR-003)

- [X] T026 [P] [US1] Write component tests for FormListItem in tests/components/navigation/FormListItem.test.tsx

### Integration Tests (FR-004, FR-005)

- [X] T027 [US1] Write integration tests for form creation workflow in tests/integration/form-creation.test.tsx
- [X] T028 [US1] Write integration tests for form submission workflow in tests/integration/form-submission.test.tsx

### Coverage Verification (FR-006)

- [X] T029 [US1] Run npm run test:coverage and verify ≥80% coverage across lines, functions, branches
- [X] T030 [US1] Add any missing tests to achieve 80% threshold

**Checkpoint**: User Story 1 complete; all tests pass; 80% coverage achieved

---

## Phase 4: User Story 2 - New Developer Understands the Codebase (Priority: P2)

**Goal**: Comprehensive documentation enabling new developers to set up and understand the project in under 15 minutes

**Independent Test**: Have someone unfamiliar with the codebase read the documentation and successfully set up, run, and navigate the application

### README Update (FR-008)

- [X] T031 [US2] Update README.md with project overview, features list, and technology stack
- [X] T032 [US2] Add setup instructions (prerequisites, installation, running) to README.md
- [X] T033 [US2] Add development commands section to README.md (dev, build, test, lint)
- [X] T034 [US2] Add project structure overview to README.md

### Architecture Documentation (FR-009)

- [X] T035 [P] [US2] Create docs/ directory
- [X] T036 [US2] Create docs/ARCHITECTURE.md with component hierarchy diagram
- [X] T037 [US2] Add data flow explanation (forms, submissions, localStorage) to docs/ARCHITECTURE.md
- [X] T038 [US2] Add state management patterns documentation to docs/ARCHITECTURE.md

### API Documentation (FR-010)

- [X] T039 [US2] Create docs/API.md with storage interface documentation
- [X] T040 [US2] Add data model schemas (Form, Field, Submission types) to docs/API.md
- [X] T041 [US2] Add type definitions reference to docs/API.md

### Contributing Guide (FR-012)

- [X] T042 [US2] Create docs/CONTRIBUTING.md with code standards section
- [X] T043 [US2] Add British English requirements to docs/CONTRIBUTING.md
- [X] T044 [US2] Add commit message format to docs/CONTRIBUTING.md
- [X] T045 [US2] Add PR process to docs/CONTRIBUTING.md

### Inline Documentation (FR-011)

- [X] T046 [P] [US2] Add JSDoc comments to all exported functions in src/lib/utils.ts
- [X] T047 [P] [US2] Add JSDoc comments to all exported functions in src/lib/nps-utils.ts
- [X] T048 [P] [US2] Add JSDoc comments to all exported functions in src/lib/storage.ts
- [X] T049 [P] [US2] Add JSDoc comments to all exported functions in src/lib/form-templates.ts
- [X] T050 [P] [US2] Add TSDoc comments to useForms hook in src/hooks/useForms.ts
- [X] T051 [P] [US2] Add TSDoc comments to useNavigationState hook in src/hooks/useNavigationState.ts
- [X] T052 [P] [US2] Add TSDoc comments to all type definitions in src/types/index.ts

**Checkpoint**: User Story 2 complete; new developer can set up and understand the project using documentation alone

---

## Phase 5: User Story 3 - Team Maintains Clean Repository (Priority: P3)

**Goal**: Clean, focused repository with no reference implementations or unnecessary files

**Independent Test**: Review repository contents and confirm all files serve a purpose

### Remove Unnecessary Files (FR-014, FR-015)

- [X] T053 [US3] Remove completed-example/ directory and all its contents
- [X] T054 [US3] Remove any .DS_Store files from the repository
- [X] T055 [US3] Remove dist/ directory from git tracking (should be in .gitignore only)

### Update .gitignore (FR-016)

- [X] T056 [US3] Update .gitignore to include: node_modules/, dist/, .DS_Store, *.local, .env, coverage/, *.log

### Dependency Cleanup (FR-017)

- [X] T057 [US3] Run npx depcheck to identify unused dependencies
- [X] T058 [US3] Remove any unused dependencies from package.json
- [X] T059 [US3] Run npm install to update package-lock.json

**Checkpoint**: User Story 3 complete; repository contains only production code and supporting files

---

## Phase 6: User Story 4 - Repository Published Securely (Priority: P4)

**Goal**: Repository verified to contain no secrets before public publishing to github.com/highlandhodl/growthforms

**Independent Test**: Run gitleaks detect --source . --all and verify zero findings

### Secret Scanning (FR-018, FR-019)

- [X] T060 [US4] Install gitleaks (brew install gitleaks on macOS)
- [X] T061 [US4] Run gitleaks detect --source . --no-git to scan current files
- [X] T062 [US4] Run gitleaks detect --source . --all to scan entire git history
- [X] T063 [US4] If secrets found: remove from history using git-filter-repo or create fresh repo
- [X] T064 [US4] Create .gitleaks.toml if any false positives need allowlisting (document reasons)

### Configuration File Review (FR-020, FR-021, FR-022)

- [X] T065 [P] [US4] Manually review vite.config.ts for hardcoded secrets
- [X] T066 [P] [US4] Manually review tsconfig.json for hardcoded secrets
- [X] T067 [P] [US4] Manually review package.json for hardcoded secrets
- [X] T068 [P] [US4] Review all files in src/ for hardcoded credentials
- [X] T069 [US4] Create .env.example file if any environment variables are used (document purpose of each)

### Publish to GitHub (SC-009)

- [ ] T070 [US4] Configure git remote: git remote add origin https://github.com/highlandhodl/growthforms.git
- [ ] T071 [US4] Push branch to GitHub: git push -u origin 005-production-readiness
- [ ] T072 [US4] Verify repository is accessible at github.com/highlandhodl/growthforms

**Checkpoint**: User Story 4 complete; repository published with zero secrets

---

## Phase 7: User Story 5 - Stakeholder Verifies Production Readiness (Priority: P5)

**Goal**: Production readiness checklist confirming all criteria are met

**Independent Test**: Review production readiness checklist and confirm all items are completed

### Create Production Checklist (FR-025)

- [X] T073 [US5] Create PRODUCTION_CHECKLIST.md in repository root

### Final Verification (FR-023, FR-024)

- [X] T074 [US5] Run npm run build and verify zero TypeScript errors
- [X] T075 [US5] Run npm run lint and verify zero linting errors
- [X] T076 [US5] Run npm run test:coverage and verify ≥80% coverage and all tests pass
- [X] T077 [US5] Run gitleaks detect --source . --all and verify zero findings
- [X] T078 [US5] Verify README.md has complete setup instructions
- [X] T079 [US5] Verify docs/ contains ARCHITECTURE.md, API.md, CONTRIBUTING.md
- [X] T080 [US5] Verify completed-example/ has been removed
- [X] T081 [US5] Update PRODUCTION_CHECKLIST.md to mark all items complete with evidence

**Checkpoint**: User Story 5 complete; production readiness verified; ready for deployment

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion; BLOCKS all user stories
- **User Stories (Phase 3-7)**: All depend on Foundational phase completion
  - User stories can proceed sequentially in priority order (P1 → P2 → P3 → P4 → P5)
  - US4 (security) should come after US3 (cleanup) to avoid scanning files that will be removed
  - US5 (verification) must come last as it validates all previous work
- **No separate Polish phase**: US5 serves as the final verification phase

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational; no dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational; no dependencies on other stories
- **User Story 3 (P3)**: Can start after Foundational; no dependencies on other stories
- **User Story 4 (P4)**: Best after US3 (cleanup reduces scan scope)
- **User Story 5 (P5)**: Depends on US1-US4 completion (verifies all previous work)

### Within Each User Story

- Tests (US1) written before verification (they must pass)
- Documentation (US2) can be written in any order
- Cleanup (US3) should precede security scan (US4)
- All tasks in story must complete before checkpoint

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All unit tests for lib/ (T010-T013) can run in parallel
- All unit tests for hooks/ (T014-T015) can run in parallel
- All component tests (T016-T026) can run in parallel
- All JSDoc tasks (T046-T052) can run in parallel
- Configuration review tasks (T065-T068) can run in parallel

---

## Parallel Example: User Story 1 (Unit Tests)

```bash
# Launch all lib/ unit tests together:
Task: "Write unit tests for utils.ts in tests/unit/lib/utils.test.ts"
Task: "Write unit tests for nps-utils.ts in tests/unit/lib/nps-utils.test.ts"
Task: "Write unit tests for storage.ts in tests/unit/lib/storage.test.ts"
Task: "Write unit tests for form-templates.ts in tests/unit/lib/form-templates.test.ts"

# Launch all component tests together:
Task: "Write component tests for NPSScore in tests/components/forms/fields/NPSScore.test.tsx"
Task: "Write component tests for StarRating in tests/components/forms/fields/StarRating.test.tsx"
...
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1 (Testing)
4. **STOP and VALIDATE**: Run `npm run test:coverage`; all tests pass with ≥80% coverage
5. Codebase is now protected with tests

### Incremental Delivery

1. Complete Setup + Foundational → Infrastructure ready
2. Add User Story 1 (Testing) → Tests protect all future work
3. Add User Story 2 (Documentation) → New developers can onboard
4. Add User Story 3 (Cleanup) → Repository is clean
5. Add User Story 4 (Security) → Safe to publish
6. Add User Story 5 (Verification) → Production ready, push to GitHub

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- British English must be used in all documentation (constitution requirement)
- No em-dashes in any text (constitution requirement)
