# Data Model: Navigation System + Customer Details Form + Feedback Form

**Date**: 17th January 2026
**Specs**: 002, 003, 004 (combined)

## Entity Overview

This document extends the existing data model (from 001-infrastructure-setup) to support form templates, additional field types, and navigation state.

## Entities

### Form (Extended)

Extends the existing Form interface to include template information.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string (UUID v4) | Yes | Unique identifier |
| title | string | Yes | Form title displayed to respondents |
| description | string | No | Optional description shown at start |
| template | FormTemplate | No | Template type if created from template |
| fields | FormField[] | Yes | Ordered list of form fields |
| createdAt | string (ISO 8601) | Yes | Creation timestamp |
| updatedAt | string (ISO 8601) | Yes | Last modification timestamp |
| status | 'draft' \| 'published' \| 'archived' | Yes | Form status |

**Validation rules**:
- `title`: Non-empty, max 200 characters
- `template`: Must be valid FormTemplate value if present
- `fields`: At least one field required

### FormTemplate (New)

Enum defining available form templates.

| Value | Description |
|-------|-------------|
| 'customer-details' | Lead capture form with name, email, phone, company |
| 'feedback' | Satisfaction form with star rating, NPS, comments |

### FormField (Extended)

Extends the existing FormField interface with new field types.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string (UUID v4) | Yes | Unique identifier within form |
| type | FormFieldType | Yes | Field type determining input control |
| label | string | Yes | Label displayed above the field |
| placeholder | string | No | Placeholder text for input fields |
| required | boolean | Yes | Whether field must be completed |
| options | string[] | No | Options for select/radio/checkbox types |
| order | number | Yes | Display order within form |

**FormFieldType** (extended):
```typescript
type FormFieldType =
  | 'text'
  | 'textarea'
  | 'email'
  | 'tel'        // NEW: telephone input
  | 'number'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'star-rating' // NEW: 1-5 star rating
  | 'nps-score';  // NEW: 0-10 NPS scale
```

### FormResponse (No changes)

Existing interface remains unchanged. Answers map supports all field types.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string (UUID v4) | Yes | Unique identifier |
| formId | string (UUID v4) | Yes | Reference to parent form |
| answers | Record<string, FormAnswer> | Yes | Map of field IDs to answer values |
| submittedAt | string (ISO 8601) | Yes | Submission timestamp |

**FormAnswer type mapping by field type**:
- text, textarea, email, tel: `string`
- number: `number`
- select, radio: `string`
- checkbox: `string[]`
- star-rating: `number` (1-5)
- nps-score: `number` (0-10)

### NavigationState (New)

Represents the sidebar navigation state.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| isCollapsed | boolean | Yes | Whether sidebar is collapsed |

**Persistence**: Stored in localStorage under key `growthforms:sidebar-collapsed` as boolean value.

### ApplicationState (Conceptual)

Runtime state managed in React (not persisted directly).

| Field | Type | Description |
|-------|------|-------------|
| forms | Form[] | All forms loaded from storage |
| activeFormId | string \| null | Currently selected form ID |
| view | 'form' \| 'submissions' | Current view mode |
| isCreateDialogOpen | boolean | Create form dialog visibility |

## Template Definitions

### Customer Details Template

Creates a form with the following pre-configured fields:

| Order | Field ID | Type | Label | Required | Placeholder |
|-------|----------|------|-------|----------|-------------|
| 1 | fullName | text | Full Name | Yes | "Enter your full name" |
| 2 | email | email | Email Address | Yes | "you@example.com" |
| 3 | phone | tel | Phone Number | No | "+44 7xxx xxxxxx" |
| 4 | company | text | Company Name | No | "Your company" |

**Default title**: "Customer Details"
**Default description**: "Please provide your contact information."

### Feedback Template

Creates a form with the following pre-configured fields:

| Order | Field ID | Type | Label | Required |
|-------|----------|------|-------|----------|
| 1 | starRating | star-rating | How would you rate your experience? | Yes |
| 2 | npsScore | nps-score | How likely are you to recommend us? | Yes |
| 3 | comments | textarea | Any additional comments? | No |

**Default title**: "Feedback"
**Default description**: "We value your feedback. Please share your experience with us."

## State Transitions

### Form Lifecycle

```
[Created] --publish--> [Published] --archive--> [Archived]
    ^                       |                       |
    |                       v                       |
    +<---[edit/unpublish]---+                       |
    +<-----------[restore]------------------------- +
```

For Phase 1, forms are created in 'draft' status and remain there. Status transitions are out of scope.

### Submission Flow

```
[Form Displayed] --fill--> [Validation] --pass--> [Save to Storage] --success--> [Show Confirmation]
                               |
                               v (fail)
                        [Show Errors]
```

## Storage Schema

### localStorage Keys

| Key | Type | Description |
|-----|------|-------------|
| `growthforms:forms` | Form[] | Array of all form definitions |
| `growthforms:responses` | FormResponse[] | Array of all form responses |
| `growthforms:sidebar-collapsed` | boolean | Sidebar collapse state |

### Data Integrity

- Form deletion cascades to responses (handled by existing `deleteForm` function)
- Form IDs are UUIDs generated client-side
- Response IDs are UUIDs generated client-side
- Timestamps are ISO 8601 strings

## Relationships

```
Form (1) ----< (many) FormField
  |
  +---< (many) FormResponse
            |
            +---< (many) answers (by field ID)
```

## Validation Rules Summary

### Customer Details Form Submission

| Field | Validation |
|-------|------------|
| fullName | Required, non-empty after trim |
| email | Required, valid email format |
| phone | Optional |
| company | Optional |

### Feedback Form Submission

| Field | Validation |
|-------|------------|
| starRating | Required, integer 1-5 |
| npsScore | Required, integer 0-10 |
| comments | Optional |

## TypeScript Interfaces (Final)

```typescript
// Extended types for src/types/index.ts

export type FormTemplate = 'customer-details' | 'feedback';

export type FormFieldType =
  | 'text'
  | 'textarea'
  | 'email'
  | 'tel'
  | 'number'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'star-rating'
  | 'nps-score';

export interface Form {
  id: string;
  title: string;
  description?: string;
  template?: FormTemplate;
  fields: FormField[];
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'published' | 'archived';
}

export interface FormField {
  id: string;
  type: FormFieldType;
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
  order: number;
}

// FormResponse and FormAnswer remain unchanged
```
