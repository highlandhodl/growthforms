# Quickstart: Infrastructure Setup

**Feature**: 001-infrastructure-setup
**Date**: 17th January 2026

## Prerequisites

- Node.js 18+ installed
- npm (comes with Node.js)
- Modern browser (Chrome, Firefox, Safari, or Edge)

## Setup Commands

```bash
# Clone repository (if not already done)
git clone <repository-url>
cd growthforms

# Switch to feature branch
git checkout 001-infrastructure-setup

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173` (default Vite port).

## Verification Steps

### User Story 1: Development Environment Ready

1. Run `npm install && npm run dev`
2. Open `http://localhost:5173` in your browser
3. Verify: Application loads without console errors
4. Verify: Header displays application title
5. Verify: Sidebar placeholder is visible (250px width on desktop)
6. Verify: At least one ShadCN component is rendered (e.g., Button)

### User Story 2: Data Persistence Ready

Open browser developer tools (F12) and run in console:

```javascript
// Test saving a form
const testForm = {
  id: 'test-123',
  title: 'Test Form',
  description: 'A test form',
  fields: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  status: 'draft'
};

// These functions will be available after implementation
// saveForm(testForm);
// const retrieved = getFormById('test-123');
// console.log(retrieved);
```

Alternatively, interact with the application UI once form management is implemented.

### User Story 3: Production Build Ready

```bash
# Run production build
npm run build

# Verify: Build completes with zero TypeScript errors
# Verify: Output appears in dist/ directory
```

## Project Structure After Setup

```text
growthforms/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Layout.tsx
│   │   └── ui/
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       └── separator.tsx
│   ├── lib/
│   │   ├── storage.ts
│   │   └── utils.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Common Issues

### Port 5173 already in use

```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9

# Or use a different port
npm run dev -- --port 3000
```

### ShadCN components not styled

Ensure Tailwind CSS is properly configured:
- Check `tailwind.config.js` includes content paths
- Verify `src/index.css` imports Tailwind directives
- Clear browser cache and restart dev server

### TypeScript errors on build

```bash
# Check for type errors
npx tsc --noEmit

# Fix any reported issues before building
npm run build
```

### localStorage not working

- Check browser is not in private/incognito mode
- Verify localStorage is enabled in browser settings
- Check console for quota exceeded warnings

## Key Files Reference

| File | Purpose |
|------|---------|
| `src/types/index.ts` | Form and FormResponse type definitions |
| `src/lib/storage.ts` | localStorage utility functions |
| `src/components/layout/Layout.tsx` | Main layout container |
| `src/components/layout/Header.tsx` | Application header |
| `src/components/layout/Sidebar.tsx` | Navigation sidebar |
| `src/lib/utils.ts` | ShadCN utility (cn function) |
