# Quickstart: Navigation System + Customer Details Form + Feedback Form

**Date**: 17th January 2026
**Specs**: 002, 003, 004 (combined)

## Prerequisites

- Node.js 18+ installed
- npm installed
- Repository cloned and on branch `004-feedback-form`

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser at http://localhost:5173
```

## Implementation Order

Follow this order for vertical slice development:

### Phase 1: Navigation Foundation

1. **Extend types** (`src/types/index.ts`)
   - Add `FormTemplate` type
   - Extend `FormFieldType` with new types
   - Add `template` field to `Form` interface
   - Add `SIDEBAR_COLLAPSED` to storage keys

2. **Add ShadCN components**
   ```bash
   npx shadcn@latest add dialog
   npx shadcn@latest add textarea
   npx shadcn@latest add scroll-area
   npx shadcn@latest add tooltip
   npx shadcn@latest add table
   npx shadcn@latest add badge
   npx shadcn@latest add alert
   ```

3. **Create navigation hooks** (`src/hooks/`)
   - `useNavigationState.ts`: Sidebar collapse state
   - `useForms.ts`: Forms CRUD and active form management

4. **Update storage** (`src/lib/storage.ts`)
   - Add `getSidebarCollapsed()` function
   - Add `setSidebarCollapsed()` function

5. **Create form templates** (`src/lib/form-templates.ts`)
   - Define template configurations
   - Implement `createFormFromTemplate()`

6. **Update Sidebar** (`src/components/layout/Sidebar.tsx`)
   - Display form list
   - Active form indication
   - Empty state
   - Form selection

7. **Update Header** (`src/components/layout/Header.tsx`)
   - Add "Create Form" button

8. **Create CreateFormDialog** (`src/components/forms/CreateFormDialog.tsx`)
   - Template selection UI
   - Form creation logic

9. **Update App** (`src/App.tsx`)
   - Integrate hooks
   - Wire up sidebar and main content
   - Basic form display

### Phase 2: Customer Details Form

10. **Create field components** (`src/components/forms/fields/`)
    - `TextField.tsx`: Text, email, tel inputs

11. **Create FormRenderer** (`src/components/forms/FormRenderer.tsx`)
    - Field rendering by type
    - Validation logic
    - Submit handling

12. **Create SubmissionsView** (`src/components/forms/SubmissionsView.tsx`)
    - Table display
    - Date formatting

13. **Integrate Customer Details flow**
    - Create form → Fill form → View submissions

### Phase 3: Feedback Form

14. **Create StarRating** (`src/components/forms/fields/StarRating.tsx`)
    - Interactive star selection
    - Hover preview
    - Accessibility

15. **Create NPSScore** (`src/components/forms/fields/NPSScore.tsx`)
    - 0-10 button row
    - Selection state
    - Accessibility

16. **Extend FormRenderer**
    - Add star-rating and nps-score field rendering

17. **Extend SubmissionsView**
    - Visual star display
    - NPS badge display

18. **Integrate Feedback flow**
    - Create form → Fill form → View submissions

### Phase 4: Polish

19. **Sidebar collapse** (`src/components/layout/Sidebar.tsx`)
    - Collapse/expand toggle
    - State persistence

20. **Form renaming**
    - Edit form title
    - Save updated title

21. **Accessibility audit**
    - Keyboard navigation
    - Screen reader testing
    - ARIA attributes

## Key Files to Create

```
src/
├── hooks/
│   ├── useForms.ts
│   └── useNavigationState.ts
├── lib/
│   └── form-templates.ts
└── components/
    ├── forms/
    │   ├── CreateFormDialog.tsx
    │   ├── FormRenderer.tsx
    │   ├── SubmissionsView.tsx
    │   └── fields/
    │       ├── TextField.tsx
    │       ├── StarRating.tsx
    │       └── NPSScore.tsx
    └── navigation/
        └── FormListItem.tsx
```

## Key Files to Modify

```
src/
├── types/index.ts           # Add new types
├── lib/storage.ts           # Add navigation state functions
├── components/layout/
│   ├── Sidebar.tsx          # Form list, collapse
│   └── Header.tsx           # Create form button
└── App.tsx                  # Main state management
```

## Testing Checklist

After each phase, verify:

### Phase 1
- [ ] Forms appear in sidebar
- [ ] Clicking form highlights it
- [ ] Empty state shows when no forms

### Phase 2
- [ ] Can create Customer Details form
- [ ] Form appears in sidebar
- [ ] Can fill and submit form
- [ ] Validation shows for required fields
- [ ] Submissions appear in list

### Phase 3
- [ ] Can create Feedback form
- [ ] Star rating is interactive (hover + click)
- [ ] NPS score is interactive (click)
- [ ] Can submit with valid ratings
- [ ] Submissions show stars and NPS

### Phase 4
- [ ] Sidebar collapse works
- [ ] Collapse state persists on refresh
- [ ] Can rename forms
- [ ] Tab navigation works throughout
- [ ] Screen reader announces elements correctly

## Common Issues

### ShadCN component installation
If components fail to install, check:
- `components.json` exists in root
- TypeScript paths are configured
- Tailwind config includes component paths

### localStorage not persisting
Check browser's developer tools:
- Storage not in private/incognito mode
- Quota not exceeded
- Check console for warnings

### Type errors after extending types
Run `npm run build` to identify issues. Ensure:
- All imports updated
- All usages match new interface

## Build Verification

Before committing:

```bash
# Run linter
npm run lint

# Run build (catches type errors)
npm run build
```

Both must pass per constitution requirement.
