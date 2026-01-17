# Architecture

This document describes the component structure, data flow, and state management patterns used in GrowthForms.

## Component Hierarchy

```
App
├── Layout
│   ├── Header
│   │   └── Create Form Button
│   ├── Sidebar
│   │   └── FormListItem (for each form)
│   └── Main Content Area
│       ├── FormRenderer (when form selected)
│       │   ├── TextField
│       │   ├── TextareaField
│       │   ├── StarRating
│       │   └── NPSScore
│       ├── SubmissionsView (when viewing submissions)
│       │   └── StarDisplay (read-only)
│       └── CreateFormDialog (modal)
│           └── TemplateCard (for each template)
```

## Data Flow

### Form Creation

1. User clicks "Create Form" in Header
2. `CreateFormDialog` opens with template selection
3. User selects a template (e.g., "Feedback")
4. `createFormFromTemplate()` generates form data with unique field IDs
5. `useForms.createForm()` saves to state and localStorage
6. Dialog closes, form appears in sidebar

```
Header → CreateFormDialog → form-templates → useForms → storage
```

### Form Submission

1. User fills in form fields
2. `FormRenderer` manages field values in local state
3. On blur, individual fields are validated
4. On submit, all fields are validated
5. If valid, `useForms.submitResponse()` saves the response
6. Success message shown

```
FormRenderer → validation → useForms → storage
```

### Viewing Submissions

1. User selects a form in sidebar
2. `useForms` sets `activeFormId`
3. `activeFormSubmissions` derived from storage
4. `SubmissionsView` renders table of responses

```
Sidebar → useForms → storage → SubmissionsView
```

## State Management

### Application State (useForms hook)

The `useForms` hook centralises form and submission state:

```typescript
interface UseFormsReturn {
  forms: Form[]                      // All forms
  activeFormId: string | null        // Currently selected form
  activeForm: Form | null            // Current form object
  activeFormSubmissions: FormResponse[]  // Submissions for active form
  setActiveFormId: (id: string | null) => void
  createForm: (form: Omit<Form, 'id' | 'createdAt' | 'updatedAt'>) => Form
  updateForm: (form: Form) => void
  updateFormTitle: (formId: string, title: string) => void
  deleteFormById: (id: string) => void
  submitResponse: (formId: string, answers: Record<string, FormAnswer>) => void
  reloadForms: () => void
}
```

### Navigation State (useNavigationState hook)

Manages sidebar collapsed state with localStorage persistence:

```typescript
interface UseNavigationStateReturn {
  isCollapsed: boolean
  toggleCollapsed: () => void
  setCollapsed: (collapsed: boolean) => void
}
```

### Local Component State

Components maintain their own transient state:

- **FormRenderer**: Form values, validation errors, submission status
- **StarRating**: Hover preview state
- **SubmissionsView**: Expanded text modal state

## Storage Layer

The storage layer (`src/lib/storage.ts`) provides a typed wrapper around localStorage:

### Generic Operations

- `saveItem<T>(key, data)`: Serialise and store
- `getItem<T>(key, defaultValue)`: Retrieve and deserialise
- `removeItem(key)`: Delete item

### Domain-Specific Operations

- Forms: `getForms()`, `getFormById()`, `saveForm()`, `deleteForm()`
- Responses: `getResponses()`, `saveResponse()`, `deleteResponse()`
- Navigation: `getSidebarCollapsed()`, `setSidebarCollapsed()`

### Storage Keys

```typescript
const STORAGE_KEYS = {
  FORMS: 'growthforms:forms',
  RESPONSES: 'growthforms:responses',
  SIDEBAR_COLLAPSED: 'growthforms:sidebar-collapsed',
}
```

## Component Patterns

### Field Components

All field components follow a consistent pattern:

```typescript
interface FieldProps {
  id: string           // Unique field identifier
  label: string        // Display label
  required?: boolean   // Whether field is required
  value: T             // Current value
  error?: string       // Validation error message
  onChange: (value: T) => void  // Value change handler
  onBlur?: () => void  // Blur handler for validation
}
```

### Form Validation

Validation occurs at two points:

1. **On blur**: Individual field validation
2. **On submit**: All fields validated together

Validation rules:
- Required fields must have a value
- Email fields must match email regex
- Star ratings must be 1-5
- NPS scores must be 0-10

## Template System

Forms are created from templates defined in `form-templates.ts`:

```typescript
interface TemplateDefinition {
  id: FormTemplate           // 'customer-details' | 'feedback'
  name: string               // Display name
  description: string        // Template description
  icon: string               // Lucide icon name
  defaultTitle: string       // Default form title
  defaultDescription: string // Default form description
  fields: Omit<FormField, 'id'>[]  // Pre-configured fields
}
```

When a form is created from a template:
1. Field IDs are generated using UUID v4
2. Form ID, createdAt, and updatedAt are added
3. Form is saved to storage
