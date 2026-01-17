# Feature Specification: Feedback Form

**Feature Branch**: `004-feedback-form`
**Created**: 17th January 2026
**Status**: Draft
**Input**: User description: "As Angus (Operations), I want to create a feedback form with star rating, comments, and NPS score so I can measure customer satisfaction with GrowthPath services"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Create Feedback Form (Priority: P1)

As Angus (Operations), I want to create a new feedback form so I can start collecting customer satisfaction data after project delivery.

**Why this priority**: Without the ability to create a form, no feedback collection can occur. This is the foundational capability that enables all subsequent functionality.

**Independent Test**: Can be fully tested by clicking "Create Form", selecting "Feedback" template, and verifying a new form appears with the expected fields.

**Acceptance Scenarios**:

1. **Given** Angus is on the main dashboard, **When** he clicks "Create New Form", **Then** he sees an option to create a Feedback form
2. **Given** Angus selects the Feedback form type, **When** the form is created, **Then** it contains fields for Star Rating, Comments, and NPS Score
3. **Given** Angus creates a Feedback form, **When** he views the form, **Then** Star Rating and NPS Score are marked as required fields, while Comments is optional

---

### User Story 2 - Submit Star Rating (Priority: P1)

As a GrowthPath customer, I want to rate my experience with stars so I can quickly express my satisfaction level.

**Why this priority**: Star rating is the primary quantitative measure of customer satisfaction and is required for submission.

**Independent Test**: Can be fully tested by selecting different star values (1-5) and verifying the selection is visually indicated and can be submitted.

**Acceptance Scenarios**:

1. **Given** a customer opens the Feedback form, **When** they click on the 3rd star, **Then** stars 1-3 are highlighted as selected
2. **Given** a customer has selected 4 stars, **When** they click on the 2nd star, **Then** only stars 1-2 are highlighted (selection can be changed)
3. **Given** a customer has not selected any stars, **When** they try to submit, **Then** they see a validation error indicating Star Rating is required
4. **Given** a customer selects 5 stars, **When** they hover over 3 stars, **Then** the hover state previews 3 stars without changing the selection until clicked

---

### User Story 3 - Submit NPS Score (Priority: P1)

As a GrowthPath customer, I want to provide an NPS score (0-10) so GrowthPath can measure how likely I am to recommend their services.

**Why this priority**: NPS is a critical business metric for measuring customer loyalty and is required for submission.

**Independent Test**: Can be fully tested by selecting different NPS values (0-10) and verifying the selection is recorded and can be submitted.

**Acceptance Scenarios**:

1. **Given** a customer opens the Feedback form, **When** they view the NPS section, **Then** they see numbers 0-10 displayed as selectable options
2. **Given** a customer clicks on "8", **When** the selection is made, **Then** "8" is visually highlighted as selected
3. **Given** a customer has not selected an NPS score, **When** they try to submit, **Then** they see a validation error indicating NPS Score is required
4. **Given** a customer selects "6", **When** they click "9", **Then** the selection changes to "9" (only one value can be selected)

---

### User Story 4 - Add Optional Comments (Priority: P2)

As a GrowthPath customer, I want to add written comments so I can provide detailed feedback about my experience.

**Why this priority**: Comments provide qualitative context that enriches the quantitative ratings but are not required for basic feedback submission.

**Independent Test**: Can be fully tested by typing comments of various lengths and verifying they are saved with the submission.

**Acceptance Scenarios**:

1. **Given** a customer opens the Feedback form, **When** they view the Comments field, **Then** they see a text area for entering comments
2. **Given** a customer types "Excellent service, very professional team!", **When** they submit the form, **Then** the comment is saved with their response
3. **Given** a customer leaves the Comments field empty, **When** they submit with valid Star Rating and NPS, **Then** the form submits successfully

---

### User Story 5 - View Feedback Submissions (Priority: P1)

As Angus (Operations), I want to view all submitted feedback so I can analyse customer satisfaction trends.

**Why this priority**: Collected feedback must be accessible for Angus to act on insights. Without this, submissions have no business value.

**Independent Test**: Can be fully tested by submitting feedback, then navigating to view submissions and verifying the data appears.

**Acceptance Scenarios**:

1. **Given** a Feedback form has 10 submissions, **When** Angus views the submissions, **Then** he sees all 10 entries with their Star Rating, NPS Score, and Comments (if provided)
2. **Given** Angus views the submissions list, **When** he looks at an entry, **Then** he can see the Star Rating displayed visually, the NPS Score as a number, and the Comments text
3. **Given** a new submission is made, **When** Angus refreshes the submissions view, **Then** the new submission appears in the list

