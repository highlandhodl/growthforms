# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

GrowthForms is a TypeForm-style form builder for GrowthPath Consulting (UK-based). It replaces a £300/year TypeForm subscription with a custom React application.

**Current Status**: Pre-implementation (project scaffolding and specifications only)

## Technology Stack

| Technology | Purpose |
|------------|---------|
| React 18+ | UI framework |
| Vite | Build tool and dev server |
| TypeScript | Type safety |
| ShadCN/UI | Component library |
| localStorage | Data persistence (Phase 1) |

## Commands

Once the project is scaffolded:

```bash
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Production build (run before committing)
npm run lint         # Run linter
```

## Constitution Requirements

These principles are mandatory for all code in this repository:

### British English
- Use British spellings: colour, behaviour, centre, organisation, catalogue, licence (noun)
- Use British date format: DD/MM/YYYY or "17th January 2026"
- Use British terminology: postcode (not zip code), mobile (not cell phone)

### No Em-Dashes
- Never use em-dashes (—) anywhere in code, comments, or documentation
- Use commas, colons, semicolons, or parentheses instead
- En-dashes (–) are acceptable for ranges only (e.g., "pages 10–15")

### Vertical Slice Development
- Implement features as complete vertical slices (UI to data persistence)
- Each user story must be independently testable and deployable
- No horizontal layer implementation (e.g., "build all models first")

### Simplicity First
- Favour the simplest solution that meets requirements
- No premature abstraction or over-engineering
- localStorage is acceptable for Phase 1
- YAGNI principle applies

### Type Safety
- No TypeScript errors in the codebase
- Avoid `any` except where truly necessary
- Run `npm run build` before committing

## Specification Workflow

This project uses the Speckit workflow via custom Claude commands in `.claude/commands/`:

- `/speckit.constitution` - Create or update project constitution
- `/speckit.specify` - Create feature specifications
- `/speckit.plan` - Generate implementation plans
- `/speckit.tasks` - Generate actionable task lists
- `/speckit.implement` - Execute implementation

Specifications live in `.specify/` with templates in `.specify/templates/`.

## Requirements Source

Feature specifications are sourced from GitHub:

- **PRD**: [GitHub Issue #1](https://github.com/highlandhodl/coengineers-course/issues/1) contains the master product requirements
- **User Stories**: Each specification maps to a GitHub issue (e.g., Issue #2 for Infrastructure Setup)
- **Workflow**: Run `/speckit.specify` with the GitHub issue URL to create a feature specification

## Key Files

- `prd.md` - Product requirements document with user stories
- `.specify/memory/constitution.md` - Project principles and standards
- `completed-example/` - Reference implementation from CoEngineers course (not the main codebase)

## Active Technologies
- TypeScript 5.x, Node.js 18+ + React 18+, Vite, ShadCN/UI, Tailwind CSS (001-infrastructure-setup)
- localStorage (browser) (001-infrastructure-setup)
- TypeScript 5.x, React 18+ + Vite, ShadCN/UI, Tailwind CSS, Lucide React (icons) (004-feedback-form)
- localStorage (existing `storage.ts` module) (004-feedback-form)
- TypeScript 5.x, React 18+, Node.js 18+ + React, Vite, ShadCN/UI, Tailwind CSS, Lucide React (icons) (005-production-readiness)

## Recent Changes
- 001-infrastructure-setup: Added TypeScript 5.x, Node.js 18+ + React 18+, Vite, ShadCN/UI, Tailwind CSS
