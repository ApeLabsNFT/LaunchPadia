# LaunchPadia

## Overview

LaunchPadia is a multilingual growth workspace SaaS application built for Indian founders, SMBs, creators, and agencies. The platform helps users onboard their brand, generate commerce-focused content, plan and schedule posts across channels, capture and triage leads, and track performance insights. It supports 18 Indian languages including English, Hindi, Hinglish (code-mixed), Marathi, Bengali, Tamil, Telugu, Gujarati, Kannada, Malayalam, Punjabi, Odia, Assamese, Urdu, Bhojpuri, Rajasthani, Maithili, and Konkani.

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
- **Routing Overhaul**: All app routes moved under `/app/*` prefix (e.g., `/app/dashboard`, `/app/content-studio`)
- **Auth Flow Fixed**: Proper redirect chain - login -> check onboarding -> `/onboarding` or `/app/dashboard`
- **Health Endpoint**: Added `/api/health` for deployment monitoring
- **Session Store**: Fixed `createTableIfMissing: true` for auto-creation of sessions table
- **Error Handling**: Removed `throw err` in error middleware to prevent restart loops
- **Landing Page**: Comprehensive public landing page with Hero, Problem section, Features, Who Can Use, How It Works, ChatGPT comparison, Pricing (Free/Pro/Agency tiers), FAQ accordion, and Final CTA
- **Theme Toggle**: Dark/light mode toggle using next-themes with full CSS variable sets for both modes
- **DeepSeek AI Integration**: Server-side AI client for content generation with brand profile context
- **Onboarding**: 5-step wizard collecting brand basics, products, audience, voice/tone, confirmation

### December 17, 2025 Changes
- **AI Credit System**: Implemented monetization with tiered credit limits (Free: 30/month, Pro: 90/month at ₹999)
- **Server-side Credit Enforcement**: All AI endpoints check credits before execution, return 402 when exhausted
- **Competitor Intelligence (Ideas)**: New `/app/ideas` page showing trending D2C competitor posts with save/generate functionality
- **Upgrade Modal**: Shows when credits exhausted with Pro plan pricing and feature comparison
- **Dashboard Updates**: Added AI credits display card and trending competitor ideas section
- **New Data Models**: `competitor_posts` table for competitor content, `saved_ideas` for user's saved inspiration
- **Database Fields Added**: `users.plan`, `users.credits_used`, `users.credits_reset_at`, `users.billing_currency`
- **New API Endpoints**: `/api/credits`, `/api/competitor-posts`, `/api/saved-ideas`

### December 17, 2025 - Navigation Refactoring
- **Centralized RouteGuard**: ALL navigation redirects now handled by `RouteGuard.tsx` component
- **4-State User Flow**:
  - State 0: Not authenticated - can access `/`, `/login`, `/signup`; redirected from `/app/*` and `/onboarding`
  - State 1: Authenticated, no brand profile - redirected to `/onboarding` from `/app/*` and auth pages
  - State 2: Authenticated, onboarding incomplete - redirected to `/onboarding` from `/app/*` and auth pages
  - State 3: Fully onboarded - has full access; redirected from `/onboarding` and auth pages to `/app/dashboard`
- **Content Studio Simplified**: Removed Ideas tab - now only has Generate and Library tabs
- **Landing Page Updated**: New modern design with hero, testimonials, "Who is this for", problem sections
- **No Scattered Redirects**: Removed all `setLocation` redirects from onboarding.tsx, insights.tsx, and other pages
- **ProtectedRoute Uses Redirect**: Returns `<Redirect>` component instead of null to prevent blank screens

### December 17, 2025 - Multi-Language Support
- **18 Indian Languages**: Added support for English, Hindi, Hinglish + 15 regional languages (Marathi, Bengali, Tamil, Telugu, Gujarati, Kannada, Malayalam, Punjabi, Odia, Assamese, Urdu, Bhojpuri, Rajasthani, Maithili, Konkani)
- **Language Registry**: Centralized language definitions in `shared/languages.ts` with id, label, native label, and script info
- **Onboarding Updated**: Language selection now uses the shared language registry with 17 options (excluding Hinglish, shown separately as code-mix toggle)
- **Content Studio Language Selector**: Generate tab has language dropdown to select output language for AI generation
- **AI Prompt Enhancement**: Server prompts explicitly instruct the AI to generate content in the selected language with native script and expressions

### December 18, 2025 - Industry Selection Expansion
- **Industry Registry**: Centralized industry definitions in `shared/industries.ts` with 36 categories in 6 groups
- **Industry Groups**: Product D2C (10), Food & Beverage (6), Health & Wellness (5), Services & Agencies (7), Creators & Media (5), Local & Professional (3)
- **Searchable Dropdown**: Onboarding industry selector now uses Command/Combobox with search functionality
- **Other Option**: Users can select "Other" and enter a custom industry
- **Competitor Posts Updated**: 12 competitor post examples now align with new industry labels

### December 18, 2025 - First-Time User Experience (FTUX)
- **User Progress Tracking**: Added database fields to track user milestones (hasSeenWelcome, firstContentAt, firstSaveAt, firstScheduleAt)
- **Welcome Modal**: Shows on first dashboard visit with feature highlights and "Get Started" button
- **Getting Started Checklist**: Progress checklist on dashboard showing 3 key milestones:
  - Generate first content (tracks when user generates AI content)
  - Save to library (tracks when user saves content)
  - Schedule first post (tracks when user schedules content)
