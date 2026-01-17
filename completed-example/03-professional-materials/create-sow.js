const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
        Header, Footer, AlignmentType, LevelFormat, BorderStyle, WidthType,
        ShadingType, VerticalAlign, PageNumber, PageBreak, TabStopType, TabStopPosition } = require('docx');
const fs = require('fs');

// GrowthPath Brand Colors
const FOREST_GREEN = "2D5A3D";
const GOLD = "D4A84B";
const SLATE_GREY = "4A5568";
const WHITE = "FFFFFF";
const LIGHT_GREEN = "E8F0E8";

// Table styling
const tableBorder = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };
const noBorders = { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } };

// Helper: Header cell with forest green background
function headerCell(text, width) {
  return new TableCell({
    borders: cellBorders,
    width: { size: width, type: WidthType.DXA },
    shading: { fill: FOREST_GREEN, type: ShadingType.CLEAR },
    verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 80, after: 80 },
      children: [new TextRun({ text, bold: true, color: WHITE, font: "Arial", size: 22 })]
    })]
  });
}

// Helper: Data cell
function dataCell(text, width, alignment = AlignmentType.LEFT) {
  return new TableCell({
    borders: cellBorders,
    width: { size: width, type: WidthType.DXA },
    verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({
      alignment,
      spacing: { before: 60, after: 60 },
      children: [new TextRun({ text, font: "Arial", size: 22, color: SLATE_GREY })]
    })]
  });
}

// Helper: Section header with green text
function sectionHeader(text) {
  return new Paragraph({
    spacing: { before: 400, after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: FOREST_GREEN } },
    children: [new TextRun({ text, bold: true, color: FOREST_GREEN, font: "Arial", size: 28 })]
  });
}

// Helper: Subsection header
function subsectionHeader(text) {
  return new Paragraph({
    spacing: { before: 300, after: 150 },
    children: [new TextRun({ text, bold: true, color: FOREST_GREEN, font: "Arial", size: 24 })]
  });
}

// Helper: Body paragraph
function bodyText(text) {
  return new Paragraph({
    spacing: { after: 120 },
    children: [new TextRun({ text, font: "Arial", size: 22, color: SLATE_GREY })]
  });
}

// Helper: Label text (bold, smaller)
function labelText(text) {
  return new Paragraph({
    spacing: { before: 200, after: 100 },
    children: [new TextRun({ text, bold: true, color: FOREST_GREEN, font: "Arial", size: 22 })]
  });
}

