---
title: "GrowthPath Consulting Data Model"
document_id: "GP-SYS-001"
version: "1.0"
status: approved
date_created: "2026-01-11"
last_updated: "2026-01-11"
category: system
audience: internal
pii_reviewed: true
keywords: ["data-model", "schema", "entities", "yaml", "growthpath"]
---

# GrowthPath Consulting Data Model

Comprehensive data model for the GrowthPath Consulting knowledge vault, supporting client engagements, methodology documentation, and deliverable generation.

---

## 1. Base Entity: Knowledge Base Document

All markdown files inherit these fields in YAML frontmatter.

### Required Fields

| Field | Type | Description |
|-------|------|-------------|
| `title` | string | Human-readable document title |
| `document_id` | string | Unique identifier (pattern: `GP-{TYPE}-{NNN}`) |
| `version` | string | Semantic version (e.g., "1.0") |
| `status` | enum | `draft` \| `review` \| `approved` \| `archived` |
| `date_created` | date | ISO 8601 format (YYYY-MM-DD) |
| `last_updated` | date | ISO 8601 format (YYYY-MM-DD) |
| `category` | enum | Document type classification |
| `audience` | enum | `internal` \| `client` \| `prospect` |
| `pii_reviewed` | boolean | PII compliance check completed |
| `keywords` | array | Search/filter tags |

### Optional Fields

| Field | Type | Description |
|-------|------|-------------|
| `related_documents` | array | Document IDs of related content |
| `owner` | string | Document owner name |
| `client` | string | Client organisation name |
| `engagement_id` | string | Unique engagement reference |

### Category Values

| Category | Folder | Description |
|----------|--------|-------------|
| `brand` | `00_Brand/` | Brand guidelines & visual identity |
| `discovery` | `01_Discovery/` | Client research & analysis |
| `proposal` | `02_Proposals/` | SOWs, bids, commercial terms |
| `backlog` | `03_Product_Backlog/` | Work items & user stories |
| `prd` | `04_PRDs/` | Product/project requirements |
| `stakeholder` | `05_Stakeholders/` | Stakeholder profiles & maps |
| `reference` | `06_Reference/` | Transcripts, emails, notes |
| `methodology` | `07_Methodology/` | Frameworks & approaches |
| `template` | `08_Templates/` | Reusable document templates |

### Status Transitions

```
draft ──────► review ──────► approved ──────► archived
  ▲              │                               │
  │              │                               │
  └──────────────┴───────────────────────────────┘
              (can revert to draft for edits)
```

**Constraint**: Cannot reach `approved` until `pii_reviewed: true`

---

## 2. Document ID Registry

| Prefix | Category | Folder | Description |
|--------|----------|--------|-------------|
| GP-BRD | Brand | `00_Brand/` | Brand guidelines & assets |
| GP-DIS | Discovery | `01_Discovery/` | Research & analysis |
| GP-PRO | Proposal | `02_Proposals/` | SOWs, bids, quotes |
| GP-BKL | Backlog | `03_Product_Backlog/` | Backlog documentation |
| GP-EPC | Epic | `03_Product_Backlog/epics/` | Epic summaries |
| GP-PRD | PRD | `04_PRDs/` | Product Requirements Documents |
| GP-STK | Stakeholder | `05_Stakeholders/` | Stakeholder profiles |
| GP-REF | Reference | `06_Reference/` | Transcripts, emails |
| GP-MTH | Methodology | `07_Methodology/` | Frameworks & approaches |
| GP-TPL | Template | `08_Templates/` | Reusable templates |

---

## 3. Relationship Diagram

```
                            ┌─────────────────┐
                            │     Brand       │
                            │   (00_Brand)    │
                            └────────┬────────┘
                                     │ styles all docs
                                     ▼
┌─────────────────┐              ┌─────────────────┐
│   Methodology   │──────────────│   Templates     │
│ (07_Methodology)│   informs    │ (08_Templates)  │
└────────┬────────┘              └────────┬────────┘
         │                                │
         │ guides                         │ structures
         ▼                                ▼
┌─────────────────┐   informs    ┌─────────────────┐   documents    ┌─────────────────┐
│   Discovery     │─────────────►│    Proposal     │───────────────►│      PRD        │
│ (01_Discovery)  │              │ (02_Proposals)  │                │   (04_PRDs)     │
└────────┬────────┘              └────────┬────────┘                └────────┬────────┘
         │                                │                                  │
         │ identifies                     │ defines scope                    │ breaks down
         ▼                                ▼                                  ▼
┌─────────────────┐   influences ┌─────────────────┐   contains     ┌─────────────────┐
│  Stakeholder    │─────────────►│      Epic       │◄──────────────►│   User Story    │
│(05_Stakeholders)│              │ (03_Backlog/    │                │  (03_Backlog)   │
└─────────────────┘              │   epics/)       │                └─────────────────┘
                                 └─────────────────┘
```

