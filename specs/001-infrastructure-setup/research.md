# Research: Infrastructure Setup

**Feature**: 001-infrastructure-setup
**Date**: 17th January 2026
**Status**: Complete

## Research Tasks

### 1. Vite + React + TypeScript Project Setup

**Decision**: Use `npm create vite@latest` with React TypeScript template

**Rationale**:
- Official Vite scaffolding tool provides optimal defaults
- React TypeScript template includes strict mode configuration
- Generates modern ESM-based project structure
- Includes development server with HMR out of the box

**Alternatives Considered**:
- Create React App: Deprecated, slower build times, less flexible
- Manual setup: Unnecessary complexity, higher maintenance burden
- Next.js: Overkill for a frontend-only SPA without routing requirements

### 2. ShadCN/UI Installation and Configuration

**Decision**: Use `npx shadcn@latest init` with default configuration, then add required components individually

**Rationale**:
- ShadCN CLI handles Tailwind CSS setup automatically
- Default theme meets requirements (customisation not needed for Phase 1)
- Individual component installation keeps bundle size minimal
- Components are copied to `src/components/ui/`, making them fully customisable

**Alternatives Considered**:
- Installing all ShadCN components: Bloats bundle, violates simplicity principle
- Material UI / Chakra UI: Heavier dependencies, different styling approach
- Custom component library: Excessive effort, violates YAGNI principle

**Required Components** (from FR-012):
- Button
- Card
- Input
- Label
- Separator

### 3. localStorage Utility Pattern

**Decision**: Create a typed wrapper module with generic functions using JSON serialisation

**Rationale**:
- Generic functions reduce duplication while maintaining type safety
- JSON.parse/stringify handles object serialisation
- Try-catch blocks handle storage quota and parsing errors gracefully
- Separate functions for each operation (save, get, delete, list) follow single responsibility

**Alternatives Considered**:
- Direct localStorage calls throughout codebase: No type safety, error handling scattered
- IndexedDB: More complex API, not needed for current scale
- State management library (Redux/Zustand): Overkill for simple persistence needs
- localStorage library (e.g., store2): Additional dependency, minimal benefit

**Error Handling Strategy**:
- Storage quota exceeded: Log warning, return false from save operation
- Corrupted/invalid JSON: Return default value (empty array or null)
- localStorage unavailable: Return default values, log warning (graceful degradation)

### 4. Layout Component Architecture

**Decision**: Three-component layout: Header, Sidebar, and Layout (container)

**Rationale**:
- Clear separation of concerns
- Layout component handles positioning logic
- Header and Sidebar are independent, reusable components
- Flexbox-based layout for reliable cross-browser behaviour

**Alternatives Considered**:
- CSS Grid layout: More complex for simple header/sidebar/content pattern
- Single monolithic component: Poor maintainability, harder to extend
- CSS framework layout (Bootstrap grid): Unnecessary dependency

**Layout Specifications** (from spec):
- Sidebar: 250px fixed width on desktop (FR-007)
- Header: Full width, contains title and placeholder for action buttons (FR-006)
- Content area: Fills remaining space (FR-009)
- Mobile collapse: Optional enhancement (FR-008), defer to future story

### 5. TypeScript Strict Mode Configuration

**Decision**: Enable all strict mode options via `"strict": true` in tsconfig.json

**Rationale**:
- Catches type errors at compile time (Constitution Principle V)
- Vite React TypeScript template includes sensible strict defaults
- No additional configuration needed beyond template defaults

**Strict Mode Options Included**:
- `strictNullChecks`: Prevents null/undefined errors
- `strictFunctionTypes`: Ensures function parameter type safety
- `strictBindCallApply`: Type-checks bind, call, apply methods
- `strictPropertyInitialization`: Ensures class properties are initialised
- `noImplicitAny`: Requires explicit type annotations where types cannot be inferred
- `noImplicitThis`: Prevents ambiguous `this` references

### 6. Browser localStorage Limitations

**Decision**: Implement graceful degradation for edge cases

**Rationale**:
- localStorage quota is typically 5-10MB per origin
- Private browsing mode may restrict or disable localStorage
- Graceful handling prevents application crashes

**Edge Case Handling**:
| Scenario | Behaviour |
|----------|-----------|
| Storage quota exceeded | Log warning, return false, UI remains functional |
| localStorage disabled | Return default values, log warning on first access |
| Corrupted JSON data | Return default value, optionally clear corrupted key |
| Browser incompatibility | Modern browser requirement; no polyfill needed |

## Resolved Unknowns

All technical context items are resolved:

| Item | Resolution |
|------|------------|
| Project scaffolding | Vite + React TypeScript template |
| Component library | ShadCN/UI with default theme |
| Data persistence | localStorage with typed wrapper |
| Build verification | `npm run build` with TypeScript strict mode |
| Layout approach | Flexbox-based three-component layout |

## Dependencies Summary

| Package | Purpose | Version Strategy |
|---------|---------|-----------------|
| react | UI framework | ^18.x (latest stable) |
| react-dom | DOM rendering | ^18.x (matches React) |
| typescript | Type checking | ^5.x (latest stable) |
| vite | Build tool | ^5.x (latest stable) |
| tailwindcss | Styling | ^3.x (ShadCN requirement) |
| @radix-ui/* | ShadCN primitives | As installed by ShadCN CLI |
| clsx, tailwind-merge | ShadCN utilities | As installed by ShadCN CLI |
