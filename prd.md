# GrowthForms Product Requirements Document

**Version:** 1.0
**Author:** Hodl McDougall, CEO
**Date:** January 2026
**Status:** Active

---

## 1. Overview

GrowthForms is a TypeForm-style form builder that allows GrowthPath Consulting to create and manage customer forms without recurring subscription costs.

## 2. Problem Statement

GrowthPath Consulting currently pays £300/year for TypeForm to:
- Capture customer details for lead generation (Flora McCombie, Customer Success)
- Collect customer feedback for service improvement (Angus Chalmers, Operations)

This cost is unnecessary given the team's Claude Code skills.

## 3. Solution

Build a custom form builder with:
- Form creation and management
- Multiple form types (customer details, feedback, surveys)
- Local storage persistence (Phase 1)
- Database persistence (Phase 2 - Week 3)

## 4. User Personas

### Flora McCombie (Customer Success)
- **Needs:** Lead capture form with name, email, phone, company
- **Goal:** Capture potential client information from website visitors
- **Success metric:** Form submissions saved and accessible

### Angus Chalmers (Operations)
- **Needs:** Feedback form with ratings, comments, NPS score
- **Goal:** Measure customer satisfaction after project delivery
- **Success metric:** Actionable feedback data collected

## 5. Functional Requirements

### 5.1 Form Management
- Create new forms with custom fields
- View list of all forms in sidebar
- Switch between forms easily
- Delete forms (with confirmation)

### 5.2 Form Types

#### Customer Details Form

| Field | Type | Required |
|-------|------|----------|
| Full Name | Text | Yes |
| Email Address | Email | Yes |
| Phone Number | Tel | No |
| Company Name | Text | No |

#### Feedback Form

| Field | Type | Required |
|-------|------|----------|
| Star Rating | 1-5 Stars | Yes |
| Comments | Textarea | No |
| NPS Score | 0-10 Scale | Yes |

### 5.3 Data Persistence
- All form definitions stored in localStorage
- All form responses stored in localStorage
- Data persists across browser sessions

### 5.4 User Interface
- Clean, modern design using ShadCN components
- Responsive layout (desktop-first)
- Accessible (keyboard navigation, screen reader support)

## 6. Technical Requirements

| Technology | Purpose |
|------------|---------|
| React 18+ | UI framework |
| Vite | Build tool and dev server |
| TypeScript | Type safety |
| ShadCN/UI | Component library |
| localStorage | Data persistence |

## 7. Out of Scope (Phase 1)

- User authentication
- Database storage (Supabase - Week 3)
- Form sharing/embedding
- Response analytics
- Email notifications

## 8. Success Criteria

- [ ] All 4 user stories implemented
- [ ] Forms persist in localStorage
- [ ] Clean, accessible UI using ShadCN
- [ ] British English throughout
- [ ] No TypeScript errors
- [ ] Builds successfully

## 9. User Stories

### Story 1: Infrastructure Setup
> As a developer, I want a working React app with ShadCN components and localStorage persistence so I can build forms on top of it.

### Story 2: Navigation System
> As a user, I want to see all my forms in a sidebar dropdown so I can switch between them easily.

### Story 3: Customer Details Form
> As Flora (Customer Success), I want to create a customer details form that collects name, email, phone, and company information so I can capture leads for GrowthPath.

### Story 4: Feedback Form
> As Angus (Operations), I want to create a feedback form with star rating, comments, and NPS score so I can measure customer satisfaction with GrowthPath's services.

## 10. Timeline

| Date | Milestone |
|------|-----------|
| 17th Jan 2026 | Workshop: Cycles 1-4 complete |
| 24th Jan 2026 | Week 3: Database integration |
| 31st Jan 2026 | Week 4: CRM builds on this |

## 11. References

- Workshop page: https://coengineers.ai/livestreams/growthforms/
- GitHub Issues: https://github.com/highlandhodl/coengineers-course/issues
- YouTube livestream: Saturday 17th Jan 2026, 10am UK