---

## 4. Extended Metadata Schemas

### Proposal Metadata

Additional fields for `02_Proposals/` documents:

```yaml
proposal_id: "dataflow-sow"
client: "DataFlow Ltd"
value: 45000
currency: "GBP"
proposal_status: draft | submitted | negotiating | accepted | declined
timeline_start: "2026-02-01"
timeline_end: "2026-07-31"
phases:
  - name: "Phase Name"
    duration: "X weeks"
    value: 0000
```

### Epic Metadata

Additional fields for `03_Product_Backlog/epics/` documents:

```yaml
epic_id: "operational-excellence"
epic_prefix: "OE"
story_count: 12
must_count: 6
should_count: 4
could_count: 2
phase_1_stories: ["OE-001", "OE-002"]
phase_2_stories: ["OE-003", "OE-004"]
```

### Stakeholder Metadata

Additional fields for `05_Stakeholders/` documents:

```yaml
organisation: "DataFlow Ltd"
stakeholder_count: 6
champion_count: 2
engagement_level: high | medium | low
decision_timeline: "Q1 2026"
```

### PRD Metadata

Additional fields for `04_PRDs/` documents:

```yaml
prd_id: "process-documentation"
epic_ref: "GP-EPC-001"
stories_included: ["OE-001", "OE-002", "OE-003"]
target_users:
  - operations-team
  - leadership
investment_range: "£X,000 - £Y,000"
timeline_estimate: "X-Y weeks"
dependencies:
  - "Dependency 1"
  - "Dependency 2"
```

---

## 5. Client Entity: DataFlow Ltd

### Organisation Profile

| Field | Value |
|-------|-------|
| **Legal Name** | DataFlow Ltd |
| **Trading As** | DataFlow |
| **Location** | Glasgow, Scotland |
| **Industry** | Technology / SaaS |
| **Company Stage** | Series A Complete |
| **Employee Count** | 35 |
| **ARR** | £1.8M |
| **Founded** | 2021 |

### Key Challenges

1. Operational chaos hindering scale-readiness
2. No documented processes or procedures
3. 12-week onboarding for new hires
4. Critical knowledge locked in founders' heads
5. Preparing for Series B due diligence

### Engagement Summary

| Field | Value |
|-------|-------|
| **Engagement ID** | GP-ENG-2026-001 |
| **Engagement Type** | Operational Excellence Programme |
| **Total Value** | £45,000 |
| **Duration** | 6 months |
| **Start Date** | February 2026 |
| **End Date** | July 2026 |

---

## 6. Consultant Entity: GrowthPath Consulting

### Organisation Profile

| Field | Value |
|-------|-------|
| **Legal Name** | GrowthPath Consulting Ltd |
| **Trading As** | GrowthPath |
| **Location** | Edinburgh, Scotland |
| **Specialisation** | SME Operational Excellence |
| **Founded** | 2019 |
| **Team Size** | 8 |

### Leadership Team

| Name | Role | Email |
|------|------|-------|
| Hodl McDougall | Founder & Managing Director | hodl@growthpath.scot |
| Isla Murray | Marketing Director | isla@growthpath.scot |

### Brand Identity

| Element | Value |
|---------|-------|
| **Primary Colour** | Forest Green #2D5A3D |
| **Accent Colour** | Gold #D4A84B |
| **Neutral Colour** | Slate Grey #4A5568 |
| **Primary Font** | Montserrat |
| **Body Font** | Open Sans |

---

## 7. Validation Rules

### Document ID Format

Pattern: `GP-{TYPE}-{NNN}`

- `GP`: Organisation prefix (GrowthPath)
- `TYPE`: 3-letter category code
- `NNN`: Zero-padded sequence number (001-999)

### Cross-Reference Validation

- All `related_documents` entries must be valid document IDs
- All `epic_ref` entries must point to existing epic documents
- All `stories_included` entries must exist in the master backlog

### Status Validation

- Documents with `audience: client` cannot be `status: draft`
- Documents with `pii_reviewed: false` cannot be `status: approved`
- Archived documents cannot have active cross-references

---

## 8. Usage Guidelines

### Creating New Documents

1. Select appropriate category and folder
2. Generate next available document ID
3. Copy relevant template from `08_Templates/`
4. Complete all required frontmatter fields
5. Draft content following brand guidelines
6. Submit for review when ready

### Updating Existing Documents

1. Change `status` to `draft` if currently approved
2. Update `last_updated` date
3. Increment `version` number
4. Make content changes
5. Re-validate `pii_reviewed` if scope changed
6. Return to review/approval workflow

### Archiving Documents

1. Ensure no active cross-references
2. Update status to `archived`
3. Add archival note in document body
4. Move to archive subfolder if applicable