// ============ COVER PAGE SECTION ============
const coverSection = {
  properties: {
    page: {
      margin: { top: 0, right: 0, bottom: 0, left: 0 }
    }
  },
  children: [
    // Gold accent bar at top
    new Table({
      columnWidths: [12240],
      rows: [new TableRow({
        height: { value: 400, rule: "exact" },
        children: [new TableCell({
          borders: noBorders,
          width: { size: 12240, type: WidthType.DXA },
          shading: { fill: GOLD, type: ShadingType.CLEAR },
          children: [new Paragraph({ children: [] })]
        })]
      })]
    }),
    // Forest green main cover area
    new Table({
      columnWidths: [12240],
      rows: [new TableRow({
        height: { value: 14000, rule: "exact" },
        children: [new TableCell({
          borders: noBorders,
          width: { size: 12240, type: WidthType.DXA },
          shading: { fill: FOREST_GREEN, type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.CENTER,
          children: [
            new Paragraph({ spacing: { before: 1500 }, children: [] }),
            // Main title
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { after: 200 },
              children: [new TextRun({ text: "DataFlow Operational", bold: true, color: WHITE, font: "Arial", size: 72 })]
            }),
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { after: 400 },
              children: [new TextRun({ text: "Excellence Programme", bold: true, color: WHITE, font: "Arial", size: 72 })]
            }),
            // Subtitle in gold
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { after: 1000 },
              children: [new TextRun({ text: "Statement of Work", color: GOLD, font: "Arial", size: 48 })]
            }),
            // Prepared for box
            new Table({
              columnWidths: [8000],
              rows: [new TableRow({
                children: [new TableCell({
                  borders: {
                    top: { style: BorderStyle.SINGLE, size: 8, color: GOLD },
                    bottom: { style: BorderStyle.SINGLE, size: 8, color: GOLD },
                    left: { style: BorderStyle.SINGLE, size: 8, color: GOLD },
                    right: { style: BorderStyle.SINGLE, size: 8, color: GOLD }
                  },
                  width: { size: 8000, type: WidthType.DXA },
                  shading: { fill: "1F4730", type: ShadingType.CLEAR },
                  margins: { top: 200, bottom: 200, left: 400, right: 400 },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      spacing: { after: 150 },
                      children: [new TextRun({ text: "PREPARED FOR", bold: true, color: GOLD, font: "Arial", size: 22 })]
                    }),
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      spacing: { after: 80 },
                      children: [new TextRun({ text: "DataFlow Analytics", bold: true, color: WHITE, font: "Arial", size: 32 })]
                    }),
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [new TextRun({ text: "Marcus Chen, Chief Operating Officer", color: WHITE, font: "Arial", size: 24 })]
                    })
                  ]
                })]
              })]
            }),
            // Spacer
            new Paragraph({ spacing: { before: 600 }, children: [] }),
            // Prepared by section
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { after: 100 },
              children: [new TextRun({ text: "PREPARED BY", bold: true, color: GOLD, font: "Arial", size: 20 })]
            }),
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { after: 60 },
              children: [new TextRun({ text: "GrowthPath Consulting", bold: true, color: WHITE, font: "Arial", size: 28 })]
            }),
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [new TextRun({ text: "Hodl McDougall, Principal Consultant", color: WHITE, font: "Arial", size: 22 })]
            }),
            // Spacer
            new Paragraph({ spacing: { before: 800 }, children: [] }),
            // Date and version
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { after: 80 },
              children: [new TextRun({ text: "January 2026", color: WHITE, font: "Arial", size: 22 })]
            }),
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [new TextRun({ text: "Version 1.0  |  Document ID: GP-SOW-001", color: GOLD, font: "Arial", size: 18 })]
            })
          ]
        })]
      })]
    })
  ]
};

