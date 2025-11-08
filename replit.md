# 3D Supermarket Application

## Overview

This is a 3D interactive supermarket shopping experience built with React Three Fiber. Users navigate through a virtual supermarket by scrolling, can click on product gondolas to view detailed product information, select items with different sizes/formats, add them to a shopping cart, and complete checkout. The application features a fully immersive 3D environment with realistic lighting, textures, and camera controls.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**React-based Single Page Application**
- Built with React 18 and TypeScript for type safety
- Uses Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Client code organized in `/client/src` with clear separation between components, pages, hooks, and utilities

**3D Rendering Engine**
- Leverages React Three Fiber (`@react-three/fiber`) as a React renderer for Three.js
- Uses `@react-three/drei` for helpful 3D utilities and abstractions
- Includes `@react-three/postprocessing` for visual effects
- Supports GLSL shaders via `vite-plugin-glsl`
- Camera controls, lighting, and scene management handled through custom React components

**UI Component System**
- Built with Radix UI primitives for accessible, unstyled components
- Styled with Tailwind CSS for utility-first styling approach
- Custom component library in `/client/src/components/ui` using shadcn/ui patterns
- Class variance authority (`class-variance-authority`) for managing component variants

**State Management**
- Zustand for lightweight, hook-based global state management
- Multiple isolated stores:
  - `useSupermarket`: Manages gondola selection, cart position, and camera rotation state
  - `useShoppingCart`: Handles cart items, checkout modal, add/remove/update operations
  - `useGame`: Controls game phases (ready, playing, ended)
  - `useAudio`: Manages audio playback and mute state

**Data Fetching**
- TanStack Query (React Query) for server state management
- Custom query client configuration with credential-based fetch
- Configurable unauthorized behavior (401 handling)

### Backend Architecture

**Express.js Server**
- Node.js server with Express framework
- ESM (ES Modules) throughout the codebase
- Development mode uses `tsx` for TypeScript execution
- Production build bundles server with esbuild

**Storage Layer**
- Abstract storage interface (`IStorage`) for flexible data persistence
- In-memory storage implementation (`MemStorage`) as default
- Prepared for easy migration to database-backed storage
- User management methods defined (getUser, getUserByUsername, createUser)

**Development Environment**
- Vite middleware integration for seamless HMR in development
- Custom logging system with timestamps for API requests
- Error handling middleware with status code forwarding
- Static file serving in production

### Data Storage Solutions

**Database Configuration**
- Drizzle ORM for type-safe database operations
- PostgreSQL dialect configured (using `@neondatabase/serverless`)
- Schema defined in `/shared/schema.ts` for code sharing between client/server
- Drizzle Kit for schema migrations (output to `/migrations`)
- Zod integration via `drizzle-zod` for runtime validation

**Schema Design**
- Users table with id (serial), username (unique text), password (text)
- Insert schemas generated via Zod for validation
- Type inference from schema for TypeScript safety

**Current Storage Strategy**
- In-memory storage active for development/testing
- Database ready but not actively used (migrations prepared)
- Storage abstraction allows switching implementations without changing business logic

### External Dependencies

**3D Assets and Resources**
- Product data stored as JSON files in `/client/public/data/`
- Categories include: bakery, beverages, kitchen, meat, sweets
- Each category contains subcategories with product details (name, brand, formats, prices, stock status)
- Texture assets for floor and walls (asphalt.png, wood.jpg)
- Support for GLTF/GLB 3D models and audio files (MP3, OGG, WAV)

**Third-Party Services**
- Neon Database (serverless PostgreSQL) for production data persistence
- Font loading from `@fontsource/inter`
- No external API integrations currently implemented

**Development Tools**
- Replit-specific runtime error modal plugin
- TypeScript for type checking
- PostCSS with Tailwind and Autoprefixer for CSS processing

**Key Architectural Decisions**

1. **Monorepo Structure**: Client, server, and shared code in single repository with path aliases for clean imports
2. **Type Safety**: Full TypeScript coverage with strict mode enabled
3. **Component Composition**: Small, focused components following single responsibility principle
4. **State Colocation**: State management close to where it's used (local state in components, global state in Zustand stores)
5. **Progressive Enhancement**: In-memory storage allows development without database, easy to swap to persistent storage
6. **Asset Strategy**: Static JSON files for product data enables easy updates without code changes
7. **Modern Build Tools**: Vite for development speed, esbuild for production optimization