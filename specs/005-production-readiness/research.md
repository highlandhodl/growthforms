# Research: Production Readiness

**Feature**: 005-production-readiness
**Date**: 17th January 2026

## Overview

This document consolidates research findings for production readiness, covering testing frameworks, secret scanning, and documentation standards.

---

## 1. Testing Framework

### Decision: Vitest with React Testing Library

**Rationale**:
- Vitest is Vite-native, providing seamless integration with the existing build system
- Near-instant startup due to shared Vite configuration
- Compatible with Jest syntax (familiar to most developers)
- Built-in code coverage via v8 provider

**Alternatives Considered**:
- **Jest**: Requires additional configuration for Vite projects, slower startup
- **Cypress Component Testing**: Heavier, better suited for E2E (out of scope)

### Configuration

**Required Packages**:
```bash
npm install -D vitest @testing-library/react @testing-library/user-event @testing-library/jest-dom @vitest/coverage-v8 jsdom
```

**vitest.config.ts**:
```typescript
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'json-summary'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.d.ts', 'src/main.tsx', 'src/vite-env.d.ts'],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
  },
})
```

### Test Organisation

Tests will be organised in a dedicated `tests/` directory:

| Test Type | Location | Purpose |
|-----------|----------|---------|
| Unit | `tests/unit/lib/` | Pure functions (utils, storage, NPS calculations) |
| Unit | `tests/unit/hooks/` | Custom hooks |
| Component | `tests/components/` | Individual React component behaviour |
| Integration | `tests/integration/` | Multi-component workflows |

### localStorage Mocking Strategy

**Setup file (tests/setup.ts)**:
```typescript
import '@testing-library/jest-dom'
import { afterEach } from 'vitest'

const storageMock = {
  data: new Map<string, string>(),
  getItem(key: string) { return this.data.get(key) ?? null },
  setItem(key: string, value: string) { this.data.set(key, value) },
  removeItem(key: string) { this.data.delete(key) },
  clear() { this.data.clear() },
  get length() { return this.data.size },
  key(index: number) { return [...this.data.keys()][index] ?? null },
}

Object.defineProperty(window, 'localStorage', { value: storageMock, writable: true })

afterEach(() => {
  storageMock.clear()
})
```

### Running Tests

**package.json scripts**:
```json
{
  "test": "vitest",
  "test:run": "vitest run",
  "test:coverage": "vitest run --coverage"
}
```

---

## 2. Secret Scanning

### Decision: Gitleaks

**Rationale**:
- Fast execution (written in Go)
- Comprehensive regex patterns for common secret types
- Easy to run locally without installation dependencies
- Supports scanning entire git history

**Alternatives Considered**:
- **TruffleHog**: More thorough but slower, better for ongoing CI (not needed for Phase 1)
- **git-secrets**: Primarily a pre-commit hook, less suitable for one-time audit

### Scanning Commands

**Scan current files**:
```bash
gitleaks detect --source . --no-git
```

**Scan entire git history**:
```bash
gitleaks detect --source . --all
```

**Generate report**:
```bash
gitleaks detect --source . --all --report-format json --report-path gitleaks-report.json
```

### Patterns to Detect

Gitleaks default rules cover:
- AWS access keys (AKIA...)
- GitHub tokens (ghp_, gho_)
- Private SSH keys
- Generic API keys
- Database connection strings
- JWT tokens

### Handling False Positives

If false positives are detected, create `.gitleaks.toml`:
```toml
[allowlist]
paths = [
  "tests/fixtures/",
  ".specify/",
]
```

### Pre-publish Checklist

1. Run `gitleaks detect --source . --all`
2. Review any findings
3. If secrets found in history, remove using `git-filter-repo`
4. Verify scan passes before push

---

## 3. Documentation Standards

### Decision: Markdown in docs/ Directory

**Rationale**:
- Consistent with existing project documentation
- Version-controlled alongside code
- Renders automatically on GitHub
- No build step required

### Documentation Structure

| Document | Purpose | Location |
|----------|---------|----------|
| README.md | Project overview, quick start | Repository root |
| ARCHITECTURE.md | Component structure, data flow | docs/ |
| API.md | Storage interface, data models | docs/ |
| CONTRIBUTING.md | Code standards, workflow | docs/ |

### Inline Documentation (JSDoc/TSDoc)

**Standard for exported functions**:
```typescript
/**
 * Calculates the NPS score from a collection of ratings.
 *
 * @param ratings - Array of rating values (0-10)
 * @returns NPS score between -100 and 100
 * @example
 * const score = calculateNPS([9, 10, 6, 8, 10])
 * // Returns: 40
 */
export function calculateNPS(ratings: number[]): number {
  // implementation
}
```

**Standard for React components**:
```typescript
/**
 * Renders a star rating input field.
 *
 * @param maxStars - Maximum number of stars (default: 5)
 * @param value - Current rating value
 * @param onChange - Callback when rating changes
 */
export function StarRating({ maxStars = 5, value, onChange }: StarRatingProps) {
  // implementation
}
```

### British English Conventions

Per constitution, all documentation will use:
- Colour, behaviour, centre, organisation
- DD/MM/YYYY or "17th January 2026"
- Postcode, mobile

---

## 4. Repository Cleanup

### Decision: Remove completed-example/ Directory

**Rationale**:
- Contains reference material no longer needed
- Reduces repository size
- Avoids confusion for new contributors

### Files to Remove

| Path | Reason |
|------|--------|
| `completed-example/` | Reference implementation, no longer needed |
| `.DS_Store` files | macOS system files |
| `dist/` contents | Generated build output (keep in .gitignore) |

### .gitignore Updates

Ensure the following are ignored:
```
node_modules/
dist/
.DS_Store
*.local
.env
coverage/
```

---

## Summary of Decisions

| Topic | Decision | Key Reason |
|-------|----------|------------|
| Testing | Vitest + React Testing Library | Vite-native, fast, 80% coverage |
| Secret Scanning | Gitleaks | Fast, comprehensive, easy to use |
| Documentation | Markdown in docs/ | Simple, version-controlled |
| Inline Docs | JSDoc/TSDoc | IDE support, self-documenting |
| Cleanup | Remove completed-example/ | Reduces confusion and size |
