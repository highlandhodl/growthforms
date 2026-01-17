# Contributing Guide

This document describes the code standards and development workflow for GrowthForms.

## Code Standards

### British English

All documentation, comments, and user-facing strings must use British English:

| Use | Not |
|-----|-----|
| colour | color |
| behaviour | behavior |
| centre | center |
| organisation | organization |
| catalogue | catalog |
| licence (noun) | license |
| postcode | zip code |
| mobile | cell phone |

### Date Format

Use British date format: DD/MM/YYYY or "17th January 2026"

### No Em-Dashes

Never use em-dashes (—) anywhere in code, comments, or documentation. Use:
- Commas for parenthetical phrases
- Colons to introduce lists
- Semicolons to join related clauses
- Parentheses for asides

En-dashes (–) are acceptable for ranges only (e.g., "pages 10–15").

### TypeScript

- No `any` types except where truly necessary
- Use strict TypeScript configuration
- All exported functions should have JSDoc comments
- Run `npm run build` before committing to verify no TypeScript errors

### Component Structure

Components should follow this structure:

```typescript
/**
 * Brief description of the component.
 */
import { useState } from 'react'
// ... other imports

interface ComponentProps {
  /** Prop description */
  propName: PropType
}

/**
 * Detailed component description.
 */
export function ComponentName({ propName }: ComponentProps) {
  // Implementation
}
```

### File Naming

- React components: PascalCase (e.g., `FormRenderer.tsx`)
- Utilities and hooks: camelCase (e.g., `useForms.ts`)
- Test files: Same name with `.test.ts(x)` suffix
- Types: Defined in `src/types/index.ts`

## Development Workflow

### Branch Naming

Use descriptive branch names:

```
feature/add-form-templates
fix/validation-error-display
docs/update-architecture
```

### Commit Messages

Use conventional commit format:

```
type: Brief description

Longer explanation if needed. Explain the what and why,
not the how (the code shows how).
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Formatting (not CSS)
- `refactor`: Code restructure without feature change
- `test`: Adding or updating tests
- `chore`: Build, tooling, dependencies

Example:

```
feat: Add NPS score field to feedback template

Added NPSScore component with 0-10 scoring and category
display. Integrated with form renderer and submissions view.
```

### Pull Request Process

1. Create a feature branch from `main`
2. Make your changes with clear, atomic commits
3. Ensure all tests pass (`npm run test:run`)
4. Ensure build passes (`npm run build`)
5. Ensure lint passes (`npm run lint`)
6. Update documentation if needed
7. Create a pull request with:
   - Clear title describing the change
   - Summary of changes
   - Test plan

### Testing Requirements

- All new features must have tests
- Maintain minimum 80% code coverage
- Write tests before or alongside implementation
- Test files mirror source structure:

```
src/lib/storage.ts       → tests/unit/lib/storage.test.ts
src/hooks/useForms.ts    → tests/unit/hooks/useForms.test.tsx
src/components/forms/... → tests/components/forms/...
```

### Running Tests

```bash
# Run tests in watch mode
npm test

# Run tests once
npm run test:run

# Run with coverage report
npm run test:coverage
```

## Project Principles

### Simplicity First

- Favour the simplest solution that meets requirements
- No premature abstraction or over-engineering
- localStorage is acceptable for Phase 1
- YAGNI (You Aren't Gonna Need It) principle applies

### Vertical Slice Development

- Implement features as complete vertical slices (UI to data persistence)
- Each feature must be independently testable and deployable
- No horizontal layer implementation (e.g., "build all models first")

### Type Safety and Build Integrity

- No TypeScript errors in the codebase
- Run `npm run build` before every commit
- Fix all build and lint errors before pushing

## Code Review Checklist

When reviewing code, check:

- [ ] British English used throughout
- [ ] No em-dashes
- [ ] TypeScript types are correct and complete
- [ ] Tests cover new functionality
- [ ] JSDoc comments on exported functions
- [ ] Build passes
- [ ] Lint passes
- [ ] Documentation updated if needed
