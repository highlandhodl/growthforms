# Storage API Contract (Extended)

**Date**: 17th January 2026
**Specs**: 002, 003, 004 (combined)

This document extends the existing storage API contract to support navigation state persistence.

## Existing Functions (No Changes)

The following functions from `src/lib/storage.ts` remain unchanged:

### Form Operations
- `getForms(): Form[]` - Retrieve all forms
- `getFormById(id: string): Form | null` - Retrieve form by ID
- `saveForm(form: Form): boolean` - Create or update form
- `deleteForm(id: string): boolean` - Delete form and associated responses

### Response Operations
- `getResponses(formId?: string): FormResponse[]` - Retrieve responses, optionally filtered
- `saveResponse(response: FormResponse): boolean` - Save new response
- `deleteResponse(id: string): boolean` - Delete specific response

### Generic Operations
- `saveItem<T>(key: string, data: T): boolean` - Generic save
- `getItem<T>(key: string, defaultValue: T): T` - Generic retrieve
- `removeItem(key: string): boolean` - Generic remove

## New Functions

### Navigation State

#### getSidebarCollapsed

Retrieves the sidebar collapsed state.

**Signature**:
```typescript
function getSidebarCollapsed(): boolean
```

**Returns**: `true` if sidebar is collapsed, `false` otherwise (default: `false`)

**Storage key**: `growthforms:sidebar-collapsed`

**Example**:
```typescript
const isCollapsed = getSidebarCollapsed();
// Returns false if not previously set
```

#### setSidebarCollapsed

Persists the sidebar collapsed state.

**Signature**:
```typescript
function setSidebarCollapsed(collapsed: boolean): boolean
```

**Parameters**:
- `collapsed` - Whether the sidebar should be collapsed

**Returns**: `true` if save succeeded, `false` otherwise

**Example**:
```typescript
setSidebarCollapsed(true);  // Collapse sidebar
setSidebarCollapsed(false); // Expand sidebar
```

## Storage Keys (Complete)

| Key | Type | Description |
|-----|------|-------------|
| `growthforms:forms` | `Form[]` | Array of all form definitions |
| `growthforms:responses` | `FormResponse[]` | Array of all form responses |
| `growthforms:sidebar-collapsed` | `boolean` | Sidebar collapse state |

## Error Handling

All storage functions handle errors gracefully:

1. **localStorage unavailable**: Functions return default values (reads) or `false` (writes)
2. **QuotaExceeded**: Functions return `false` and log warning
3. **JSON parse errors**: Functions return default values and log warning

## Usage Examples

### Form Creation from Template

```typescript
import { saveForm } from '@/lib/storage';
import { createFormFromTemplate } from '@/lib/form-templates';

const form = createFormFromTemplate('customer-details', 'Website Lead Capture');
const success = saveForm(form);

if (!success) {
  // Handle storage error
}
```

### Form Submission

```typescript
import { saveResponse } from '@/lib/storage';
import { v4 as uuidv4 } from 'uuid';

const response: FormResponse = {
  id: uuidv4(),
  formId: 'form-uuid',
  answers: {
    'field-uuid-1': 'John Smith',
    'field-uuid-2': 'john@example.com',
    // ...
  },
  submittedAt: new Date().toISOString(),
};

const success = saveResponse(response);
```

### Navigation State

```typescript
import { getSidebarCollapsed, setSidebarCollapsed } from '@/lib/storage';

// On mount
const initialCollapsed = getSidebarCollapsed();

// On toggle
const toggleSidebar = () => {
  const newState = !currentCollapsed;
  setSidebarCollapsed(newState);
  setCurrentCollapsed(newState);
};
```

## Implementation Notes

The new navigation state functions should be added to `src/lib/storage.ts`:

```typescript
// ============================================================================
// Navigation State Functions (New)
// ============================================================================

const SIDEBAR_COLLAPSED_KEY = 'growthforms:sidebar-collapsed';

/**
 * Retrieves the sidebar collapsed state.
 * @returns true if collapsed, false if expanded (default)
 */
export function getSidebarCollapsed(): boolean {
  return getItem<boolean>(SIDEBAR_COLLAPSED_KEY, false);
}

/**
 * Persists the sidebar collapsed state.
 * @param collapsed - Whether the sidebar should be collapsed
 * @returns true if save succeeded, false otherwise
 */
export function setSidebarCollapsed(collapsed: boolean): boolean {
  return saveItem(SIDEBAR_COLLAPSED_KEY, collapsed);
}
```

Also add the key to the STORAGE_KEYS constant in `src/types/index.ts`:

```typescript
export const STORAGE_KEYS = {
  FORMS: 'growthforms:forms',
  RESPONSES: 'growthforms:responses',
  SIDEBAR_COLLAPSED: 'growthforms:sidebar-collapsed',
} as const;
```
