---
title: "DataFlow Technology Landscape Assessment"
document_id: "GP-DIS-004"
version: "1.0"
status: approved
date_created: "2025-06-09"
last_updated: "2025-06-14"
category: discovery
audience: internal
keywords: ["technology", "tools", "systems", "integration"]
related_documents: ["GP-DIS-002"]
owner: "Hodl McDougall"
---

# DataFlow Technology Landscape Assessment

## Current Tool Stack

### Core Business Systems
| System | Purpose | Users | Health |
|--------|---------|-------|--------|
| HubSpot | CRM & Marketing | 8 | Good |
| Notion | Internal docs | 35 | Underutilised |
| Slack | Communication | 35 | Good |
| Google Workspace | Email & Docs | 35 | Good |
| Xero | Accounting | 3 | Good |
| CharlieHR | HR/Payroll | 35 | Basic use |

### Engineering Systems
| System | Purpose | Users | Health |
|--------|---------|-------|--------|
| GitHub | Code repository | 8 | Good |
| Linear | Issue tracking | 8 | Good |
| AWS | Infrastructure | 8 | Good |
| DataDog | Monitoring | 8 | Good |

### Customer-Facing
| System | Purpose | Users | Health |
|--------|---------|-------|--------|
| Intercom | Support chat | 6 | Good |
| Calendly | Scheduling | 10 | Good |
| Loom | Video comms | 15 | Light use |

---

## System Integration Status

```
                    ┌─────────────┐
                    │   HubSpot   │
                    │    (CRM)    │
                    └──────┬──────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
              ▼            ▼            ▼
        ┌─────────┐  ┌─────────┐  ┌─────────┐
        │  Slack  │  │Intercom │  │ Calendly│
        └─────────┘  └─────────┘  └─────────┘

        No integration with:
        - Notion (docs disconnected)
        - Xero (manual invoice creation)
        - CharlieHR (no employee data sync)
```

**Key Gap**: No single source of truth for customer journey

---

## Tool Utilisation Assessment

### Notion (Biggest Opportunity)
- **Potential**: High (could be knowledge hub)
- **Current Use**: 30% of capability
- **Issues**:
  - No standard structure
  - Each team has own workspace
  - No cross-linking or databases
  - Search difficult due to chaos

**Recommendation**: Restructure as central knowledge base

### HubSpot
- **Potential**: High
- **Current Use**: 60% of capability
- **Issues**:
  - Sales using inconsistently
  - Marketing automation underused
  - Reporting basic

**Recommendation**: Training + process enforcement

### CharlieHR
- **Potential**: Medium
- **Current Use**: 20% of capability
- **Issues**:
  - Only used for payroll
  - Onboarding features unused
  - Performance review features unused

**Recommendation**: Activate onboarding workflows

---

## Data & Reporting Gaps

### What They Have
- Financial reports (Xero) - reliable
- Engineering metrics (GitHub/Linear) - good
- Basic sales pipeline (HubSpot) - okay

### What They're Missing
- Customer health scores
- Employee engagement data
- Process efficiency metrics
- Cross-functional KPIs

---

## Security & Compliance

### Current State
- Basic security practices
- No formal security policy
- GDPR compliance informal
- No security training

### Series B Requirements
- SOC 2 Type 2 (likely)
- Formal security policies
- Regular security training
- Incident response plan

**Gap**: Significant work needed pre-Series B

---

## Recommendations

### Quick Wins (Weeks 1-4)
1. Notion restructure with standard templates
2. HubSpot-to-Slack integration for handoffs
3. CharlieHR onboarding activation

### Medium Term (Weeks 5-12)
1. Customer health scoring in HubSpot
2. Knowledge base in Notion with search
3. Process documentation in Notion

### Pre-Series B (Months 4-6)
1. Security policy documentation
2. SOC 2 preparation assessment
3. Data governance framework

---

## Budget Considerations

### No Additional Cost
- Notion restructure (existing plan)
- HubSpot training (existing plan)
- CharlieHR activation (existing plan)

### Potential Additions
- SOC 2 audit: £15-25k
- Security training platform: £2-3k/year
- Process automation tool: £5-10k/year (if needed)
