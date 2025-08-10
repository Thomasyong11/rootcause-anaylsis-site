# Overview

This project is a modern web application for RootCauseAnalyzers, a data analytics consultancy focused on helping small businesses turn their data into actionable insights. The application is built as a full-stack solution with a React frontend and Express.js backend, featuring a professional business website with services like KPI definition, custom dashboards, and monthly insights reporting.

The site showcases a clean, Web3-inspired design with glassmorphism effects, dark/light mode theming, and responsive layouts optimized for small business owners in Ontario, Canada.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with pages for Home, About, Services, Blog, and Contact
- **UI Framework**: Shadcn/ui components built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom brand colors (Sky Blue primary, neutral grays) and CSS variables for theming
- **Animations**: Framer Motion for smooth transitions and interactive elements
- **State Management**: TanStack Query for server state and React hooks for local state
- **Theming**: Custom theme provider supporting light/dark modes with system preference detection

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Development Server**: Custom Vite integration for hot module replacement in development
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema**: User management schema with UUID primary keys and unique constraints
- **Storage**: Modular storage interface with in-memory implementation for development and database implementation for production
- **API Structure**: RESTful API design with centralized route registration

## Component Structure
The frontend follows a modular component architecture:
- **Layout Components**: Header with navigation and theme toggle, Footer with business information
- **UI Components**: Comprehensive design system with 30+ reusable components
- **Page Components**: Individual route handlers for each business section
- **Brand Elements**: Custom logo component with magnifying glass and graph iconography

## Styling System
- **Design System**: Professional business theme with sky-600 primary color and neutral grays
- **Typography**: Oswald font for headings/branding, Inter for body text
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts
- **Glassmorphism**: Card components with backdrop blur and subtle transparency effects
- **Animations**: Subtle hover states, transitions, and scroll-based animations

## Data Layer
- **Database Schema**: PostgreSQL tables defined with Drizzle ORM
- **Type Safety**: Full TypeScript integration from database to UI with inferred types
- **Validation**: Zod schemas for runtime type checking and form validation
- **Migrations**: Database schema versioning with Drizzle Kit

# External Dependencies

## Database & Storage
- **Neon Database**: Serverless PostgreSQL hosting (@neondatabase/serverless)
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect
- **Session Storage**: PostgreSQL-based session storage with connect-pg-simple

## UI & Design
- **Radix UI**: Accessible component primitives for complex UI patterns
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Lucide React**: Consistent icon library for interface elements
- **Framer Motion**: Animation library for smooth transitions and interactions

## Development Tools
- **Vite**: Fast build tool with TypeScript support and development server
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Form state management with validation
- **Wouter**: Lightweight client-side routing solution

## Fonts & Assets
- **Google Fonts**: Oswald and Inter font families loaded via CDN
- **Custom Logo**: SVG-based logo component with magnifying glass and graph design

## Replit Integration
- **Development Banner**: Replit development environment integration
- **Error Overlay**: Runtime error modal for development debugging
- **Cartographer**: Development-time code mapping and navigation tools