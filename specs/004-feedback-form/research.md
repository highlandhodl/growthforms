# Research: Navigation System + Customer Details Form + Feedback Form

**Date**: 17th January 2026
**Specs**: 002, 003, 004 (combined)

## Research Tasks Completed

### 1. State Management Approach

**Decision**: React useState + custom hooks (no external library)

**Rationale**:
- Simplicity First principle requires minimal complexity
- Application state is straightforward: list of forms, active form ID, sidebar collapse state
- Custom hooks (`useForms`, `useNavigationState`) provide clean abstraction
- No need for Redux, Zustand, or Context API complexity

**Alternatives considered**:
- Redux: Over-engineered for this scale
- Zustand: Additional dependency not needed
- React Context: Would work but hooks are simpler

### 2. Form Template Architecture

**Decision**: Template type enum + factory function pattern

**Rationale**:
- Two templates required: "customer-details" and "feedback"
- Templates define fixed field configurations
- Factory function creates Form objects with pre-configured fields
- Allows easy extension for future templates

**Implementation approach**:
```typescript
type FormTemplate = 'customer-details' | 'feedback';

function createFormFromTemplate(template: FormTemplate, name: string): Form {
  // Return Form with template-specific fields
}
```

**Alternatives considered**:
- Generic field builder: Over-engineered for fixed templates
- JSON configuration: Unnecessary indirection
- Inheritance: TypeScript favours composition over inheritance

### 3. Star Rating Component

**Decision**: Custom component using Lucide Star icons with hover preview

**Rationale**:
- ShadCN/UI does not include a star rating component
- Lucide React already included (ShadCN dependency)
- Custom implementation meets accessibility requirements
- Hover preview state separate from selection state

**Implementation approach**:
- Array of 5 Star icons
- State: `selectedRating` and `hoverRating`
- On hover: show preview (filled stars up to hover position)
- On click: set selection
- On mouse leave: revert to selection display
- Keyboard: left/right arrows to navigate, Enter to select

**Alternatives considered**:
- Third-party star rating library: Unnecessary dependency
- Radio buttons styled as stars: Less intuitive interaction

### 4. NPS Score Component

**Decision**: Custom component with 11 number buttons (0-10) in a row

**Rationale**:
- Standard NPS presentation is numbers 0-10 in a horizontal row
- Simple button group implementation
- Single selection (radio-like behaviour)
- Clear visual indication of selected value

**Implementation approach**:
- Row of 11 Button components
- State: `selectedScore`
- Visual distinction: selected button highlighted
- Labels: "0" through "10"
- Optional: colour gradient (red to green) as visual aid
- Keyboard: arrow keys to navigate, Enter to select

**Alternatives considered**:
- Slider: Less precise for discrete values
- Dropdown: Poor UX for NPS

### 5. Form Validation Strategy

**Decision**: Inline validation with state tracking per field

**Rationale**:
- Real-time feedback improves UX
- Validate on blur (not on every keystroke)
- Show all errors on submit attempt
- Clear error when field becomes valid

**Validation rules by field**:
- Full Name: Required, trimmed whitespace
- Email: Required, regex pattern `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Phone: Optional, no format validation (store as entered)
- Company: Optional, no validation
- Star Rating: Required, must be 1-5
- NPS Score: Required, must be 0-10
- Comments: Optional, no validation

**Error message format**:
- Required fields: "This field is required"
- Email format: "Please enter a valid email address"
- British English throughout

### 6. Sidebar Navigation Patterns

**Decision**: Vertical list with scroll area, tooltip for truncated names

**Rationale**:
- Sidebar width fixed at 250px (already implemented)
- Form names truncated with ellipsis if too long
- Tooltip shows full name on hover
- Scroll area when list exceeds viewport
- Active form highlighted with background colour change

**Implementation approach**:
- Use ShadCN ScrollArea component for overflow
- Use ShadCN Tooltip for full name display
- CSS `text-overflow: ellipsis` for truncation
- Active state: accent background colour
- Keyboard: Tab through items, Enter to select

**Alternatives considered**:
- Accordion sections: Unnecessary for simple list
- Virtual list: Over-engineered for <100 items

### 7. Sidebar Collapse State Persistence

**Decision**: localStorage with dedicated key

**Rationale**:
- Must persist across browser sessions (FR-009 spec 002)
- Simple boolean value
- Use existing storage utilities

**Implementation**:
```typescript
const SIDEBAR_STATE_KEY = 'growthforms:sidebar-collapsed';
```

### 8. Form Submissions Display

**Decision**: Table layout with expandable rows for long content

**Rationale**:
- Tabular data suits submissions list
- Columns: Submitted Date, key fields, Actions
- Star rating shown as visual stars
- NPS shown as number with optional category label
- Long comments truncated with "View more"

**Display format**:
- Date: DD/MM/YYYY HH:mm (British format)
- Star Rating: Filled/unfilled star icons
- NPS: Number + badge (Detractor/Passive/Promoter)
- Comments: First 100 characters + ellipsis if longer

### 9. Form Type Extension

**Decision**: Extend FormField type with new field types

**Rationale**:
- Current types support: text, textarea, email, number, select, radio, checkbox
- Need to add: star-rating, nps-score
- Backward compatible extension

**Type updates**:
```typescript
type: 'text' | 'textarea' | 'email' | 'number' | 'select' | 'radio' | 'checkbox' | 'star-rating' | 'nps-score' | 'tel';
```

Note: Also add 'tel' for phone number field (distinct from text for semantic HTML).

### 10. Empty State Design

**Decision**: Centred message with call-to-action button

**Rationale**:
- When no forms exist, sidebar should guide user
- Message: "No forms yet. Create your first form to get started."
- Button: "Create Form" (same action as header button)
- Consistent with application design language

## ShadCN Components Required

New components to install:
1. `dialog` - Form creation modal
2. `textarea` - Comments field
3. `scroll-area` - Sidebar scrolling
4. `tooltip` - Truncated form names
5. `table` - Submissions list
6. `badge` - NPS category labels
7. `alert` - Validation errors / confirmation messages

## Accessibility Considerations

### Keyboard Navigation
- Tab order: Header > Sidebar items > Main content
- Arrow keys: Navigate within star rating and NPS components
- Enter: Select/activate focused element
- Escape: Close dialogs

### Screen Reader Support
- Form names announced in sidebar
- Star rating: "Rating: 3 out of 5 stars" + "Select rating from 1 to 5"
- NPS: "NPS Score: 8 out of 10" + "Select score from 0 to 10"
- Validation errors announced on submit

### Focus Management
- Focus trapped in modal dialogs
- Focus returned to trigger element on dialog close
- Focus moved to first error on validation failure

## Performance Considerations

- Form list rendering: No virtualisation needed (<100 items)
- Star/NPS interaction: Minimal re-renders via proper state management
- Submissions list: Consider pagination if >50 submissions (future enhancement)
- localStorage reads: Cache in React state, update on change
