# LaunchPadia

## Overview

LaunchPadia is a multilingual growth workspace SaaS application built for Indian founders, SMBs, creators, and agencies. The platform helps users onboard their brand, generate commerce-focused content, plan and schedule posts across channels, capture and triage leads, and track performance insights. It supports multiple Indian languages including Hindi, English, and code-mixed text (Hinglish).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **UI Components**: shadcn/ui built on Radix UI primitives with Tailwind CSS v4
- **State Management**: TanStack React Query for server state and data fetching
- **Styling**: Tailwind CSS with CSS variables for theming (dark mode default)
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful endpoints under `/api/*` prefix
- **Development**: Vite middleware for HMR during development
- **Production**: Static file serving from built assets

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` - shared between client and server
- **Migrations**: Drizzle Kit with `drizzle-kit push` for schema synchronization
- **Connection**: pg Pool with DATABASE_URL environment variable

### Key Data Models
- Users and authentication (Replit Auth)
- BrandProfiles with tone settings, writing samples, and social media links (Instagram, Facebook, WhatsApp, website URL)
- ContentIdeas and ContentLibrary for content management
- ScheduledContent for calendar-based planning
- Leads for customer inquiry management

### Recent Changes (December 2025)
- **Landing Page**: Comprehensive public landing page with Hero, Problem section, Features, Who Can Use, How It Works, ChatGPT comparison, Pricing (Free/Pro/Agency tiers), FAQ accordion, and Final CTA
- **Theme Toggle**: Dark/light mode toggle using next-themes with full CSS variable sets for both modes; landing page uses semantic classes (bg-background, text-foreground, etc.)
- **DeepSeek AI Integration**: Server-side AI client (server/aiClient.ts) for content generation with brand profile context (tone settings, products, offers, languages)
- Content studio updated to call /api/generate-content and display AI-generated results with proper error handling
- Fixed onboarding API call syntax to properly save brand profiles
- Added social media fields (instagramUrl, facebookUrl, whatsappNumber) to brand profiles
- Updated onboarding flow to collect social links and website URL in step 1
- Dashboard now fetches and displays real user data instead of mock content
- Social link icons displayed in dashboard header when URLs are available

### Application Structure
```
client/           # React frontend
  src/
    components/   # UI components (shadcn/ui)
    pages/        # Route pages
    lib/          # Utilities and query client
    hooks/        # Custom React hooks
server/           # Express backend
  routes.ts       # API route definitions
  storage.ts      # Database operations interface
  db.ts           # Database connection
shared/           # Shared code between client/server
  schema.ts       # Drizzle schema definitions
```

### Authentication
- Currently using mock authentication with a demo user ID
- Designed to support email/password and magic link authentication
- Session-based auth planned with express-session and connect-pg-simple

### Key Design Decisions
1. **Monorepo structure**: Client, server, and shared code in single repository for easier development
2. **Shared schema**: Drizzle schema with Zod validation shared between frontend and backend
3. **API-first approach**: All data operations go through REST API endpoints
4. **Dark theme default**: UI optimized for dark mode with purple/indigo accent colors
5. **Mobile responsive**: Desktop-first design with full mobile support via responsive sidebar

## External Dependencies

### Database
- PostgreSQL (required via DATABASE_URL environment variable)
- Drizzle ORM for type-safe database operations

### UI Libraries
- Radix UI primitives (dialog, dropdown, tabs, etc.)
- Recharts for data visualization
- Embla Carousel for carousel components
- Framer Motion for animations
- Lucide React for icons

### Build & Development
- Vite for frontend bundling and dev server
- esbuild for server bundling
- TypeScript for type checking

### Planned Integrations (from attached requirements)
- Resend for magic link email delivery
- Stripe for billing/payments
- AI content generation (OpenAI/Google Generative AI packages present)