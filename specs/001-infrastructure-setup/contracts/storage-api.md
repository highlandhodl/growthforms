# Storage API Contract

**Feature**: 001-infrastructure-setup
**Date**: 17th January 2026

## Overview

This document defines the internal API contract for the localStorage utility module. Since this is a frontend-only application without a backend API, these contracts describe the TypeScript function signatures and behaviours for the storage layer.

## Module: `src/lib/storage.ts`

### Generic Storage Functions

#### `saveItem<T>`

Saves an item to localStorage with the specified key.

```typescript
function saveItem<T>(key: string, data: T): boolean
```

**Parameters**:
- `key`: Storage key string
- `data`: Data to serialise and store

**Returns**: `true` if successful, `false` if storage failed (e.g., quota exceeded)

**Behaviour**:
- Serialises data using `JSON.stringify`
- Stores serialised string at the specified key
- Returns `false` and logs warning if `QuotaExceededError` occurs
- Returns `false` and logs warning if localStorage is unavailable

---

#### `getItem<T>`

Retrieves and deserialises an item from localStorage.

```typescript
function getItem<T>(key: string, defaultValue: T): T
```

**Parameters**:
- `key`: Storage key string
- `defaultValue`: Value to return if key does not exist or data is invalid

**Returns**: Parsed data of type `T`, or `defaultValue` if retrieval fails

**Behaviour**:
- Retrieves string from localStorage
- Returns `defaultValue` if key does not exist
- Parses JSON using `JSON.parse`
- Returns `defaultValue` and logs warning if JSON is invalid
- Returns `defaultValue` if localStorage is unavailable

---

#### `removeItem`

Removes an item from localStorage.

```typescript
function removeItem(key: string): boolean
```

**Parameters**:
- `key`: Storage key to remove

**Returns**: `true` if removal succeeded or key did not exist, `false` if localStorage unavailable

---

### Form-Specific Functions

#### `getForms`

Retrieves all stored forms.

```typescript
function getForms(): Form[]
```

**Returns**: Array of Form objects, or empty array if none exist

---

#### `getFormById`

Retrieves a specific form by ID.

```typescript
function getFormById(id: string): Form | null
```

**Parameters**:
- `id`: Form ID to retrieve

**Returns**: Form object if found, `null` otherwise

---

#### `saveForm`

Saves or updates a form.

```typescript
function saveForm(form: Form): boolean
```

**Parameters**:
- `form`: Form object to save

**Returns**: `true` if successful, `false` otherwise

**Behaviour**:
- If form with same ID exists, replaces it
- If form is new, appends to array
- Updates the entire forms array in storage

---

#### `deleteForm`

Deletes a form and its associated responses.

```typescript
function deleteForm(id: string): boolean
```

**Parameters**:
- `id`: Form ID to delete

**Returns**: `true` if successful, `false` otherwise

**Behaviour**:
- Removes form from forms array
- Removes all FormResponses with matching `formId`

---

### FormResponse-Specific Functions

#### `getResponses`

Retrieves all stored responses, optionally filtered by form ID.

```typescript
function getResponses(formId?: string): FormResponse[]
```

**Parameters**:
- `formId`: Optional form ID to filter by

**Returns**: Array of FormResponse objects

---

#### `saveResponse`

Saves a new form response.

```typescript
function saveResponse(response: FormResponse): boolean
```

**Parameters**:
- `response`: FormResponse object to save

**Returns**: `true` if successful, `false` otherwise

---

#### `deleteResponse`

Deletes a specific response.

```typescript
function deleteResponse(id: string): boolean
```

**Parameters**:
- `id`: Response ID to delete

**Returns**: `true` if successful, `false` otherwise

---

## Error Handling Contract

All storage functions follow this error handling pattern:

| Error Type | Behaviour |
|------------|-----------|
| `QuotaExceededError` | Log warning, return failure value (`false` or default) |
| `SyntaxError` (invalid JSON) | Log warning, return default value |
| localStorage unavailable | Log warning on first occurrence, return failure/default |
| Key not found | Return default value (no error logged) |

## Storage Keys

```typescript
const STORAGE_KEYS = {
  FORMS: 'growthforms:forms',
  RESPONSES: 'growthforms:responses',
} as const;
```

## Usage Examples

```typescript
import { getForms, saveForm, getFormById, deleteForm } from '@/lib/storage';
import type { Form } from '@/types';

// Get all forms
const forms = getForms();

// Get specific form
const form = getFormById('abc-123');

// Save new form
const newForm: Form = {
  id: crypto.randomUUID(),
  title: 'Customer Feedback',
  description: 'Collect feedback from customers',
  fields: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  status: 'draft',
};
const saved = saveForm(newForm);

// Delete form
const deleted = deleteForm('abc-123');
```
