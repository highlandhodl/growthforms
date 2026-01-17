# GrowthForms

A TypeForm-style form builder for GrowthPath Consulting. Built with React, TypeScript, and Vite.

## Features

- **Form Templates**: Create forms from pre-built templates (Customer Details, Feedback)
- **Multiple Field Types**: Text, email, phone, textarea, star ratings, NPS scores
- **Form Management**: Create, view, and manage multiple forms
- **Submissions View**: Table view of all form submissions with filtering
- **NPS Analytics**: Automatic categorisation of NPS scores (Promoters, Passives, Detractors)
- **Persistent Storage**: All data saved to browser localStorage
- **Responsive Design**: Clean, modern interface built with ShadCN/UI and Tailwind CSS

## Technology Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI framework |
| TypeScript 5 | Type safety |
| Vite | Build tool and development server |
| ShadCN/UI | Component library |
| Tailwind CSS | Styling |
| Vitest | Testing framework |
| localStorage | Data persistence |

## Prerequisites

- Node.js 18+
- npm

## Installation

```bash
# Clone the repository
git clone https://github.com/highlandhodl/growthforms.git
cd growthforms

# Install dependencies
npm install
```

## Development

```bash
# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`.

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production (TypeScript check + Vite build) |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests in watch mode |
| `npm run test:run` | Run tests once |
| `npm run test:coverage` | Run tests with coverage report |

## Project Structure

```
src/
├── components/
│   ├── forms/           # Form-related components
│   │   ├── fields/      # Field type components (NPSScore, StarRating, etc.)
│   │   ├── FormRenderer.tsx
│   │   ├── CreateFormDialog.tsx
│   │   └── SubmissionsView.tsx
│   ├── layout/          # Layout components (Header, Sidebar, Layout)
│   ├── navigation/      # Navigation components (FormListItem)
│   └── ui/              # ShadCN/UI base components
├── hooks/
│   ├── useForms.ts      # Form state management
│   └── useNavigationState.ts  # Navigation state
├── lib/
│   ├── form-templates.ts  # Pre-defined form templates
│   ├── nps-utils.ts       # NPS calculation utilities
│   ├── storage.ts         # localStorage abstraction
│   └── utils.ts           # General utilities
├── types/
│   └── index.ts         # TypeScript type definitions
├── App.tsx              # Main application component
└── main.tsx             # Application entry point

tests/
├── unit/                # Unit tests
│   ├── lib/             # Tests for utility functions
│   └── hooks/           # Tests for custom hooks
├── components/          # Component tests
│   ├── forms/
│   ├── layout/
│   └── navigation/
└── integration/         # Integration tests

docs/                    # Documentation
├── ARCHITECTURE.md      # Component structure and data flow
├── API.md               # Storage interface and data models
└── CONTRIBUTING.md      # Code standards and workflow
```

## Testing

The project uses Vitest with React Testing Library. Tests are organised by type:

- **Unit tests**: Pure functions and hooks
- **Component tests**: Individual React components
- **Integration tests**: Multi-component workflows

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage
```

Coverage target: 80% across all metrics.

## Documentation

- [Architecture](docs/ARCHITECTURE.md): Component structure and data flow
- [API Reference](docs/API.md): Storage interface and data models
- [Contributing](docs/CONTRIBUTING.md): Code standards and development workflow

## Licence

Private project for GrowthPath Consulting.