// ============ CONTENT SECTION ============
const contentSection = {
  properties: {
    page: {
      margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
    }
  },
  headers: {
    default: new Header({
      children: [new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
        spacing: { after: 200 },
        border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: GOLD } },
        children: [
          new TextRun({ text: "DataFlow Programme - Statement of Work", color: SLATE_GREY, font: "Arial", size: 18 }),
          new TextRun({ text: "\tGrowthPath", bold: true, color: FOREST_GREEN, font: "Arial", size: 18 })
        ]
      })]
    })
  },
  footers: {
    default: new Footer({
      children: [new Paragraph({
        tabStops: [
          { type: TabStopType.CENTER, position: TabStopPosition.MAX / 2 },
          { type: TabStopType.RIGHT, position: TabStopPosition.MAX }
        ],
        border: { top: { style: BorderStyle.SINGLE, size: 6, color: GOLD } },
        spacing: { before: 200 },
        children: [
          new TextRun({ text: "Confidential", color: SLATE_GREY, font: "Arial", size: 18, italics: true }),
          new TextRun({ text: "\tPage " }),
          new TextRun({ children: [PageNumber.CURRENT], font: "Arial", size: 18, color: SLATE_GREY }),
          new TextRun({ text: "\tJanuary 2026", color: SLATE_GREY, font: "Arial", size: 18 })
        ]
      })]
    })
  },
  children: [
    // ============ 1. EXECUTIVE SUMMARY ============
    sectionHeader("1. Executive Summary"),
    bodyText("GrowthPath Consulting is pleased to present this Statement of Work for the DataFlow Operational Excellence Programme. This engagement will transform DataFlow Analytics' operational capabilities through a structured three-phase approach, delivering measurable improvements in efficiency, quality, and scalability."),
    bodyText("The programme addresses critical operational challenges identified during our discovery conversations, including fragmented processes, manual workflows, and limited visibility into performance metrics. Our proven methodology will establish sustainable operational foundations that support DataFlow's ambitious growth objectives."),

    // ============ 2. PROJECT GOALS ============
    sectionHeader("2. Project Goals"),
    bodyText("The following table outlines the primary objectives and success criteria for this engagement:"),
    new Paragraph({ spacing: { before: 200 }, children: [] }),
    new Table({
      columnWidths: [4680, 4680],
      rows: [
        new TableRow({ tableHeader: true, children: [headerCell("Goal", 4680), headerCell("Measure of Success", 4680)] }),
        new TableRow({ children: [dataCell("Streamline operational workflows", 4680), dataCell("40% reduction in process cycle time", 4680)] }),
        new TableRow({ children: [dataCell("Implement quality management framework", 4680), dataCell("95% first-pass quality rate achieved", 4680)] }),
        new TableRow({ children: [dataCell("Establish performance visibility", 4680), dataCell("Real-time dashboards for all key metrics", 4680)] }),
        new TableRow({ children: [dataCell("Build internal capability", 4680), dataCell("Team certified in new processes", 4680)] }),
        new TableRow({ children: [dataCell("Enable scalable growth", 4680), dataCell("Infrastructure supports 3x volume", 4680)] })
      ]
    }),

    // ============ 3. INVESTMENT SUMMARY ============
    sectionHeader("3. Investment Summary"),
    bodyText("The total investment for this programme is structured across three phases:"),
    new Paragraph({ spacing: { before: 200 }, children: [] }),
    new Table({
      columnWidths: [6240, 3120],
      rows: [
        new TableRow({ tableHeader: true, children: [headerCell("Phase", 6240), headerCell("Investment", 3120)] }),
        new TableRow({ children: [dataCell("Phase 1: Discovery & Assessment", 6240), dataCell("£12,000", 3120, AlignmentType.RIGHT)] }),
        new TableRow({ children: [dataCell("Phase 2: Design & Implementation", 6240), dataCell("£18,000", 3120, AlignmentType.RIGHT)] }),
        new TableRow({ children: [dataCell("Phase 3: Embedding & Optimisation", 6240), dataCell("£15,000", 3120, AlignmentType.RIGHT)] }),
        new TableRow({ children: [
          new TableCell({
            borders: cellBorders,
            width: { size: 6240, type: WidthType.DXA },
            shading: { fill: LIGHT_GREEN, type: ShadingType.CLEAR },
            children: [new Paragraph({
              spacing: { before: 60, after: 60 },
              children: [new TextRun({ text: "Total Programme Investment", bold: true, font: "Arial", size: 22, color: FOREST_GREEN })]
            })]
          }),
          new TableCell({
            borders: cellBorders,
            width: { size: 3120, type: WidthType.DXA },
            shading: { fill: LIGHT_GREEN, type: ShadingType.CLEAR },
            children: [new Paragraph({
              alignment: AlignmentType.RIGHT,
              spacing: { before: 60, after: 60 },
              children: [new TextRun({ text: "£45,000", bold: true, font: "Arial", size: 22, color: FOREST_GREEN })]
            })]
          })
        ]})
      ]
    }),

    // ============ 4. SCOPE OF WORK ============
    new Paragraph({ children: [new PageBreak()] }),
    sectionHeader("4. Scope of Work"),

    // Phase 1
    subsectionHeader("4.1 Phase 1: Discovery & Assessment (Weeks 1-3)"),
    bodyText("A comprehensive assessment of current operations to establish baseline metrics and identify improvement opportunities."),

    labelText("Nominated Individuals"),
    new Table({
      columnWidths: [3120, 3120, 3120],
      rows: [
        new TableRow({ tableHeader: true, children: [headerCell("Role", 3120), headerCell("GrowthPath", 3120), headerCell("DataFlow", 3120)] }),
        new TableRow({ children: [dataCell("Project Lead", 3120), dataCell("Hodl McDougall", 3120), dataCell("Marcus Chen", 3120)] }),
        new TableRow({ children: [dataCell("Operations Analyst", 3120), dataCell("Sarah Williams", 3120), dataCell("James Park", 3120)] })
      ]
    }),

    labelText("Activities"),
    new Table({
      columnWidths: [9360],
      rows: [
        new TableRow({ tableHeader: true, children: [headerCell("Activity Description", 9360)] }),
        new TableRow({ children: [dataCell("Conduct stakeholder interviews across all operational functions", 9360)] }),
        new TableRow({ children: [dataCell("Document current-state process maps for core workflows", 9360)] }),
        new TableRow({ children: [dataCell("Analyse historical performance data and identify patterns", 9360)] }),
        new TableRow({ children: [dataCell("Benchmark against industry standards and best practices", 9360)] }),
        new TableRow({ children: [dataCell("Identify quick wins and prioritise improvement opportunities", 9360)] })
      ]
    }),

    labelText("Deliverables"),
    new Table({
      columnWidths: [9360],
      rows: [
        new TableRow({ tableHeader: true, children: [headerCell("Deliverable", 9360)] }),
        new TableRow({ children: [dataCell("Current State Assessment Report", 9360)] }),
        new TableRow({ children: [dataCell("Process Maps (As-Is) for 8 core workflows", 9360)] }),
        new TableRow({ children: [dataCell("Baseline Metrics Dashboard", 9360)] }),
        new TableRow({ children: [dataCell("Opportunity Prioritisation Matrix", 9360)] }),
        new TableRow({ children: [dataCell("Phase 2 Detailed Work Plan", 9360)] })
      ]
    }),

    // Phase 2
    new Paragraph({ children: [new PageBreak()] }),
    subsectionHeader("4.2 Phase 2: Design & Implementation (Weeks 4-9)"),
    bodyText("Design and implement improved processes, systems, and frameworks based on discovery findings."),

    labelText("Nominated Individuals"),
    new Table({
      columnWidths: [3120, 3120, 3120],
      rows: [
        new TableRow({ tableHeader: true, children: [headerCell("Role", 3120), headerCell("GrowthPath", 3120), headerCell("DataFlow", 3120)] }),
        new TableRow({ children: [dataCell("Project Lead", 3120), dataCell("Hodl McDougall", 3120), dataCell("Marcus Chen", 3120)] }),
        new TableRow({ children: [dataCell("Process Designer", 3120), dataCell("Michael Torres", 3120), dataCell("Emily Watson", 3120)] }),
        new TableRow({ children: [dataCell("Systems Analyst", 3120), dataCell("Jennifer Lee", 3120), dataCell("David Kim", 3120)] })
      ]
    }),

    labelText("Activities"),
    new Table({
      columnWidths: [9360],
      rows: [
        new TableRow({ tableHeader: true, children: [headerCell("Activity Description", 9360)] }),
        new TableRow({ children: [dataCell("Design future-state processes with stakeholder input", 9360)] }),
        new TableRow({ children: [dataCell("Configure workflow automation tools and integrations", 9360)] }),
        new TableRow({ children: [dataCell("Develop quality management framework and controls", 9360)] }),
        new TableRow({ children: [dataCell("Build real-time performance dashboards", 9360)] }),
        new TableRow({ children: [dataCell("Create standard operating procedures and documentation", 9360)] }),
        new TableRow({ children: [dataCell("Conduct pilot testing with selected workflows", 9360)] })
      ]
    }),

    labelText("Deliverables"),
    new Table({
      columnWidths: [9360],
      rows: [
        new TableRow({ tableHeader: true, children: [headerCell("Deliverable", 9360)] }),
        new TableRow({ children: [dataCell("Future State Process Maps (To-Be)", 9360)] }),
        new TableRow({ children: [dataCell("Configured Workflow Automation System", 9360)] }),
        new TableRow({ children: [dataCell("Quality Management Framework Document", 9360)] }),
        new TableRow({ children: [dataCell("Performance Dashboard Suite", 9360)] }),
        new TableRow({ children: [dataCell("Standard Operating Procedures Manual", 9360)] }),
        new TableRow({ children: [dataCell("Pilot Test Results and Refinements Report", 9360)] })
      ]
    }),

    // Phase 3
    new Paragraph({ children: [new PageBreak()] }),
    subsectionHeader("4.3 Phase 3: Embedding & Optimisation (Weeks 10-14)"),
    bodyText("Roll out improvements organisation-wide, train staff, and establish continuous improvement mechanisms."),

    labelText("Nominated Individuals"),
    new Table({
      columnWidths: [3120, 3120, 3120],
      rows: [
        new TableRow({ tableHeader: true, children: [headerCell("Role", 3120), headerCell("GrowthPath", 3120), headerCell("DataFlow", 3120)] }),
        new TableRow({ children: [dataCell("Project Lead", 3120), dataCell("Hodl McDougall", 3120), dataCell("Marcus Chen", 3120)] }),
        new TableRow({ children: [dataCell("Training Lead", 3120), dataCell("Rachel Green", 3120), dataCell("Lisa Chang", 3120)] }),
        new TableRow({ children: [dataCell("Change Manager", 3120), dataCell("Andrew Mitchell", 3120), dataCell("Tom Richards", 3120)] })
      ]
    }),

    labelText("Activities"),
    new Table({
      columnWidths: [9360],
      rows: [
        new TableRow({ tableHeader: true, children: [headerCell("Activity Description", 9360)] }),
        new TableRow({ children: [dataCell("Execute phased rollout across all operational teams", 9360)] }),
        new TableRow({ children: [dataCell("Deliver comprehensive training programme for all staff", 9360)] }),
        new TableRow({ children: [dataCell("Establish governance structures and escalation paths", 9360)] }),
        new TableRow({ children: [dataCell("Implement continuous improvement feedback loops", 9360)] }),
        new TableRow({ children: [dataCell("Monitor adoption metrics and address resistance", 9360)] }),
        new TableRow({ children: [dataCell("Conduct post-implementation review and knowledge transfer", 9360)] })
      ]
    }),

    labelText("Deliverables"),
    new Table({
      columnWidths: [9360],
      rows: [
        new TableRow({ tableHeader: true, children: [headerCell("Deliverable", 9360)] }),
        new TableRow({ children: [dataCell("Training Materials and Certification Programme", 9360)] }),
        new TableRow({ children: [dataCell("Governance Framework and RACI Matrix", 9360)] }),
        new TableRow({ children: [dataCell("Continuous Improvement Playbook", 9360)] }),
        new TableRow({ children: [dataCell("Adoption Scorecard and Progress Reports", 9360)] }),
        new TableRow({ children: [dataCell("Final Programme Report with ROI Analysis", 9360)] }),
        new TableRow({ children: [dataCell("Knowledge Transfer Documentation", 9360)] })
      ]
    }),

    // ============ 5. REQUIREMENTS FROM DATAFLOW ============
    new Paragraph({ children: [new PageBreak()] }),
    sectionHeader("5. Requirements from DataFlow"),
    bodyText("To ensure programme success, DataFlow Analytics commits to providing the following resources and support:"),

    labelText("Resource Commitments"),
    new Table({
      columnWidths: [4680, 4680],
      rows: [
        new TableRow({ tableHeader: true, children: [headerCell("Resource", 4680), headerCell("Commitment", 4680)] }),
        new TableRow({ children: [dataCell("Executive Sponsor (Marcus Chen)", 4680), dataCell("4 hours per week availability", 4680)] }),
        new TableRow({ children: [dataCell("Project Coordinator", 4680), dataCell("Dedicated resource, 20 hours per week", 4680)] }),
        new TableRow({ children: [dataCell("Subject Matter Experts", 4680), dataCell("Available for workshops and interviews", 4680)] }),
        new TableRow({ children: [dataCell("Training Participants", 4680), dataCell("Release for scheduled training sessions", 4680)] })
      ]
    }),

    labelText("Technical Requirements"),
    new Table({
      columnWidths: [9360],
      rows: [
        new TableRow({ tableHeader: true, children: [headerCell("Requirement", 9360)] }),
        new TableRow({ children: [dataCell("Access to existing systems and documentation", 9360)] }),
        new TableRow({ children: [dataCell("Dedicated meeting room for on-site workshops", 9360)] }),
        new TableRow({ children: [dataCell("IT support for system configuration and testing", 9360)] }),
        new TableRow({ children: [dataCell("Access to historical data for baseline analysis", 9360)] }),
        new TableRow({ children: [dataCell("Test environment for pilot implementations", 9360)] })
      ]
    }),

    // ============ 6. TIMELINE & MILESTONES ============
    sectionHeader("6. Timeline & Milestones"),
    bodyText("The programme follows a 14-week timeline with defined milestones for progress tracking:"),
    new Paragraph({ spacing: { before: 200 }, children: [] }),
    new Table({
      columnWidths: [1800, 4680, 2880],
      rows: [
        new TableRow({ tableHeader: true, children: [headerCell("Week", 1800), headerCell("Milestone", 4680), headerCell("Date", 2880)] }),
        new TableRow({ children: [dataCell("0", 1800, AlignmentType.CENTER), dataCell("Project Kick-off", 4680), dataCell("13 January 2026", 2880)] }),
        new TableRow({ children: [dataCell("3", 1800, AlignmentType.CENTER), dataCell("Discovery Complete / Phase 1 Sign-off", 4680), dataCell("31 January 2026", 2880)] }),
        new TableRow({ children: [dataCell("6", 1800, AlignmentType.CENTER), dataCell("Design Complete / Pilot Ready", 4680), dataCell("21 February 2026", 2880)] }),
        new TableRow({ children: [dataCell("9", 1800, AlignmentType.CENTER), dataCell("Implementation Complete / Phase 2 Sign-off", 4680), dataCell("14 March 2026", 2880)] }),
        new TableRow({ children: [dataCell("12", 1800, AlignmentType.CENTER), dataCell("Training Complete / Full Rollout", 4680), dataCell("4 April 2026", 2880)] }),
        new TableRow({ children: [dataCell("14", 1800, AlignmentType.CENTER), dataCell("Programme Complete / Final Sign-off", 4680), dataCell("18 April 2026", 2880)] })
      ]
    }),

    // ============ 7. RISKS & MITIGATIONS ============
    new Paragraph({ children: [new PageBreak()] }),
    sectionHeader("7. Risks & Mitigations"),
    bodyText("The following risks have been identified along with mitigation strategies:"),
    new Paragraph({ spacing: { before: 200 }, children: [] }),
    new Table({
      columnWidths: [3120, 2400, 3840],
      rows: [
        new TableRow({ tableHeader: true, children: [headerCell("Risk", 3120), headerCell("Impact", 2400), headerCell("Mitigation", 3840)] }),
        new TableRow({ children: [dataCell("Resource availability constraints", 3120), dataCell("High", 2400, AlignmentType.CENTER), dataCell("Early scheduling, backup resources identified", 3840)] }),
        new TableRow({ children: [dataCell("Change resistance from staff", 3120), dataCell("Medium", 2400, AlignmentType.CENTER), dataCell("Comprehensive change management programme", 3840)] }),
        new TableRow({ children: [dataCell("Technical integration challenges", 3120), dataCell("Medium", 2400, AlignmentType.CENTER), dataCell("Early technical assessment, phased approach", 3840)] }),
        new TableRow({ children: [dataCell("Scope creep", 3120), dataCell("Medium", 2400, AlignmentType.CENTER), dataCell("Formal change control process", 3840)] }),
        new TableRow({ children: [dataCell("Data quality issues", 3120), dataCell("Low", 2400, AlignmentType.CENTER), dataCell("Data validation during discovery phase", 3840)] })
      ]
    }),

    // ============ 8. ASSUMPTIONS ============
    sectionHeader("8. Assumptions"),
    bodyText("This Statement of Work is based on the following assumptions:"),
    new Paragraph({ spacing: { before: 200 }, children: [] }),
    new Table({
      columnWidths: [9360],
      rows: [
        new TableRow({ tableHeader: true, children: [headerCell("Assumption", 9360)] }),
        new TableRow({ children: [dataCell("DataFlow will provide timely access to required personnel and systems", 9360)] }),
        new TableRow({ children: [dataCell("Existing system documentation is available and reasonably accurate", 9360)] }),
        new TableRow({ children: [dataCell("No major organisational changes planned during programme duration", 9360)] }),
        new TableRow({ children: [dataCell("Budget for required software licences is available (estimated £5,000)", 9360)] }),
        new TableRow({ children: [dataCell("Decision-making authority rests with the Steering Committee", 9360)] }),
        new TableRow({ children: [dataCell("Weekly status meetings will be attended by key stakeholders", 9360)] }),
        new TableRow({ children: [dataCell("Change requests will follow the agreed change control process", 9360)] })
      ]
    }),

    // ============ 9. ACCEPTANCE ============
    new Paragraph({ children: [new PageBreak()] }),
    sectionHeader("9. Acceptance"),
    bodyText("By signing below, both parties agree to the terms, scope, and conditions outlined in this Statement of Work. This document, together with the Master Services Agreement, constitutes the full agreement between the parties for the DataFlow Operational Excellence Programme."),

    new Paragraph({ spacing: { before: 600 }, children: [] }),

    // DataFlow signature block
    new Paragraph({
      spacing: { after: 100 },
      children: [new TextRun({ text: "For DataFlow Analytics:", bold: true, color: FOREST_GREEN, font: "Arial", size: 24 })]
    }),
    new Paragraph({ spacing: { before: 400 }, children: [] }),
    new Paragraph({
      children: [new TextRun({ text: "_____________________________________________", font: "Arial", size: 22 })]
    }),
    new Paragraph({
      spacing: { after: 80 },
      children: [new TextRun({ text: "Marcus Chen, Chief Operating Officer", font: "Arial", size: 22, color: SLATE_GREY })]
    }),
    new Paragraph({ spacing: { before: 200 }, children: [] }),
    new Paragraph({
      children: [new TextRun({ text: "Date: _______________________", font: "Arial", size: 22, color: SLATE_GREY })]
    }),

    new Paragraph({ spacing: { before: 600 }, children: [] }),

    // GrowthPath signature block
    new Paragraph({
      spacing: { after: 100 },
      children: [new TextRun({ text: "For GrowthPath Consulting:", bold: true, color: FOREST_GREEN, font: "Arial", size: 24 })]
    }),
    new Paragraph({ spacing: { before: 400 }, children: [] }),
    new Paragraph({
      children: [new TextRun({ text: "_____________________________________________", font: "Arial", size: 22 })]
    }),
    new Paragraph({
      spacing: { after: 80 },
      children: [new TextRun({ text: "Hodl McDougall, Principal Consultant", font: "Arial", size: 22, color: SLATE_GREY })]
    }),
    new Paragraph({ spacing: { before: 200 }, children: [] }),
    new Paragraph({
      children: [new TextRun({ text: "Date: _______________________", font: "Arial", size: 22, color: SLATE_GREY })]
    }),

    // End of document marker
    new Paragraph({ spacing: { before: 800 }, children: [] }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: "--- End of Document ---", italics: true, color: SLATE_GREY, font: "Arial", size: 20 })]
    })
  ]
};

// Create the document
const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: "Arial", size: 22 }
      }
    }
  },
  sections: [coverSection, contentSection]
});

// Save the document
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("/Users/johngordon/work/courses/completed-example/03-professional-materials/statement-of-work.docx", buffer);
  console.log("Statement of Work created successfully!");
}).catch(err => {
  console.error("Error creating document:", err);
});
