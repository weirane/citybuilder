# Overview

This is a 3D city simulation game built with React and Three.js. Players can place different types of buildings and zones on a grid to build and manage their city. The application features a full-stack architecture with Express.js backend, PostgreSQL database using Drizzle ORM, and a modern React frontend with 3D rendering capabilities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**React + Three.js 3D Engine**: The client uses React Three Fiber to render a 3D city simulation where players can place buildings, roads, and zones on a grid. The 3D scene includes lighting, shadows, camera controls, and interactive building placement.

**Component Structure**: 
- `CitySimulator` - Main 3D scene container
- `CityGrid` - Renders the grid and ground plane with buildings
- `Building` - Individual building components with dynamic heights and colors
- `ZoneTool` - Handles mouse interaction for placing/removing buildings
- `CameraController` - Manages camera movement and controls
- `GameUI` - User interface overlay for game controls

**State Management**: Uses Zustand for state management with multiple stores:
- `useCityState` - Manages city grid, buildings, population, budget, and gameplay mechanics
- `useGame` - Handles game phases (ready, playing, ended)
- `useAudio` - Manages sound effects and background music

**Styling**: Tailwind CSS with Radix UI components for consistent design system and accessibility.

## Backend Architecture

**Express.js Server**: RESTful API server with middleware for JSON parsing, URL encoding, and request logging. Routes are modular and prefixed with `/api`.

**Development vs Production**: The server conditionally sets up Vite development middleware in development mode, while serving static files in production.

**Storage Interface**: Implements a flexible storage interface (`IStorage`) with an in-memory implementation (`MemStorage`) for development. This allows easy swapping to database storage later.

**Error Handling**: Centralized error handling middleware that captures errors and returns appropriate HTTP status codes.

## Data Storage Solutions

**Database**: Configured for PostgreSQL using Drizzle ORM with Neon Database serverless driver. The schema includes a users table with authentication fields.

**Schema Management**: Drizzle handles database migrations with type-safe schema definitions in TypeScript.

**Session Storage**: Ready for session management with connect-pg-simple for PostgreSQL session storage.

## Authentication and Authorization

**User System**: Basic user schema with username and password fields, using Drizzle ORM for type-safe database operations.

**Session Framework**: Infrastructure ready for session-based authentication with PostgreSQL session storage.

## External Dependencies

**Database Services**: 
- Neon Database (@neondatabase/serverless) for serverless PostgreSQL
- Drizzle ORM for type-safe database operations and migrations

**3D Rendering**: 
- React Three Fiber (@react-three/fiber) for 3D scene management
- React Three Drei (@react-three/drei) for 3D utilities and helpers
- React Three Post-processing for visual effects
- GLSL shader support via vite-plugin-glsl

**UI Components**: 
- Radix UI primitives for accessible component foundation
- Tailwind CSS for utility-first styling
- Lucide React for consistent iconography

**Development Tools**:
- Vite for fast development and building
- TypeScript for type safety
- ESBuild for production bundling
- Replit runtime error overlay for development debugging

**State & Data Management**:
- Zustand for client-side state management
- TanStack React Query for server state management
- Zod for runtime type validation