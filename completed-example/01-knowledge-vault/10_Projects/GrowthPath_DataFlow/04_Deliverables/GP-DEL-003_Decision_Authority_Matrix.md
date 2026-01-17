---
title: "Decision Authority Matrix"
document_id: "GP-DEL-003"
version: "1.0"
status: approved
date_created: "2025-06-20"
last_updated: "2025-07-01"
category: deliverable
audience: client
keywords: ["decisions", "authority", "delegation", "governance"]
related_documents: ["GP-DIS-002", "GP-DIS-003"]
owner: "Hodl McDougall"
---

# Decision Authority Matrix

## DataFlow Analytics

**Purpose**: Define who can make what decisions without CEO involvement
**Objective**: Reduce decision bottleneck at CEO from 80% to 40%

---

## Decision Categories

### Level 1: Individual Authority
*Can be made by any team member in their role*

| Decision Type | Examples | Constraints |
|---------------|----------|-------------|
| Own work prioritisation | Daily task order | Within sprint goals |
| Meeting scheduling | 1:1s, team meetings | Standard working hours |
| Minor tool choices | Personal productivity | Must be approved tools |
| Small expenses | Coffee, supplies | Under £50 |

### Level 2: Team Lead Authority
*Can be made by team leads without escalation*

| Decision Type | Examples | Constraints |
|---------------|----------|-------------|
| Team process changes | Workflow tweaks | Within team scope |
| Resource allocation | Task assignments | Within team capacity |
| Sprint scope adjustments | Story additions/removals | Within capacity |
| Training requests | Courses, conferences | Within budget |
| Expenses | Equipment, software | Under £500 |

### Level 3: Department Head Authority
*Requires department head approval*

| Decision Type | Examples | Constraints |
|---------------|----------|-------------|
| Hiring decisions | New team members | Within headcount |
| Vendor selection | Tools, services | Under £5,000/year |
| Process changes | Cross-team impact | Document and communicate |
| Budget allocation | Within department | Within approved budget |
| Performance decisions | PIPs, promotions | HR consulted |
| Expenses | Projects, initiatives | Under £5,000 |

### Level 4: Executive Authority (COO/CEO)
*Requires executive approval*

| Decision Type | Examples | Constraints |
|---------------|----------|-------------|
| Strategic partnerships | Channel partners | Board informed |
| Major vendor contracts | Core systems | Over £5,000/year |
| Organisational changes | Structure, reporting | HR involved |
| Pricing changes | Product pricing | Finance reviewed |
| Major investments | New initiatives | Over £5,000 |
| Hiring exceptions | Above headcount | Business case required |

### Level 5: Board/CEO Authority
*Requires board or CEO-only approval*

| Decision Type | Examples | Constraints |
|---------------|----------|-------------|
| Fundraising | Investment rounds | Full board |
| M&A activity | Acquisitions | Full board |
| Executive hiring | C-suite roles | CEO + Board |
| Major pivots | Strategy changes | Full board |
| Large investments | Over £50,000 | CEO + Board informed |

---

## Functional Authority Matrix

### Engineering

| Decision | Engineer | Tech Lead | Head of Eng | COO | CEO |
|----------|----------|-----------|-------------|-----|-----|
| Code review approval | ✓ | ✓ | ✓ | | |
| Technical approach | | ✓ | ✓ | | |
| Architecture decisions | | C | ✓ | I | |
| Technology stack changes | | C | R | ✓ | I |
| Production deployments | | ✓ | I | | |
| Security exceptions | | | R | ✓ | I |

*✓ = Approver, R = Recommends, C = Consulted, I = Informed*

### Customer Success

| Decision | CS Rep | CS Lead | Head of CS | COO | CEO |
|----------|--------|---------|------------|-----|-----|
| Support response | ✓ | | | | |
| Escalation handling | | ✓ | I | | |
| Customer comp (<£500) | | ✓ | I | | |
| Customer comp (>£500) | | R | ✓ | I | |
| Contract exceptions | | | R | ✓ | I |
| Churn risk mitigation | | C | ✓ | I | |

### Sales

| Decision | Sales Rep | Sales Lead | COO | CEO |
|----------|-----------|------------|-----|-----|
| Meeting scheduling | ✓ | | | |
| Proposal content | ✓ | I | | |
| Discount (<10%) | ✓ | I | | |
| Discount (10-20%) | R | ✓ | I | |
| Discount (>20%) | R | R | ✓ | I |
| Contract terms | | R | ✓ | I |
| Strategic deals | | R | R | ✓ |

---

## Expense Authority

| Amount | Approver | Documentation |
|--------|----------|---------------|
| £0-50 | Self | Receipt |
| £51-500 | Team Lead | Receipt + reason |
| £501-2,000 | Department Head | Business case |
| £2,001-5,000 | COO | Business case + quotes |
| £5,001+ | CEO | Full proposal |

---

## Escalation Paths

### When to Escalate
- Decision outside your authority level
- Significant risk involved
- Cross-functional impact
- Precedent-setting decision
- Conflict between stakeholders
- Uncertainty about right approach

### How to Escalate
1. Document the decision needed
2. Provide options with pros/cons
3. Include your recommendation
4. Specify timeline for decision
5. Send to appropriate authority level

### Escalation Contacts
| Issue Type | Primary | Secondary |
|------------|---------|-----------|
| Technical | Tom Bradley | Marcus Chen |
| Customer | Jenny Park | Sarah Williams |
| Commercial | Sarah Williams | Marcus Chen |
| People | Sarah Williams | Marcus Chen |
| Financial | Sarah Williams | Marcus Chen |

---

## Implementation Guidelines

### Principles
1. **Default to action** - If in doubt about level, try to decide
2. **Document decisions** - Keep a record of significant decisions
3. **Communicate impact** - Inform affected parties
4. **Learn from mistakes** - Wrong decisions are okay, hiding them isn't

### Common Mistakes to Avoid
- Over-escalating routine decisions
- Under-escalating risky decisions
- Making decisions outside your scope
- Not documenting reasoning
- Not informing affected parties

---

## Review & Updates

This matrix will be reviewed:
- Quarterly by leadership team
- When new roles are created
- When significant issues arise
- As part of organisational changes

**Last Review**: July 2025
**Next Review**: October 2025