---

### User Story 6 - Customise Form Name (Priority: P3)

As Angus, I want to give my Feedback form a custom name so I can distinguish between multiple feedback forms for different projects or services.

**Why this priority**: Naming is a convenience feature; the default name is sufficient for basic operation.

**Independent Test**: Can be tested by creating a form, changing its name, and verifying the new name appears in the form list.

**Acceptance Scenarios**:

1. **Given** Angus has created a Feedback form, **When** he edits the form name, **Then** the new name is saved and displayed
2. **Given** Angus names a form "Q1 2026 Project Feedback", **When** he views the sidebar, **Then** the form appears with the name "Q1 2026 Project Feedback"

---

### Edge Cases

- What happens when a customer accidentally clicks outside the form while filling it out? Unsaved data should remain in the form fields until the page is navigated away or refreshed.
- What happens when Comments exceed a reasonable length (10,000+ characters)? The system should accept long comments but may truncate display in the submissions list with a "view more" option.
- What happens if a customer tries to submit with only partial required fields? The system should validate all required fields and show all errors simultaneously.
- What happens if localStorage is full when trying to save a submission? The system should display a user-friendly error explaining the data could not be saved.
- How should NPS scores be displayed in submissions (just number, or with category labels)? Display the numeric score; NPS category labels (Detractor 0-6, Passive 7-8, Promoter 9-10) can be shown as supplementary information.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide a "Feedback" form template with pre-configured fields
- **FR-002**: System MUST include a Star Rating field (1-5 stars, required)
- **FR-003**: System MUST display Star Rating as interactive clickable stars
- **FR-004**: System MUST show hover preview when user hovers over star values
- **FR-005**: System MUST include an NPS Score field (0-10 scale, required)
- **FR-006**: System MUST display NPS Score as selectable number buttons (0 through 10)
- **FR-007**: System MUST include a Comments field (multi-line text area, optional)
- **FR-008**: System MUST validate required fields (Star Rating and NPS Score) before allowing submission
- **FR-009**: System MUST display validation errors near the relevant fields
- **FR-010**: System MUST save all form submissions to persistent storage
- **FR-011**: System MUST provide a view of all submissions for a given form
- **FR-012**: System MUST display Star Rating visually (e.g., filled/unfilled stars) in submissions view
- **FR-013**: System MUST display NPS Score numerically in submissions view
- **FR-014**: Users MUST be able to rename their Feedback form
- **FR-015**: System MUST display a confirmation message upon successful form submission
- **FR-016**: System MUST be accessible via keyboard navigation
- **FR-017**: System MUST support screen readers with appropriate labels for interactive elements

### Key Entities

- **Feedback Form**: A form template specifically designed for customer satisfaction measurement with three pre-defined fields. Has a customisable display name.
- **Star Rating**: A required field allowing selection of 1-5 stars representing satisfaction level.
- **NPS Score**: A required field capturing Net Promoter Score on a 0-10 scale, used to measure customer loyalty.
- **Comments**: An optional free-text field for qualitative feedback.
- **Feedback Submission**: A record containing the customer's responses to all form fields, with a timestamp of when it was submitted.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Angus can create a Feedback form and receive his first submission within 5 minutes
- **SC-002**: Customers can complete and submit the feedback form in under 2 minutes
- **SC-003**: 100% of required field validation errors (Star Rating, NPS) are caught before submission
- **SC-004**: 100% of form submissions are persisted and retrievable
- **SC-005**: Angus can view all submissions for a form within 3 clicks from the dashboard
- **SC-006**: Star Rating selection is visually intuitive (users understand 1-5 scale without instruction)
- **SC-007**: NPS Score selection is visually intuitive (users understand 0-10 scale without instruction)
- **SC-008**: Form is fully functional using only keyboard controls
- **SC-009**: All interactive elements (stars, NPS buttons) are accessible to screen reader users

## Assumptions

- The form fields are fixed for this template (Star Rating, Comments, NPS Score); field customisation is out of scope
- NPS Score follows the standard Net Promoter Score methodology (0-10 scale)
- Star Rating uses a 1-5 scale (industry standard for satisfaction ratings)
- Comments have no minimum length requirement; empty comments are acceptable
- Submissions are displayed in reverse chronological order (newest first)
- British English is used for all labels and messages
- The form is used internally or embedded; public sharing/embedding is out of scope for Phase 1
- NPS category labels (Detractor, Passive, Promoter) are optional display enhancements, not core requirements
