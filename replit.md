# MedDash.ai - Clinical Dashboard

## Overview

MedDash.ai is a clinical dashboard application for healthcare professionals to monitor and manage clinical alerts, patient cases, and follow-up detection. The application provides real-time visibility into case statuses, severity levels, and patient information through a modern, professional medical interface.

The system tracks clinical cases linked to detection rules (like "Missed Follow-Up Detection" or "Critical Lab Value Alert"), associates them with patients, and allows healthcare staff to monitor, escalate, and resolve cases through a centralized dashboard.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack React Query for server state and caching
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom medical/professional color palette
- **Build Tool**: Vite with HMR support

The frontend follows a page-based structure with reusable components. Pages include Dashboard, All Cases, and Patients views. Custom hooks in `client/src/hooks/use-clinical.ts` abstract API calls for clinical data.

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript compiled with tsx
- **API Style**: RESTful endpoints defined in `shared/routes.ts`
- **Database ORM**: Drizzle ORM with PostgreSQL dialect

The server implements a simple storage layer pattern (`server/storage.ts`) that abstracts database operations. Routes are registered in `server/routes.ts` and include endpoints for stats, rules, cases, and patients.

### Data Model
Core entities defined in `shared/schema.ts`:
- **Rules**: Detection rules with severity levels (critical, high, medium, low)
- **Patients**: Patient demographics including ID, name, DOB, gender, last seen
- **Cases**: Clinical alerts linking patients to rules with status tracking (open, escalated, in_progress, resolved)

Relationships use Drizzle relations for type-safe joins between cases, rules, and patients.

### Shared Code Pattern
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts`: Database schema and TypeScript types
- `routes.ts`: API route definitions with Zod validation schemas

This ensures type safety across the full stack.

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connected via `DATABASE_URL` environment variable
- **Drizzle Kit**: Schema migrations via `npm run db:push`
- **connect-pg-simple**: PostgreSQL session storage (available but not currently active)

### Frontend Libraries
- **@tanstack/react-query**: Data fetching and caching
- **Radix UI**: Accessible component primitives (dialog, dropdown, tabs, etc.)
- **Lucide React**: Icon library
- **date-fns**: Date formatting and manipulation
- **Recharts**: Data visualization charts (configured but implementation pending)

### Development Tools
- **Vite**: Development server with HMR
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for development
- **esbuild**: Production bundling for server code

### Build Configuration
- Development: `npm run dev` runs tsx with Vite middleware
- Production: `npm run build` compiles client with Vite and server with esbuild
- Database: `npm run db:push` syncs schema to PostgreSQL