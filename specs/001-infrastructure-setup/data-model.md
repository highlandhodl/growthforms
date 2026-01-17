# Data Model: Infrastructure Setup

**Feature**: 001-infrastructure-setup
**Date**: 17th January 2026

## Overview

This document defines the core data entities for the GrowthForms application. These entities are persisted to localStorage as JSON and retrieved with full TypeScript typing.

## Entities

### Form

Represents a form definition created by the form builder.

```typescript
interface Form {
  /** Unique identifier (UUID v4) */
  id: string;

  /** Form title displayed to respondents */
  title: string;

  /** Optional description shown at the start of the form */
  description?: string;

  /** Ordered list of form fields */
  fields: FormField[];

  /** ISO 8601 timestamp of creation */
  createdAt: string;

  /** ISO 8601 timestamp of last modification */
  updatedAt: string;

  /** Form status */
  status: 'draft' | 'published' | 'archived';
}
```

**Validation Rules**:
- `id`: Required, must be valid UUID v4 format
- `title`: Required, 1-200 characters
- `description`: Optional, max 1000 characters
- `fields`: Required, may be empty array
- `createdAt`/`updatedAt`: Required, valid ISO 8601 format
- `status`: Required, one of allowed values

### FormField

Represents a single field within a form.

```typescript
interface FormField {
  /** Unique identifier within the form (UUID v4) */
  id: string;

  /** Field type determining input control */
  type: 'text' | 'textarea' | 'email' | 'number' | 'select' | 'radio' | 'checkbox';

  /** Label displayed above the field */
  label: string;

  /** Placeholder text for input fields */
  placeholder?: string;

  /** Whether the field must be completed */
  required: boolean;

  /** Options for select, radio, and checkbox types */
  options?: string[];

  /** Display order within the form */
  order: number;
}
```

**Validation Rules**:
- `id`: Required, must be valid UUID v4 format
- `type`: Required, one of allowed values
- `label`: Required, 1-200 characters
- `placeholder`: Optional, max 200 characters
- `required`: Required, boolean
- `options`: Required for select/radio/checkbox types, at least one option
- `order`: Required, non-negative integer

### FormResponse

Represents a submitted response to a form.

```typescript
interface FormResponse {
  /** Unique identifier (UUID v4) */
  id: string;

  /** Reference to the parent form */
  formId: string;

  /** Map of field IDs to answer values */
  answers: Record<string, FormAnswer>;

  /** ISO 8601 timestamp of submission */
  submittedAt: string;
}
```

**Validation Rules**:
- `id`: Required, must be valid UUID v4 format
- `formId`: Required, must reference existing Form
- `answers`: Required, may be empty object
- `submittedAt`: Required, valid ISO 8601 format

### FormAnswer

Represents the answer to a single form field.

```typescript
type FormAnswer = string | number | boolean | string[];
```

**Type Mapping**:
| Field Type | Answer Type |
|------------|-------------|
| text | string |
| textarea | string |
| email | string |
| number | number |
| select | string |
| radio | string |
| checkbox | string[] |

## Relationships

```text
Form (1) ────────< FormField (many)
  │
  └──────────────< FormResponse (many)
                        │
                        └────── answers: Record<fieldId, FormAnswer>
```

- A Form contains zero or more FormFields
- A Form has zero or more FormResponses
- A FormResponse contains answers keyed by FormField.id
- Deleting a Form should also delete associated FormResponses

## localStorage Keys

| Key Pattern | Entity | Description |
|-------------|--------|-------------|
| `growthforms:forms` | Form[] | Array of all form definitions |
| `growthforms:responses` | FormResponse[] | Array of all form responses |

**Design Decision**: Store all entities of each type in a single array rather than individual keys. This simplifies listing, filtering, and avoids key enumeration complexity.

## State Transitions

### Form Status

```text
         create
           │
           ▼
       ┌───────┐
       │ draft │◄────────┐
       └───┬───┘         │
           │ publish     │ unpublish
           ▼             │
      ┌──────────┐       │
      │ published├───────┘
      └────┬─────┘
           │ archive
           ▼
      ┌──────────┐
      │ archived │
      └──────────┘
```

- New forms start as `draft`
- Only `published` forms accept responses
- `archived` forms are read-only (cannot be edited or receive responses)
- Archived forms can be restored to `draft` status

## Type Definitions File

These types will be defined in `src/types/index.ts`:

```typescript
// src/types/index.ts

export interface Form {
  id: string;
  title: string;
  description?: string;
  fields: FormField[];
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'published' | 'archived';
}

export interface FormField {
  id: string;
  type: 'text' | 'textarea' | 'email' | 'number' | 'select' | 'radio' | 'checkbox';
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
  order: number;
}

export interface FormResponse {
  id: string;
  formId: string;
  answers: Record<string, FormAnswer>;
  submittedAt: string;
}

export type FormAnswer = string | number | boolean | string[];

// Storage keys
export const STORAGE_KEYS = {
  FORMS: 'growthforms:forms',
  RESPONSES: 'growthforms:responses',
} as const;
```
