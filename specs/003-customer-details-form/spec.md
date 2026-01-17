# Feature Specification: Customer Details Form

**Feature Branch**: `003-customer-details-form`
**Created**: 17th January 2026
**Status**: Draft
**Input**: User description: "As Flora (Customer Success), I want to create a customer details form that collects name, email, phone, and company information so I can capture leads for GrowthPath"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Create Customer Details Form (Priority: P1)

As Flora (Customer Success), I want to create a new customer details form so I can start capturing lead information from website visitors.

**Why this priority**: Without the ability to create a form, no lead capture can occur. This is the foundational capability that enables all subsequent functionality.

**Independent Test**: Can be fully tested by clicking "Create Form", selecting "Customer Details" template, and verifying a new form appears with the expected fields.

**Acceptance Scenarios**:

1. **Given** Flora is on the main dashboard, **When** she clicks "Create New Form", **Then** she sees an option to create a Customer Details form
2. **Given** Flora selects the Customer Details form type, **When** the form is created, **Then** it contains fields for Full Name, Email Address, Phone Number, and Company Name
3. **Given** Flora creates a Customer Details form, **When** she views the form, **Then** Full Name and Email Address are marked as required fields, while Phone Number and Company Name are optional

---

### User Story 2 - Fill and Submit Customer Details Form (Priority: P1)

As a website visitor (potential lead), I want to fill in my contact details so GrowthPath can get in touch with me about their services.

**Why this priority**: The form must be usable for data capture. Without submission capability, the form serves no business purpose.

**Independent Test**: Can be fully tested by filling in all fields with valid data and clicking submit, then verifying the data is saved.

**Acceptance Scenarios**:

1. **Given** a visitor opens the Customer Details form, **When** they fill in Full Name and Email Address, **Then** they can submit the form successfully
2. **Given** a visitor fills in all four fields, **When** they submit the form, **Then** all data is saved and a confirmation is displayed
3. **Given** a visitor leaves the Full Name empty, **When** they try to submit, **Then** they see a validation error indicating Full Name is required
4. **Given** a visitor enters an invalid email format, **When** they try to submit, **Then** they see a validation error indicating the email format is invalid

---

### User Story 3 - View Form Submissions (Priority: P1)

As Flora (Customer Success), I want to view all submitted customer details so I can follow up with potential leads.

**Why this priority**: Captured data must be accessible for Flora to act on leads. Without this, submissions have no business value.

**Independent Test**: Can be fully tested by submitting a form, then navigating to view submissions and verifying the data appears.

**Acceptance Scenarios**:

1. **Given** a Customer Details form has 5 submissions, **When** Flora views the submissions, **Then** she sees all 5 entries with their submitted data
2. **Given** Flora views the submissions list, **When** she looks at an entry, **Then** she can see the Full Name, Email, Phone (if provided), and Company (if provided)
3. **Given** a new submission is made, **When** Flora refreshes the submissions view, **Then** the new submission appears in the list

---

### User Story 4 - Field Validation Feedback (Priority: P2)

As a website visitor, I want clear feedback when I make mistakes so I can correct my input and submit the form successfully.

**Why this priority**: While basic validation exists in Story 2, enhanced feedback improves user experience and reduces abandoned submissions.

**Independent Test**: Can be tested by entering invalid data and verifying helpful error messages appear near the relevant fields.

**Acceptance Scenarios**:

1. **Given** a visitor enters an email without an @ symbol, **When** they move to the next field, **Then** they see an inline error message below the email field
2. **Given** multiple fields have errors, **When** the visitor tries to submit, **Then** all errors are displayed simultaneously
3. **Given** a visitor corrects an error, **When** they re-enter valid data, **Then** the error message disappears

---

### User Story 5 - Customise Form Name (Priority: P3)

As Flora, I want to give my Customer Details form a custom name so I can distinguish between multiple lead capture forms if needed.

**Why this priority**: Naming is a convenience feature; the default name is sufficient for basic operation.

**Independent Test**: Can be tested by creating a form, changing its name, and verifying the new name appears in the form list.

**Acceptance Scenarios**:

1. **Given** Flora has created a Customer Details form, **When** she edits the form name, **Then** the new name is saved and displayed
2. **Given** Flora names a form "Website Lead Capture", **When** she views the sidebar, **Then** the form appears with the name "Website Lead Capture"

---

### Edge Cases

- What happens when a visitor enters a phone number with international format (+44 7123 456789)? The system should accept various phone formats without strict validation (store as entered).
- What happens when a visitor submits with only spaces in a required field? The system should treat whitespace-only values as empty and show a validation error.
- What happens when a very long company name is entered (500+ characters)? The system should accept it and display it appropriately (truncated in lists, full in detail view).
- What happens if localStorage is full when trying to save a submission? The system should display a user-friendly error explaining the data could not be saved.
- How does the system handle special characters in names (e.g., O'Brien, Muller)? All Unicode characters should be accepted and stored correctly.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide a "Customer Details" form template with pre-configured fields
- **FR-002**: System MUST include a Full Name field (text input, required)
- **FR-003**: System MUST include an Email Address field (email input, required, validated for format)
- **FR-004**: System MUST include a Phone Number field (telephone input, optional)
- **FR-005**: System MUST include a Company Name field (text input, optional)
- **FR-006**: System MUST validate required fields before allowing submission
- **FR-007**: System MUST validate email format using standard email pattern matching
- **FR-008**: System MUST display inline validation errors near the relevant fields
- **FR-009**: System MUST save all form submissions to persistent storage
- **FR-010**: System MUST provide a view of all submissions for a given form
- **FR-011**: System MUST display submission data in a clear, readable format
- **FR-012**: Users MUST be able to rename their Customer Details form
- **FR-013**: System MUST display a confirmation message upon successful form submission
- **FR-014**: System MUST accept Unicode characters in all text fields
- **FR-015**: System MUST be accessible via keyboard navigation
- **FR-016**: System MUST support screen readers with appropriate labels

### Key Entities

- **Customer Details Form**: A form template specifically designed for lead capture with four pre-defined fields. Has a customisable display name.
- **Form Field**: Individual input element with a label, input type, validation rules, and required/optional status.
- **Form Submission**: A record containing the visitor's responses to form fields, with a timestamp of when it was submitted.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Flora can create a Customer Details form and receive her first submission within 5 minutes
- **SC-002**: Website visitors can complete and submit the form in under 2 minutes
- **SC-003**: 100% of required field validation errors are caught before submission
- **SC-004**: 100% of form submissions are persisted and retrievable
- **SC-005**: Flora can view all submissions for a form within 3 clicks from the dashboard
- **SC-006**: Form is fully functional using only keyboard controls
- **SC-007**: All form fields and validation messages are accessible to screen reader users

## Assumptions

- The form fields are fixed for this template (Full Name, Email, Phone, Company); field customisation is out of scope
- Email validation follows standard patterns (contains @, has domain portion); advanced MX validation is not required
- Phone numbers are stored as entered without normalisation; validation is not applied to phone format
- Submissions are displayed in reverse chronological order (newest first)
- British English is used for all labels and messages (e.g., "Organisation" could replace "Company" if preferred, but "Company Name" is used per PRD)
- The form is used internally or embedded; public sharing/embedding is out of scope for Phase 1
