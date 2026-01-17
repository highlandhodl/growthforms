# Form Templates API Contract

**Date**: 17th January 2026
**Specs**: 003, 004

This document defines the API for form template creation.

## Overview

Form templates provide pre-configured form definitions that users can instantiate. Each template defines a set of fields with their types, labels, and validation requirements.

## Types

### FormTemplate

```typescript
type FormTemplate = 'customer-details' | 'feedback';
```

### TemplateDefinition

```typescript
interface TemplateDefinition {
  id: FormTemplate;
  name: string;
  description: string;
  defaultTitle: string;
  defaultDescription: string;
  fields: Omit<FormField, 'id'>[];
}
```

## Functions

### getTemplateDefinitions

Retrieves all available template definitions.

**Signature**:
```typescript
function getTemplateDefinitions(): TemplateDefinition[]
```

**Returns**: Array of all template definitions

**Example**:
```typescript
const templates = getTemplateDefinitions();
// [
//   { id: 'customer-details', name: 'Customer Details', ... },
//   { id: 'feedback', name: 'Feedback', ... }
// ]
```

### getTemplateDefinition

Retrieves a specific template definition by ID.

**Signature**:
```typescript
function getTemplateDefinition(templateId: FormTemplate): TemplateDefinition | null
```

**Parameters**:
- `templateId` - The template identifier

**Returns**: Template definition if found, `null` otherwise

### createFormFromTemplate

Creates a new Form instance from a template.

**Signature**:
```typescript
function createFormFromTemplate(
  templateId: FormTemplate,
  customTitle?: string
): Form
```

**Parameters**:
- `templateId` - The template to use
- `customTitle` - Optional custom title (defaults to template's defaultTitle)

**Returns**: New Form object with:
- Unique UUID for `id`
- Title from `customTitle` or template default
- Description from template default
- Fields instantiated from template with unique UUIDs
- `createdAt` and `updatedAt` set to current timestamp
- `status` set to `'draft'`
- `template` set to the template ID

**Throws**: Error if `templateId` is invalid

**Example**:
```typescript
const form = createFormFromTemplate('customer-details');
// Creates form with title "Customer Details"

const customForm = createFormFromTemplate('feedback', 'Q1 Project Feedback');
// Creates form with custom title
```

## Template Definitions

### Customer Details Template

| Property | Value |
|----------|-------|
| id | `'customer-details'` |
| name | "Customer Details" |
| description | "Collect customer contact information for lead capture" |
| defaultTitle | "Customer Details" |
| defaultDescription | "Please provide your contact information." |

**Fields**:

| Order | Type | Label | Required | Placeholder |
|-------|------|-------|----------|-------------|
| 1 | text | Full Name | Yes | "Enter your full name" |
| 2 | email | Email Address | Yes | "you@example.com" |
| 3 | tel | Phone Number | No | "+44 7xxx xxxxxx" |
| 4 | text | Company Name | No | "Your company" |

### Feedback Template

| Property | Value |
|----------|-------|
| id | `'feedback'` |
| name | "Feedback" |
| description | "Collect customer satisfaction ratings and feedback" |
| defaultTitle | "Feedback" |
| defaultDescription | "We value your feedback. Please share your experience with us." |

**Fields**:

| Order | Type | Label | Required | Placeholder |
|-------|------|-------|----------|-------------|
| 1 | star-rating | How would you rate your experience? | Yes | (none) |
| 2 | nps-score | How likely are you to recommend us? | Yes | (none) |
| 3 | textarea | Any additional comments? | No | "Share your thoughts..." |

## Implementation

File location: `src/lib/form-templates.ts`

```typescript
import { v4 as uuidv4 } from 'uuid';
import type { Form, FormField, FormTemplate } from '@/types';

interface TemplateDefinition {
  id: FormTemplate;
  name: string;
  description: string;
  defaultTitle: string;
  defaultDescription: string;
  fields: Omit<FormField, 'id'>[];
}

const CUSTOMER_DETAILS_TEMPLATE: TemplateDefinition = {
  id: 'customer-details',
  name: 'Customer Details',
  description: 'Collect customer contact information for lead capture',
  defaultTitle: 'Customer Details',
  defaultDescription: 'Please provide your contact information.',
  fields: [
    {
      type: 'text',
      label: 'Full Name',
      placeholder: 'Enter your full name',
      required: true,
      order: 1,
    },
    {
      type: 'email',
      label: 'Email Address',
      placeholder: 'you@example.com',
      required: true,
      order: 2,
    },
    {
      type: 'tel',
      label: 'Phone Number',
      placeholder: '+44 7xxx xxxxxx',
      required: false,
      order: 3,
    },
    {
      type: 'text',
      label: 'Company Name',
      placeholder: 'Your company',
      required: false,
      order: 4,
    },
  ],
};

const FEEDBACK_TEMPLATE: TemplateDefinition = {
  id: 'feedback',
  name: 'Feedback',
  description: 'Collect customer satisfaction ratings and feedback',
  defaultTitle: 'Feedback',
  defaultDescription: 'We value your feedback. Please share your experience with us.',
  fields: [
    {
      type: 'star-rating',
      label: 'How would you rate your experience?',
      required: true,
      order: 1,
    },
    {
      type: 'nps-score',
      label: 'How likely are you to recommend us?',
      required: true,
      order: 2,
    },
    {
      type: 'textarea',
      label: 'Any additional comments?',
      placeholder: 'Share your thoughts...',
      required: false,
      order: 3,
    },
  ],
};

const TEMPLATES: Record<FormTemplate, TemplateDefinition> = {
  'customer-details': CUSTOMER_DETAILS_TEMPLATE,
  'feedback': FEEDBACK_TEMPLATE,
};

export function getTemplateDefinitions(): TemplateDefinition[] {
  return Object.values(TEMPLATES);
}

export function getTemplateDefinition(templateId: FormTemplate): TemplateDefinition | null {
  return TEMPLATES[templateId] ?? null;
}

export function createFormFromTemplate(
  templateId: FormTemplate,
  customTitle?: string
): Form {
  const template = TEMPLATES[templateId];

  if (!template) {
    throw new Error(`Unknown template: ${templateId}`);
  }

  const now = new Date().toISOString();

  const fields: FormField[] = template.fields.map((field) => ({
    ...field,
    id: uuidv4(),
  }));

  return {
    id: uuidv4(),
    title: customTitle ?? template.defaultTitle,
    description: template.defaultDescription,
    template: templateId,
    fields,
    createdAt: now,
    updatedAt: now,
    status: 'draft',
  };
}
```

## Usage Notes

1. Templates are read-only definitions; they cannot be modified at runtime
2. Each form created from a template gets unique IDs for form and fields
3. Users can customise the form title at creation time
4. Users can rename forms after creation (handled separately)
5. Field configurations are fixed; custom field addition is out of scope
