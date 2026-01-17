# Components API Contract

**Date**: 17th January 2026
**Specs**: 002, 003, 004

This document defines the component interfaces for the navigation system and form features.

## Navigation Components

### Sidebar

Enhanced sidebar component with form list and collapse functionality.

**Location**: `src/components/layout/Sidebar.tsx`

**Props**:
```typescript
interface SidebarProps {
  forms: Form[];
  activeFormId: string | null;
  isCollapsed: boolean;
  onFormSelect: (formId: string) => void;
  onToggleCollapse: () => void;
  onCreateForm: () => void;
}
```

**Behaviour**:
- Displays list of forms sorted by `createdAt` (newest first)
- Highlights active form with distinct background
- Shows empty state when `forms` is empty
- Collapses to icon-only mode when `isCollapsed` is `true`
- Truncates long form names with ellipsis, shows tooltip on hover
- Scrollable when content exceeds viewport height

**Accessibility**:
- `role="navigation"` on container
- `aria-label="Form navigation"` on nav element
- Each form item is focusable with `tabIndex={0}`
- Active form has `aria-current="page"`

### FormListItem

Individual form item in the sidebar navigation.

**Location**: `src/components/navigation/FormListItem.tsx`

**Props**:
```typescript
interface FormListItemProps {
  form: Form;
  isActive: boolean;
  isCollapsed: boolean;
  onSelect: () => void;
}
```

**Behaviour**:
- Displays form title (truncated if needed)
- Shows tooltip with full title on hover when truncated
- Visual distinction for active state (background colour)
- Click/Enter triggers `onSelect`
- In collapsed mode, shows only icon/initial

## Form Components

### CreateFormDialog

Modal dialog for selecting a form template and creating a new form.

**Location**: `src/components/forms/CreateFormDialog.tsx`

**Props**:
```typescript
interface CreateFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onFormCreated: (form: Form) => void;
}
```

**Behaviour**:
- Displays available templates as selectable cards
- Optional: allows custom title input before creation
- Calls `onFormCreated` with new form after successful creation
- Closes dialog on successful creation or cancel

**Template Cards Display**:
- Template name (primary text)
- Template description (secondary text)
- Icon representing template type

### FormRenderer

Renders a form for user submission.

**Location**: `src/components/forms/FormRenderer.tsx`

**Props**:
```typescript
interface FormRendererProps {
  form: Form;
  onSubmit: (answers: Record<string, FormAnswer>) => void;
}
```

**Behaviour**:
- Renders form title and description
- Renders each field according to its type
- Validates required fields before submission
- Displays validation errors inline
- Calls `onSubmit` with answers when valid

**Field Rendering**:
- text, email, tel: `<Input>` component
- textarea: `<Textarea>` component
- star-rating: `<StarRating>` component
- nps-score: `<NPSScore>` component

### SubmissionsView

Displays form submissions in a table format.

**Location**: `src/components/forms/SubmissionsView.tsx`

**Props**:
```typescript
interface SubmissionsViewProps {
  form: Form;
  submissions: FormResponse[];
}
```

**Behaviour**:
- Displays submissions in reverse chronological order
- Shows submission date in DD/MM/YYYY HH:mm format
- Renders field values according to type
- Truncates long text with expandable view
- Shows empty state when no submissions

**Column Display by Form Type**:

Customer Details:
- Date Submitted | Full Name | Email | Phone | Company

Feedback:
- Date Submitted | Rating (stars) | NPS Score | Comments

## Field Components

### StarRating

Interactive 1-5 star rating component.

**Location**: `src/components/forms/fields/StarRating.tsx`

**Props**:
```typescript
interface StarRatingProps {
  value: number | undefined;
  onChange: (value: number) => void;
  error?: string;
  disabled?: boolean;
}
```

**Behaviour**:
- Displays 5 star icons in a row
- Filled stars indicate current value
- Hover shows preview of potential value
- Click sets the value
- Displays error message below if provided

**Accessibility**:
- `role="radiogroup"` on container
- `aria-label="Rating from 1 to 5 stars"` on container
- Each star has `role="radio"`, `aria-checked`, and `aria-label`
- Arrow keys navigate between stars
- Enter/Space selects focused star

### NPSScore

Interactive 0-10 NPS score selector.

**Location**: `src/components/forms/fields/NPSScore.tsx`

**Props**:
```typescript
interface NPSScoreProps {
  value: number | undefined;
  onChange: (value: number) => void;
  error?: string;
  disabled?: boolean;
}
```

**Behaviour**:
- Displays numbers 0-10 as buttons in a row
- Selected number has distinct visual style
- Click sets the value
- Optional: colour gradient from red (0) to green (10)
- Displays error message below if provided

**Accessibility**:
- `role="radiogroup"` on container
- `aria-label="Score from 0 to 10"` on container
- Each button has `role="radio"`, `aria-checked`, and `aria-label`
- Arrow keys navigate between options
- Enter/Space selects focused option

### TextField

Wrapper component for text/email/tel inputs.

**Location**: `src/components/forms/fields/TextField.tsx`

**Props**:
```typescript
interface TextFieldProps {
  label: string;
  type: 'text' | 'email' | 'tel';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  disabled?: boolean;
}
```

**Behaviour**:
- Renders Label + Input with proper association
- Shows required indicator (*) when `required` is true
- Displays error message below input when provided
- Input has appropriate `type` attribute for keyboard on mobile

## Hook Interfaces

### useForms

Custom hook for forms state management.

**Location**: `src/hooks/useForms.ts`

**Signature**:
```typescript
interface UseFormsReturn {
  forms: Form[];
  activeForm: Form | null;
  activeFormId: string | null;
  submissions: FormResponse[];
  isLoading: boolean;
  setActiveFormId: (id: string | null) => void;
  createForm: (template: FormTemplate, customTitle?: string) => Form;
  updateFormTitle: (formId: string, newTitle: string) => void;
  deleteForm: (formId: string) => void;
  submitResponse: (formId: string, answers: Record<string, FormAnswer>) => boolean;
}

function useForms(): UseFormsReturn
```

### useNavigationState

Custom hook for sidebar collapse state.

**Location**: `src/hooks/useNavigationState.ts`

**Signature**:
```typescript
interface UseNavigationStateReturn {
  isCollapsed: boolean;
  toggleCollapsed: () => void;
  setCollapsed: (collapsed: boolean) => void;
}

function useNavigationState(): UseNavigationStateReturn
```

## Event Flows

### Create Form Flow

```
User clicks "Create Form" button
  → CreateFormDialog opens
  → User selects template
  → (Optional) User enters custom title
  → User confirms creation
  → createFormFromTemplate() generates Form
  → saveForm() persists to localStorage
  → onFormCreated() callback fires
  → Dialog closes
  → New form appears in sidebar
  → New form becomes active
```

### Submit Form Flow

```
User fills in form fields
  → Local state tracks field values
  → User clicks "Submit"
  → Validation runs on all fields
  → If errors: display inline, stop
  → If valid: create FormResponse
  → saveResponse() persists to localStorage
  → Show confirmation message
  → (Optional) Clear form or navigate to submissions
```

### Navigate Forms Flow

```
User clicks form in sidebar
  → onFormSelect(formId) fires
  → setActiveFormId updates state
  → Main content area re-renders with selected form
  → Sidebar highlights selected form
```
