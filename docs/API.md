# API Reference

This document describes the data models and storage interface for GrowthForms.

## Data Models

### Form

Represents a form definition created by the form builder.

```typescript
interface Form {
  /** Unique identifier (UUID v4) */
  id: string

  /** Form title displayed to respondents */
  title: string

  /** Optional description shown at the start of the form */
  description?: string

  /** Template type if created from template */
  template?: FormTemplate

  /** Ordered list of form fields */
  fields: FormField[]

  /** ISO 8601 timestamp of creation */
  createdAt: string

  /** ISO 8601 timestamp of last modification */
  updatedAt: string

  /** Form status */
  status: 'draft' | 'published' | 'archived'
}
```

### FormField

Represents a single field within a form.

```typescript
interface FormField {
  /** Unique identifier within the form (UUID v4) */
  id: string

  /** Field type determining input control */
  type: FormFieldType

  /** Label displayed above the field */
  label: string

  /** Placeholder text for input fields */
  placeholder?: string

  /** Whether the field must be completed */
  required: boolean

  /** Options for select, radio, and checkbox types */
  options?: string[]

  /** Display order within the form */
  order: number
}
```

### FormFieldType

Available field types:

```typescript
type FormFieldType =
  | 'text'        // Single-line text input
  | 'textarea'    // Multi-line text input
  | 'email'       // Email input with validation
  | 'tel'         // Telephone number input
  | 'number'      // Numeric input
  | 'select'      // Dropdown selection
  | 'radio'       // Radio button group
  | 'checkbox'    // Checkbox group
  | 'star-rating' // 1-5 star rating
  | 'nps-score'   // 0-10 NPS score
```

### FormResponse

Represents a submitted response to a form.

```typescript
interface FormResponse {
  /** Unique identifier (UUID v4) */
  id: string

  /** Reference to the parent form */
  formId: string

  /** Map of field IDs to answer values */
  answers: Record<string, FormAnswer>

  /** ISO 8601 timestamp of submission */
  submittedAt: string
}
```

### FormAnswer

Answer values vary by field type:

```typescript
type FormAnswer = string | number | boolean | string[]
```

| Field Type | Answer Type |
|------------|-------------|
| text, textarea, email, tel | string |
| select, radio | string |
| number, star-rating, nps-score | number |
| checkbox | string[] |

### FormTemplate

Available template types:

```typescript
type FormTemplate = 'customer-details' | 'feedback'
```

## Storage Interface

The storage module (`src/lib/storage.ts`) provides typed localStorage operations.

### Generic Functions

#### saveItem

Saves an item to localStorage.

```typescript
function saveItem<T>(key: string, data: T): boolean
```

**Parameters:**
- `key`: Storage key string
- `data`: Data to serialise and store

**Returns:** `true` if successful, `false` if storage failed

#### getItem

Retrieves an item from localStorage.

```typescript
function getItem<T>(key: string, defaultValue: T): T
```

**Parameters:**
- `key`: Storage key string
- `defaultValue`: Value to return if key does not exist or data is invalid

**Returns:** Parsed data of type T, or defaultValue if retrieval fails

#### removeItem

Removes an item from localStorage.

```typescript
function removeItem(key: string): boolean
```

**Parameters:**
- `key`: Storage key to remove

**Returns:** `true` if removal succeeded or key did not exist

### Form Functions

#### getForms

Retrieves all stored forms.

```typescript
function getForms(): Form[]
```

**Returns:** Array of Form objects, or empty array if none exist

#### getFormById

Retrieves a specific form by ID.

```typescript
function getFormById(id: string): Form | null
```

**Parameters:**
- `id`: Form ID to retrieve

**Returns:** Form object if found, null otherwise

#### saveForm

Saves or updates a form.

```typescript
function saveForm(form: Form): boolean
```

**Parameters:**
- `form`: Form object to save

**Returns:** `true` if successful

If a form with the same ID exists, it is replaced. Otherwise, the form is appended.

#### deleteForm

Deletes a form and its associated responses.

```typescript
function deleteForm(id: string): boolean
```

**Parameters:**
- `id`: Form ID to delete

**Returns:** `true` if successful

### Response Functions

#### getResponses

Retrieves all stored responses, optionally filtered by form ID.

```typescript
function getResponses(formId?: string): FormResponse[]
```

**Parameters:**
- `formId`: Optional form ID to filter by

**Returns:** Array of FormResponse objects

#### saveResponse

Saves a new form response.

```typescript
function saveResponse(response: FormResponse): boolean
```

**Parameters:**
- `response`: FormResponse object to save

**Returns:** `true` if successful

#### deleteResponse

Deletes a specific response.

```typescript
function deleteResponse(id: string): boolean
```

**Parameters:**
- `id`: Response ID to delete

**Returns:** `true` if successful

### Navigation Functions

#### getSidebarCollapsed

Retrieves the sidebar collapsed state.

```typescript
function getSidebarCollapsed(): boolean
```

**Returns:** Boolean indicating if sidebar is collapsed (default: false)

#### setSidebarCollapsed

Saves the sidebar collapsed state.

```typescript
function setSidebarCollapsed(collapsed: boolean): boolean
```

**Parameters:**
- `collapsed`: Whether the sidebar is collapsed

**Returns:** `true` if successful

## Storage Keys

All storage keys are prefixed to avoid conflicts:

```typescript
const STORAGE_KEYS = {
  FORMS: 'growthforms:forms',
  RESPONSES: 'growthforms:responses',
  SIDEBAR_COLLAPSED: 'growthforms:sidebar-collapsed',
}
```

## NPS Utilities

The NPS utilities module (`src/lib/nps-utils.ts`) provides Net Promoter Score calculations.

### getNPSCategory

Returns the NPS category based on score.

```typescript
function getNPSCategory(score: number): NPSCategory
```

**Categories:**
- 0-6: Detractor
- 7-8: Passive
- 9-10: Promoter

### getNPSCategoryDisplay

Returns display information for NPS category.

```typescript
function getNPSCategoryDisplay(category: NPSCategory): { label: string; variant: string }
```

**Returns:**
- Detractor: `{ label: 'Detractor', variant: 'destructive' }`
- Passive: `{ label: 'Passive', variant: 'secondary' }`
- Promoter: `{ label: 'Promoter', variant: 'default' }`
