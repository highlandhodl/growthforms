<!--
## Sync Impact Report
**Version change**: N/A (initial) → 1.0.0
**Modified principles**: N/A (initial creation)
**Added sections**:
  - Core Principles (I-V)
  - Technical Standards
  - Development Workflow
  - Governance
**Removed sections**: N/A
**Templates requiring updates**:
  - .specify/templates/plan-template.md ✅ (aligned with vertical slice approach)
  - .specify/templates/spec-template.md ✅ (aligned with user story independence)
  - .specify/templates/tasks-template.md ✅ (aligned with vertical slice phases)
**Follow-up TODOs**: None
-->

# GrowthForms Constitution

## Core Principles

### I. British English

All code, documentation, comments, and user-facing text MUST use British English spelling and conventions.

**Requirements**:
- Use British spellings: colour, behaviour, centre, organisation, catalogue, licence (noun)
- Use British date format: DD/MM/YYYY or written as "17th January 2026"
- Use British terminology where applicable: postcode (not zip code), mobile (not cell phone)
- All UI labels, error messages, and user prompts MUST follow British conventions

**Rationale**: GrowthPath Consulting operates in the UK. Consistent British English ensures professional presentation to UK-based clients.

### II. No Em-Dashes

Em-dashes (—) MUST NOT be used anywhere in the codebase or documentation.

**Requirements**:
- Use commas, colons, semicolons, or parentheses instead of em-dashes
- Use en-dashes (–) for ranges only (e.g., "pages 10–15")
- Use hyphens (-) for compound words and hyphenation
- This applies to: code comments, documentation, UI text, commit messages, PR descriptions

**Rationale**: Em-dashes create inconsistent formatting across different platforms and editors. Alternative punctuation improves readability and cross-platform consistency.

### III. Vertical Slice Development

Features MUST be implemented as complete vertical slices, delivering end-to-end functionality incrementally.

**Requirements**:
- Each user story represents a complete vertical slice from UI to data persistence
- Stories MUST be independently testable and deployable
- No horizontal layer implementation (e.g., "build all models first, then all services")
- Each slice delivers demonstrable user value
- Priority order: P1 stories complete before P2, P2 before P3

**Rationale**: Vertical slices enable faster feedback, reduce integration risk, and ensure each increment delivers working functionality that can be demonstrated to stakeholders.

### IV. Simplicity First

Implementations MUST favour the simplest solution that meets requirements.

**Requirements**:
- No premature abstraction or over-engineering
- localStorage is acceptable for Phase 1 (database integration is Phase 2)
- Use existing libraries (ShadCN/UI, React) rather than custom solutions
- YAGNI (You Aren't Gonna Need It) principle applies to all features
- Complexity MUST be justified in writing before implementation

**Rationale**: The project replaces a £300/year subscription. Excessive complexity defeats the purpose of building in-house.

### V. Type Safety and Build Integrity

All code MUST pass TypeScript compilation and build successfully.

**Requirements**:
- No TypeScript errors in the codebase
- All builds MUST complete without warnings treated as errors
- Type definitions MUST be explicit (avoid `any` except where truly necessary)
- Run `npm run build` before committing changes

**Rationale**: TypeScript provides compile-time safety. A failing build blocks all progress and wastes team time.

## Technical Standards

**Technology Stack** (as defined in PRD):

| Technology | Purpose |
|------------|---------|
| React 18+ | UI framework |
| Vite | Build tool and dev server |
| TypeScript | Type safety |
| ShadCN/UI | Component library |
| localStorage | Data persistence (Phase 1) |

**Accessibility Requirements**:
- Keyboard navigation MUST be supported
- Screen reader compatibility MUST be maintained
- Use semantic HTML elements
- Follow ShadCN/UI accessibility patterns

**Responsive Design**:
- Desktop-first approach
- Layouts MUST remain functional on tablet viewports
- Mobile optimisation is out of scope for Phase 1

## Development Workflow

**Branch Strategy**:
- Feature branches named: `[story-number]-feature-description`
- Keep branches focused on single user stories (vertical slices)

**Commit Standards**:
- Commit after each completed task or logical group
- Use present tense, imperative mood: "Add form validation" not "Added form validation"
- Reference user story in commit message when applicable

**Code Review**:
- All changes reviewed against constitution principles
- British English verified in all text content
- No em-dashes permitted
- Vertical slice completeness confirmed

**Testing Approach**:
- Manual testing acceptable for Phase 1
- Each user story MUST be independently verifiable
- Build MUST pass before merge

## Governance

This constitution supersedes all other development practices for the GrowthForms project.

**Amendment Process**:
1. Proposed changes documented with rationale
2. Impact on existing code assessed
3. Version number updated according to semantic versioning
4. Migration plan created if breaking changes required

**Compliance**:
- All pull requests MUST verify compliance with principles
- Constitution violations block merge
- Exceptions require documented justification and team approval

**Version Policy**:
- MAJOR: Removal or redefinition of core principles
- MINOR: New principles or significant guidance additions
- PATCH: Clarifications, wording improvements, non-breaking refinements

**Version**: 1.0.0 | **Ratified**: 2026-01-17 | **Last Amended**: 2026-01-17
