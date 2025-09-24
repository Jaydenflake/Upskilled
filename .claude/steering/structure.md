# Project Structure & Architecture

## Directory Organization

```
UpSkilled/
├── .claude/                    # Claude Code configuration
│   ├── CLAUDE.md              # Development methodology
│   ├── commands/              # Custom slash commands
│   ├── specs/                 # Feature specifications
│   │   └── {feature-name}/    # Individual feature specs
│   │       ├── requirements.md
│   │       ├── design.md
│   │       └── tasks.md
│   └── steering/              # Project guidance documents
├── src/                       # Application source code
│   ├── components/            # Reusable UI components
│   │   ├── ui/               # Base UI components
│   │   ├── features/         # Feature-specific components
│   │   └── layout/           # Layout components
│   ├── pages/                # Next.js pages (App Router)
│   │   ├── api/              # API routes
│   │   ├── auth/             # Authentication pages
│   │   ├── onboarding/       # Onboarding flow
│   │   ├── dashboard/        # User dashboard
│   │   ├── skills/           # Skills mapping
│   │   ├── simulator/        # Training simulators
│   │   └── jobs/             # Job matching
│   ├── hooks/                # Custom React hooks
│   ├── utils/                # Utility functions
│   ├── types/                # TypeScript type definitions
│   └── styles/               # Global styles
├── public/                   # Static assets
├── docs/                     # Project documentation
└── tests/                    # Test files
```

## Architecture Patterns

### Component Architecture
- **Atomic Design**: Base components → Molecules → Organisms → Templates
- **Feature-based organization**: Group related components by functionality
- **Shared component library**: Reusable UI elements across features

### Data Flow Architecture
- **Unidirectional data flow**: Top-down props, bottom-up events
- **Context for shared state**: User profile, learning progress, theme
- **Server state management**: Supabase real-time subscriptions

### Page Architecture
- **Layout patterns**: Consistent header, navigation, and footer
- **Protected routes**: Authentication-gated pages
- **Progressive disclosure**: Simple → complex information hierarchy

## Feature Organization

### Core Features Structure
Each major feature follows this pattern:
```
src/components/features/{feature-name}/
├── components/           # Feature-specific components
├── hooks/               # Feature-specific hooks
├── types.ts             # Feature type definitions
├── utils.ts             # Feature utilities
└── index.ts             # Feature exports
```

### Database Schema Organization
- **User Management**: profiles, authentication, preferences
- **Learning System**: skills, paths, progress, assessments
- **Job System**: opportunities, applications, employer data
- **Content System**: courses, modules, simulations, certifications

## Development Methodology

### Spec-Driven Development
1. **Requirements Phase**: User stories with EARS acceptance criteria
2. **Design Phase**: Architecture, components, data models, testing
3. **Tasks Phase**: Incremental, testable implementation steps
4. **Execution Phase**: One task at a time with user approval

### File Naming Conventions
- **Components**: PascalCase (UserProfile.tsx)
- **Pages**: kebab-case (skills-assessment.tsx)
- **Utilities**: camelCase (formatDate.ts)
- **Constants**: UPPER_CASE (API_ENDPOINTS.ts)

### Import Organization
```typescript
// External libraries
import React from 'react'
import { NextPage } from 'next'

// Internal utilities
import { formatDate } from '@/utils'

// Components
import { Button } from '@/components/ui'
import { SkillsMap } from '@/components/features/skills'

// Types
import type { User, SkillPath } from '@/types'
```

## State Management Strategy

### Local State
- Component-specific state with React hooks
- Form state management with controlled components
- UI state (modals, dropdowns, loading states)

### Global State
- User authentication and profile data
- Application theme and preferences
- Learning progress and current path

### Server State
- Database queries with Supabase client
- Real-time subscriptions for live updates
- Optimistic updates for better UX

## Testing Architecture
- **Unit Tests**: Individual components and utilities
- **Integration Tests**: Feature workflows and user interactions
- **E2E Tests**: Complete user journeys and critical paths
- **API Tests**: Database operations and business logic

## Deployment Strategy
- **Development**: Local development with Supabase local instance
- **Staging**: Preview deployments for feature testing
- **Production**: Vercel deployment with Supabase cloud instance
- **CI/CD**: Automated testing and deployment pipeline