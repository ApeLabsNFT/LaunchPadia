# LaunchPadia

## Overview

LaunchPadia is a multilingual growth workspace SaaS application designed for Indian founders, SMBs, creators, and agencies. It enables users to onboard their brand, generate commerce-focused content, plan and schedule posts across various channels, capture and manage leads, and track performance insights. The platform supports 18 Indian languages, including English and various regional languages, providing a comprehensive solution for localized digital presence and growth.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript and Vite
- **Routing**: Wouter
- **UI Components**: shadcn/ui (Radix UI + Tailwind CSS v4)
- **State Management**: TanStack React Query
- **Styling**: Tailwind CSS with CSS variables (dark mode default)
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful endpoints (`/api/*`)
- **Development**: Vite middleware for HMR
- **Production**: Static file serving

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts`
- **Migrations**: Drizzle Kit
- **Connection**: pg Pool

### Key Data Models
- Users and authentication
- BrandProfiles (tone, samples, social links)
- ContentIdeas, ContentLibrary, ScheduledContent
- Leads

### System Design Choices
- **Monorepo**: Client, server, and shared code in a single repository.
- **Shared Schema**: Drizzle schema with Zod validation shared between frontend and backend.
- **API-first**: All data operations via REST API.
- **UI/UX**: Dark theme default with purple/indigo accents, mobile-responsive design.
- **Multilingual Support**: Centralized language definitions supporting 18 Indian languages, with AI prompt enhancement for localized content generation.
- **Onboarding Wizard**: 5-step process for brand setup, including industry selection with a searchable dropdown.
- **User Flow Management**: Centralized `RouteGuard.tsx` component handles all navigation redirects based on 4 user states (unauthenticated, authenticated without brand, onboarding incomplete, fully onboarded).
- **AI Credit System**: Monetization with tiered credit limits (Free, Pro), enforced server-side.
- **First-Time User Experience (FTUX)**: Welcome modal, getting started checklist, and milestone tracking.
- **Comprehensive Logging**: Detailed logging for authentication, database operations, and onboarding for debugging and monitoring.

## External Dependencies

### Database
- PostgreSQL
- Drizzle ORM

### UI Libraries
- Radix UI primitives
- Recharts
- Embla Carousel
- Framer Motion
- Lucide React

### Build & Development
- Vite
- esbuild
- TypeScript

### Implemented Integrations
- **Replit Auth**: OpenID Connect for authentication.
- **Resend**: Magic link email delivery.
- **Razorpay**: Payment gateway for Pro plan upgrades, with region-aware pricing (INR/USD) and secure signature verification.
- **DeepSeek AI**: Server-side AI client for commerce-focused content generation.