- **Milestone Tracking**: API endpoints automatically track when users complete actions:
  - POST /api/generate-content → tracks firstContentAt
  - POST /api/content-library → tracks firstSaveAt
  - POST /api/scheduled-content → tracks firstScheduleAt
- **New API Endpoints**: `/api/user-progress`, `/api/user-progress/welcome-seen`
- **New Components**: `WelcomeModal.tsx`, `GettingStartedChecklist.tsx`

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

### Authentication & Routing
- **Replit Auth**: Uses OpenID Connect via Replit for secure authentication
- **Session Store**: PostgreSQL-backed sessions with connect-pg-simple (auto-creates table)
- **Public Routes**: `/` (landing), `/login`, `/signup`
- **Onboarding**: `/onboarding` - Required for new users before accessing app
- **Protected Routes**: `/app/dashboard`, `/app/brand-tone`, `/app/content-studio`, `/app/ideas`, `/app/planner`, `/app/lead-inbox`, `/app/insights`, `/app/settings`
- **RouteGuard Component**: Centralized navigation control (client/src/components/RouteGuard.tsx)
  - ALL redirects happen here - no redirects allowed in individual pages
  - Implements 4-state user flow for consistent navigation behavior
  - Uses explicit `<Redirect>` components to prevent blank screens
- **Auth Guards**: 
  - Unauthenticated users on `/app/*` redirect to `/login`
  - Authenticated users without completed onboarding redirect to `/onboarding`
  - Authenticated users accessing `/login` or `/signup` redirect to `/onboarding` or `/app/dashboard`
  - Fully onboarded users on `/onboarding` redirect to `/app/dashboard`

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

### Implemented Integrations
- **Resend**: Magic link email delivery for passwordless authentication
- **Razorpay**: Payment gateway for Pro plan upgrades with region-aware pricing (INR for India, USD elsewhere)
- **DeepSeek AI**: Content generation with brand profile context

### December 24, 2025 - Razorpay Payment Integration
- **Payment Gateway**: Full Razorpay integration for Pro plan upgrades
- **Region-aware Pricing**: ₹999/month for India (INR), $15/month for international (USD)
- **Billing Currency Detection**: Timezone-based currency assignment during signup (Asia/Kolkata → INR)
- **New API Endpoints**:
  - `GET /api/payment/pricing` - Returns pricing based on user's billing currency
  - `POST /api/payment/create-order` - Creates Razorpay order for Pro upgrade
  - `POST /api/payment/verify` - Verifies payment signature and upgrades user
- **Frontend Integration**: Upgrade modal and Settings page both trigger Razorpay checkout with dynamic pricing
- **Storage Method**: `upgradeUserToPro(userId)` - Sets plan to 'pro', resets credits
- **Security**: Razorpay signature verification using HMAC-SHA256
- **Required Secrets**: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`
- **Pro Plan Credits**: 240 AI credits per month (updated from 90)

## Production Deployment

### Database Setup
Development and production use **separate PostgreSQL databases**. When publishing:
1. Schema changes need to be pushed to production: `npm run db:push`
2. Competitor posts need to be seeded in production after schema sync

### Seeding Production Data
The `server/seed.ts` file contains `seedCompetitorPosts()` function which seeds 6 competitor posts from top D2C brands (Mamaearth, boAt, Licious, Sugar Cosmetics, Wakefit, The Whole Truth).

To seed production:
1. Ensure `DATABASE_URL` points to production database
2. Import and call `seedCompetitorPosts()` from the seed module
3. Or run seeding as part of the first app startup

### Credit Limits
- **Free Plan**: 30 AI credits/month, 1 brand profile
- **Pro Plan**: 240 AI credits/month at ₹999 ($15 USD), 5 brand profiles
- Credits reset monthly based on `users.creditsResetAt` timestamp
- Server enforces limits via `/api/credits` endpoint, returns HTTP 402 when exhausted

### December 18, 2025 - Planner and Ideas Fixes
- **Planner Real Data**: Calendar now shows real scheduled content from API instead of hardcoded mock data
- **Dynamic Month Navigation**: Planner has working prev/next month buttons with proper date calculations
- **Scheduled Content Mapping**: Items are properly mapped to calendar cells by date
- **Edit Functionality Fixed**: Clicking on scheduled items opens drawer with real content, pre-fills modal for rescheduling
- **PATCH Endpoint Added**: New `/api/scheduled-content/:id` PATCH endpoint for updating schedules
- **Content Studio Edit**: Inline editing for generated AI content before saving to library
- **Ideas Refresh Limits**: 
  - Database fields added: `users.ideasRefreshCount`, `users.lastIdeasRefreshAt`
  - Free users: 3 total refreshes (tracked permanently)
  - Pro users: 1 refresh per day (resets daily)
  - UI shows remaining refreshes and disables button when limit reached
  - Storage methods: `getIdeasRefreshInfo`, `trackIdeasRefresh`, `canRefreshIdeas`