# Quickstart: Production Readiness Implementation

**Feature**: 005-production-readiness
**Date**: 17th January 2026

## Prerequisites

- Node.js 18+
- npm
- Git
- Gitleaks (for secret scanning): `brew install gitleaks` on macOS

## Quick Setup

```bash
# 1. Ensure you're on the feature branch
git checkout 005-production-readiness

# 2. Install dependencies (including new test dependencies)
npm install

# 3. Verify the build passes
npm run build

# 4. Run tests (once implemented)
npm test
```

## Implementation Order

Follow this sequence for production readiness:

### Step 1: Testing Infrastructure

1. Install test dependencies:
   ```bash
   npm install -D vitest @testing-library/react @testing-library/user-event @testing-library/jest-dom @vitest/coverage-v8 jsdom
   ```

2. Create `vitest.config.ts` in repository root

3. Create `tests/setup.ts` with localStorage mock

4. Add test scripts to `package.json`:
   ```json
   {
     "test": "vitest",
     "test:run": "vitest run",
     "test:coverage": "vitest run --coverage"
   }
   ```

### Step 2: Write Tests

**Priority order**:

1. **Unit tests for lib/**:
   - `tests/unit/lib/nps-utils.test.ts`
   - `tests/unit/lib/storage.test.ts`
   - `tests/unit/lib/form-templates.test.ts`

2. **Unit tests for hooks/**:
   - `tests/unit/hooks/useForms.test.tsx`
   - `tests/unit/hooks/useNavigationState.test.tsx`

3. **Component tests**:
   - Field components (NPSScore, StarRating, TextField, TextareaField)
   - Form components (FormRenderer, CreateFormDialog, SubmissionsView)
   - Layout components (Header, Sidebar, Layout)

4. **Integration tests**:
   - Form creation workflow
   - Form submission workflow

### Step 3: Documentation

1. Update `README.md` with complete setup instructions

2. Create `docs/ARCHITECTURE.md`:
   - Component hierarchy diagram
   - Data flow explanation
   - State management patterns

3. Create `docs/API.md`:
   - Storage interface documentation
   - Data model schemas
   - Type definitions

4. Create `docs/CONTRIBUTING.md`:
   - Code standards
   - British English requirements
   - Commit message format
   - PR process

5. Add JSDoc/TSDoc to all exported functions and components

### Step 4: Cleanup

1. Remove `completed-example/` directory:
   ```bash
   rm -rf completed-example
   git add -A
   git commit -m "Remove completed-example reference directory"
   ```

2. Update `.gitignore` with comprehensive patterns

3. Review and remove unused dependencies:
   ```bash
   npx depcheck
   ```

### Step 5: Security Audit

1. Scan for secrets in current files:
   ```bash
   gitleaks detect --source . --no-git
   ```

2. Scan git history:
   ```bash
   gitleaks detect --source . --all
   ```

3. Review all configuration files manually

4. Ensure no `.env` files are committed (only `.env.example` if needed)

### Step 6: Final Verification

1. Run full test suite with coverage:
   ```bash
   npm run test:coverage
   ```
   Verify 80% coverage threshold is met.

2. Run build:
   ```bash
   npm run build
   ```
   Ensure zero TypeScript errors.

3. Run linter:
   ```bash
   npm run lint
   ```
   Ensure zero linting errors.

4. Complete production readiness checklist

### Step 7: Publish to GitHub

1. Add remote (if not already configured):
   ```bash
   git remote add origin https://github.com/highlandhodl/growthforms.git
   ```

2. Push to GitHub:
   ```bash
   git push -u origin 005-production-readiness
   ```

3. Create pull request for review

4. After approval, merge and push main branch

## Verification Commands

| Task | Command | Expected Result |
|------|---------|-----------------|
| Run tests | `npm test` | All tests pass |
| Check coverage | `npm run test:coverage` | ≥80% all metrics |
| Build | `npm run build` | Zero errors |
| Lint | `npm run lint` | Zero errors |
| Secret scan | `gitleaks detect --source . --all` | No findings |

## Common Issues

**localStorage not defined in tests**:
Ensure `tests/setup.ts` is configured in `vitest.config.ts` setupFiles.

**Coverage below 80%**:
Check which files are missing tests using the HTML coverage report in `coverage/index.html`.

**Gitleaks false positive**:
Add pattern to `.gitleaks.toml` allowlist with documented reason.
