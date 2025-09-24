# Technical Stack & Guidelines

## Core Technology Stack

### Frontend
- **Framework**: Next.js (React-based)
- **Styling**: Mobile-first responsive design
- **Deployment**: Vercel (recommended for Next.js)
- **State Management**: React Context API or Zustand for complex state

### Backend & Database
- **Database**: Supabase (PostgreSQL with real-time capabilities)
- **Authentication**: Supabase Auth
- **API**: Next.js API routes or Supabase Edge Functions
- **File Storage**: Supabase Storage for assets and documents

### Development Environment
- **Package Manager**: npm or yarn
- **Code Quality**: ESLint + Prettier
- **TypeScript**: Strongly recommended for type safety
- **Testing**: Jest + React Testing Library

## Architecture Principles

### MVP-First Approach
- Start with core functionality: onboarding quiz, basic skills mapping
- Iterative feature development following spec-driven methodology
- Mobile-responsive from day one

### Data Architecture
- User profiles with skills tracking
- Learning path progression data
- Employer and job opportunity data
- Certification and assessment records

### Security & Compliance
- Row Level Security (RLS) in Supabase for data protection
- GDPR-compliant user data handling
- Secure authentication flows
- Role-based access control (students, employers, admins)

## Development Guidelines

### Code Organization
- Feature-based directory structure
- Shared components in `/components`
- Utility functions in `/utils`
- Custom hooks in `/hooks`
- API routes in `/pages/api` or `/app/api`

### Naming Conventions
- PascalCase for React components
- camelCase for functions and variables
- kebab-case for file names and URLs
- UPPER_CASE for environment variables

### Database Design
- Normalized schema for scalability
- Proper indexing for performance
- Consistent naming conventions (snake_case)
- Foreign key relationships for data integrity

### Performance Considerations
- Image optimization with Next.js Image component
- Code splitting and lazy loading for large features
- Database query optimization
- Caching strategies for frequently accessed data

### Mobile-First Development
- Responsive design patterns
- Touch-friendly UI elements
- Progressive Web App (PWA) capabilities
- Optimized for mobile performance

## Integration Requirements

### External Services
- Manufacturing industry job boards API integration
- Certification body APIs for credential verification
- Payment processing for premium features (future)
- Analytics and monitoring tools

### Simulator Integration
- Web-based simulation environments
- Progress tracking and scoring systems
- Integration with learning management features
- Real-time feedback mechanisms

## Development Workflow
- Feature development follows spec-driven methodology (.claude/CLAUDE.md)
- Requirements → Design → Tasks → Implementation cycle
- Code review and testing before deployment
- Continuous integration/deployment pipeline