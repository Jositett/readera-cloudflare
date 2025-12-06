# Readera Cloudflare Project Onboarding Guide

Welcome to the Readera Cloudflare project! This comprehensive guide will help you get started with development, understand the project architecture, and become productive as quickly as possible.

## Table of Contents

1. [Project Overview](#project-overview)
2. [System Requirements](#system-requirements)
3. [Development Environment Setup](#development-environment-setup)
4. [Project Architecture](#project-architecture)
5. [Running the Project](#running-the-project)
6. [Frontend Development](#frontend-development)
7. [Backend Development](#backend-development)
8. [Database & Migrations](#database--migrations)
9. [API Integration](#api-integration)
10. [Common Tasks](#common-tasks)
11. [Testing](#testing)
12. [Deployment](#deployment)
13. [Troubleshooting](#troubleshooting)
14. [Best Practices](#best-practices)
15. [File Structure Reference](#file-structure-reference)
16. [Useful Commands](#useful-commands)

---

## Project Overview

### What is Readera?

Readera is a modern, cloud-native reading platform built with:

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **Backend**: Cloudflare Workers + Hono + TypeScript
- **Database**: Cloudflare D1 (SQLite)
- **State Management**: Zustand + TanStack Query
- **UI Components**: Radix UI + Shadcn/ui
- **Build System**: Turborepo (monorepo)

### Key Features

- **Content Management**: Upload and manage books, articles, and documents
- **Reading Experience**: PDF and EPUB readers with highlighting and bookmarks
- **User System**: Authentication, profiles, and user management
- **Progress Tracking**: Reading progress and analytics
- **API-First**: RESTful API with comprehensive endpoints

### Project Structure

```
readera-cloudflare/
├── apps/
│   ├── api/          # Backend API (Cloudflare Workers)
│   └── web/          # Frontend application (React)
├── packages/
│   ├── types/        # Shared TypeScript types
│   └── utils/        # Shared utilities
├── docs/             # Documentation
└── scripts/          # Build and deployment scripts
```

---

## System Requirements

Before you begin, ensure you have the following installed:

### Required

- **Node.js**: Version 18.0.0 or higher
- **Bun**: Version 1.1.39 or higher (recommended)
- **Git**: For version control
- **Wrangler**: Cloudflare CLI (`npm install -g wrangler`)

### Alternative Package Managers

You can use npm or yarn instead of Bun, but Bun is recommended for better performance.

### Cloudflare Account

- [Cloudflare account](https://dash.cloudflare.com/sign-up) for deployment
- Wrangler CLI authenticated with your account

---

## Development Environment Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd readera-cloudflare
```

### 2. Install Dependencies

Using Bun (recommended):
```bash
bun install
```

Using npm:
```bash
npm install
```

Using Yarn:
```bash
yarn install
```

### 3. Environment Configuration

#### Backend (API) Setup

1. Copy the environment example:
```bash
cd apps/api
cp .env.example .env
```

2. Configure your environment variables in `.env`:
```env
# Environment
ENVIRONMENT=development

# Database
DB_NAME=readwise-dev
DB_ID=your-d1-database-id

# Authentication
JWT_SECRET=your-jwt-secret-key
JWT_REFRESH_SECRET=your-jwt-refresh-secret
JWT_ISSUER=readwise-api
JWT_AUDIENCE=readwise-app

# Frontend URL
FRONTEND_URL=http://localhost:8080

# Cloudflare
CF_ACCOUNT_ID=your-cloudflare-account-id
CF_API_TOKEN=your-cloudflare-api-token
```

#### Frontend (Web) Setup

1. Copy the environment example:
```bash
cd apps/web
cp .env.example .env
```

2. Configure your environment variables in `.env`:
```env
# API Configuration
VITE_API_BASE_URL=http://localhost:8787
VITE_API_URL=http://localhost:8787

# App Configuration
VITE_APP_NAME=Readera
VITE_APP_VERSION=1.0.0
```

### 4. Database Setup

#### Local Development Database

The project uses SQLite for local development. The database will be created automatically when you run migrations.

#### Cloudflare D1 Setup

1. Install Wrangler CLI:
```bash
npm install -g wrangler
```

2. Authenticate with Cloudflare:
```bash
wrangler login
```

3. Create D1 database:
```bash
wrangler d1 create readwise-dev
```

4. Update your `.env` file with the database ID from the command output.

---

## Project Architecture

### Frontend Architecture (React)

#### Key Technologies
- **React 18**: UI library with hooks and concurrent features
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Zustand**: Lightweight state management
- **TanStack Query**: Server state management
- **React Router**: Client-side routing
- **Radix UI**: Accessible UI primitives
- **Shadcn/ui**: Beautiful, customizable components

#### State Management

The frontend uses a hybrid approach:

1. **Zustand** for client state (authentication, UI state)
2. **TanStack Query** for server state (API data, caching)
3. **React Context** for theme and global providers

#### File Organization

```
apps/web/src/
├── components/     # Reusable UI components
├── pages/         # Page components (routes)
├── stores/        # Zustand state stores
├── hooks/         # Custom React hooks
├── lib/           # Utilities and API clients
├── types/         # TypeScript type definitions
├── router.tsx     # Route configuration
└── App.tsx        # Main app component
```

### Backend Architecture (Cloudflare Workers)

#### Key Technologies
- **Cloudflare Workers**: Serverless runtime
- **Hono**: Web framework for Cloudflare Workers
- **TypeScript**: Type-safe backend code
- **Drizzle ORM**: Database ORM
- **Zod**: Runtime validation
- **Jose**: JWT authentication
- **Resend**: Email service

#### API Structure

```
apps/api/src/
├── routes/        # API route handlers
├── middleware/    # Request middleware
├── db/           # Database schema and queries
├── lib/          # Utility functions
├── types/        # Backend-specific types
└── index.ts      # Application entry point
```

#### Database Schema

The project uses a relational database with the following main entities:

- **Users**: User accounts and authentication
- **Content**: Books, articles, and documents
- **Chapters**: Individual chapters within content
- **Highlights**: User highlights and annotations
- **Progress**: Reading progress tracking
- **Bookmarks**: User bookmarks
- **Ratings**: Content ratings and reviews

---

## Running the Project

### Start Both Applications

From the project root:

```bash
# Start both frontend and backend concurrently
bun run dev
```

This will start:
- Backend API on `http://localhost:8787`
- Frontend on `http://localhost:8080`

### Start Applications Separately

#### Backend (API)

```bash
cd apps/api
bun run dev
```

The API will be available at `http://localhost:8787`

#### Frontend (Web)

```bash
cd apps/web
bun run dev
```

The frontend will be available at `http://localhost:8080`

### Verify Installation

1. Open your browser and navigate to `http://localhost:8080`
2. You should see the Readera application
3. Check the API at `http://localhost:8787/health` - should return a JSON response

---

## Frontend Development

### Understanding the Frontend Codebase

#### Key Files and Directories

- **`src/App.tsx`**: Main application component with providers
- **`src/router.tsx`**: Route configuration and lazy loading
- **`src/components/`**: Reusable UI components
- **`src/pages/`**: Page components for each route
- **`src/stores/`**: Zustand state management
- **`src/lib/api-client.ts`**: API client for backend communication

#### Component Architecture

The frontend follows these patterns:

1. **Atomic Design**: Components organized by complexity
2. **Separation of Concerns**: UI, logic, and data separated
3. **Type Safety**: Full TypeScript coverage
4. **Accessibility**: Built with accessibility in mind

#### Creating a New Page

1. Create a new component in `src/pages/`:
```tsx
// src/pages/Example.tsx
import { useAuthStore } from '@/stores/auth-store';

export default function ExamplePage() {
  const { user } = useAuthStore();

  return (
    <div>
      <h1>Welcome, {user?.username}!</h1>
      {/* Page content */}
    </div>
  );
}
```

2. Add the route in `src/router.tsx`:
```tsx
import Example from '@/pages/Example';

// Add to routes array
{
  path: '/example',
  element: (
    <React.Suspense fallback={<div>Loading...</div>}>
      <Example />
    </React.Suspense>
  ),
}
```

#### Creating a New Component

1. Create component file in appropriate directory:
```tsx
// src/components/ui/Button.tsx
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function Button({ children, onClick, variant = 'primary', className }: ButtonProps) {
  const baseClasses = 'px-4 py-2 rounded-md font-medium transition-colors';
  const variantClasses = variant === 'primary' 
    ? 'bg-primary text-white hover:bg-primary/90' 
    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80';

  return (
    <button 
      className={`${baseClasses} ${variantClasses} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

2. Export from components index:
```tsx
// src/components/ui/index.ts
export { Button } from './Button';
```

### State Management

#### Using Zustand (Client State)

```tsx
// src/stores/example-store.ts
import { create } from 'zustand';

interface ExampleState {
  count: number;
  increment: () => void;
  reset: () => void;
}

export const useExampleStore = create<ExampleState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  reset: () => set({ count: 0 }),
}));
```

Usage in components:
```tsx
import { useExampleStore } from '@/stores/example-store';

function ExampleComponent() {
  const { count, increment } = useExampleStore();

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}
```

#### Using TanStack Query (Server State)

```tsx
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

function useContent() {
  return useQuery({
    queryKey: ['content'],
    queryFn: () => apiClient.get('/content'),
  });
}
```

### API Integration

#### Making API Calls

The project uses a centralized API client in `src/lib/api-client.ts`:

```tsx
import { apiClient } from '@/lib/api-client';

// GET request
const response = await apiClient.get('/content');

// POST request
const response = await apiClient.post('/content', {
  title: 'New Content',
  description: 'Content description',
});

// With authentication
apiClient.setToken(userToken);
const response = await apiClient.get('/protected-endpoint');
```

#### Query Hooks

For data fetching, create custom hooks:

```tsx
// src/hooks/use-content.ts
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export function useContent() {
  return useQuery({
    queryKey: ['content'],
    queryFn: () => apiClient.get('/content'),
  });
}

export function useContentById(id: string) {
  return useQuery({
    queryKey: ['content', id],
    queryFn: () => apiClient.get(`/content/${id}`),
    enabled: !!id,
  });
}
```

---

## Backend Development

### Understanding the Backend Codebase

#### Key Files and Directories

- **`src/index.ts`**: Application entry point with middleware
- **`src/routes/`**: API route handlers
- **`src/middleware/`**: Custom middleware functions
- **`src/db/`**: Database schema and queries
- **`src/lib/`**: Utility functions and helpers

#### Creating a New API Route

1. Create route handler in `src/routes/`:
```ts
// src/routes/example.ts
import { Hono } from 'hono';
import { z } from 'zod';

const app = new Hono();

// GET /api/v1/example
app.get('/', (c) => {
  return c.json({
    success: true,
    message: 'Hello from example route!',
  });
});

// POST /api/v1/example
app.post('/', async (c) => {
  const body = await c.req.json();
  
  // Validation with Zod
  const schema = z.object({
    name: z.string(),
    email: z.string().email(),
  });
  
  const data = schema.parse(body);
  
  return c.json({
    success: true,
    data,
  });
});

export default app;
```

2. Register the route in `src/index.ts`:
```ts
import { exampleRoutes } from './routes/example';

// Add route registration
app.route('/api/v1/example', exampleRoutes);
```

#### Middleware Usage

The backend includes several middleware functions:

```ts
// src/middleware/auth.ts
import { authMiddleware } from './middleware/auth';

// Apply to specific routes
app.get('/protected', authMiddleware(), (c) => {
  const user = c.get('user');
  return c.json({ user });
});

// Apply globally
app.use('*', authMiddleware());
```

### Database Operations

#### Schema Definition

Database schema is defined in `src/db/schema.ts`:

```ts
import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
});
```

#### Queries with Drizzle ORM

```ts
import { db } from './db';
import { users } from './schema';

// Select all users
const allUsers = await db.select().from(users);

// Select with where clause
const user = await db.select().from(users).where(eq(users.id, userId));

// Insert new user
const newUser = await db.insert(users).values({
  name: 'John Doe',
  email: 'john@example.com',
});

// Update user
await db.update(users).set({ name: 'Jane Doe' }).where(eq(users.id, userId));

// Delete user
await db.delete(users).where(eq(users.id, userId));
```

#### Database Migrations

1. Generate migration:
```bash
cd apps/api
bun run db:generate
```

2. Apply migrations:
```bash
# Local development
bun run db:migrate

# Production
bun run db:migrate:prod
```

### Authentication

The backend implements JWT-based authentication:

#### User Registration

```ts
// src/routes/auth.ts
app.post('/register', async (c) => {
  const body = await c.req.json();
  
  // Validate input
  const schema = z.object({
    email: z.string().email(),
    username: z.string().min(3),
    password: z.string().min(8),
  });
  
  const { email, username, password } = schema.parse(body);
  
  // Hash password
  const hashedPassword = await Bun.password.hash(password);
  
  // Create user
  const user = await db.insert(users).values({
    email,
    username,
    passwordHash: hashedPassword,
  }).returning();
  
  return c.json({ success: true, user });
});
```

#### User Login

```ts
app.post('/login', async (c) => {
  const body = await c.req.json();
  
  const { email, password } = z.object({
    email: z.string().email(),
    password: z.string(),
  }).parse(body);
  
  // Find user
  const user = await db.select().from(users).where(eq(users.email, email)).limit(1);
  
  if (!user || !(await Bun.password.verify(password, user[0].passwordHash))) {
    return c.json({ success: false, error: 'Invalid credentials' }, 401);
  }
  
  // Generate JWT
  const token = await new jose.SignJWT({ userId: user.id })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('24h')
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  
  return c.json({ success: true, token, user });
});
```

#### Protected Routes

```ts
// Apply auth middleware
app.get('/profile', authMiddleware(), (c) => {
  const user = c.get('user');
  return c.json({ user });
});
```

### Error Handling

The backend includes comprehensive error handling:

```ts
// src/lib/errors.ts
export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}
```

Usage in routes:
```ts
import { ValidationError, NotFoundError } from '../lib/errors';

app.get('/content/:id', async (c) => {
  const { id } = c.req.param();
  
  if (!id) {
    throw new ValidationError('Content ID is required');
  }
  
  const content = await db.select().from(contentTable).where(eq(contentTable.id, id));
  
  if (!content) {
    throw new NotFoundError('Content not found');
  }
  
  return c.json({ content });
});
```

---

## Database & Migrations

### Database Schema

The project uses Drizzle ORM for database operations. Schema definitions are in `apps/api/src/db/schema.ts`.

#### Main Tables

- **users**: User accounts
- **content**: Books, articles, documents
- **chapters**: Content chapters
- **highlights**: User highlights
- **progress**: Reading progress
- **bookmarks**: User bookmarks
- **ratings**: Content ratings
- **file_processing_jobs**: File processing queue

#### Relations

The schema includes proper relations between tables:

```ts
export const userRelations = relations(users, ({ many }) => ({
  highlights: many(highlights),
  progress: many(progress),
  bookmarks: many(bookmarks),
}));
```

### Running Migrations

#### Local Development

```bash
cd apps/api

# Generate migration files
bun run db:generate

# Apply migrations to local database
bun run db:migrate

# Open database studio
bun run db:studio
```

#### Production

```bash
# Apply migrations to production database
bun run db:migrate:prod
```

### Seeding Data

#### Development Seed

```bash
# Run development seed
bun run db:seed

# Run demo seed with sample data
bun run db:seed:demo
```

#### Custom Seeds

Create seed files in `src/db/seeds/`:

```ts
// src/db/seeds/example-seed.ts
import { db } from '../db';
import { users } from '../schema';

export async function seedExampleData() {
  const usersData = [
    { id: '1', name: 'John Doe', email: 'john@example.com' },
    { id: '2', name: 'Jane Doe', email: 'jane@example.com' },
  ];
  
  await db.insert(users).values(usersData);
}
```

### Database Studio

Use Drizzle Studio to explore your database:

```bash
bun run db:studio
```

This opens a web interface at `http://localhost:5173` where you can:
- Browse tables and data
- Run SQL queries
- View schema relationships
- Export data

---

## API Integration

### API Endpoints

The backend provides a comprehensive REST API:

#### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/logout` - User logout
- `GET /api/v1/auth/profile` - Get user profile

#### Content Management
- `GET /api/v1/content` - List content
- `POST /api/v1/content` - Create content
- `GET /api/v1/content/:id` - Get content by ID
- `PUT /api/v1/content/:id` - Update content
- `DELETE /api/v1/content/:id` - Delete content

#### Reading Features
- `GET /api/v1/progress/:contentId` - Get reading progress
- `POST /api/v1/progress` - Update reading progress
- `GET /api/v1/highlights/:contentId` - Get highlights
- `POST /api/v1/highlights` - Create highlight
- `GET /api/v1/bookmarks/:contentId` - Get bookmarks
- `POST /api/v1/bookmarks` - Create bookmark

### Frontend API Integration

#### API Client

The frontend uses a centralized API client:

```ts
// src/lib/api-client.ts
import { apiClient } from '@/lib/api-client';

// Set authentication token
apiClient.setToken(userToken);

// Make authenticated requests
const response = await apiClient.get('/auth/profile');
```

#### Query Hooks

Use TanStack Query for data fetching:

```tsx
// src/hooks/use-content.ts
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export function useContent() {
  return useQuery({
    queryKey: ['content'],
    queryFn: () => apiClient.get('/content'),
  });
}

export function useContentById(id: string) {
  return useQuery({
    queryKey: ['content', id],
    queryFn: () => apiClient.get(`/content/${id}`),
    enabled: !!id,
  });
}
```

#### Mutations

For data mutations:

```tsx
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export function useCreateContent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data) => apiClient.post('/content', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content'] });
    },
  });
}
```

### Error Handling

#### API Error Response

The API returns consistent error responses:

```json
{
  "success": false,
  "error": "Error message",
  "message": "Optional additional message"
}
```

#### Frontend Error Handling

```tsx
import { useQuery } from '@tanstack/react-query';
import { toast } from '@/components/ui/use-toast';

function ContentList() {
  const { data, error, isLoading } = useContent();
  
  if (error) {
    toast({
      title: "Error",
      description: error.message || "Failed to load content",
      variant: "destructive",
    });
  }
  
  // Render component
}
```

---

## Common Tasks

### Adding a New Feature

#### 1. Backend Implementation

1. **Define Database Schema** (if needed):
```ts
// src/db/schema.ts
export const newTable = sqliteTable('new_table', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
});
```

2. **Create API Route**:
```ts
// src/routes/new-feature.ts
import { Hono } from 'hono';

const app = new Hono();

app.get('/', (c) => {
  return c.json({ message: 'New feature endpoint' });
});

export default app;
```

3. **Register Route**:
```ts
// src/index.ts
import { newFeatureRoutes } from './routes/new-feature';

app.route('/api/v1/new-feature', newFeatureRoutes);
```

4. **Run Migration**:
```bash
cd apps/api
bun run db:generate
bun run db:migrate
```

#### 2. Frontend Implementation

1. **Create API Hook**:
```ts
// src/hooks/use-new-feature.ts
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

export function useNewFeature() {
  return useQuery({
    queryKey: ['new-feature'],
    queryFn: () => apiClient.get('/new-feature'),
  });
}
```

2. **Create Component**:
```tsx
// src/components/NewFeature.tsx
import { useNewFeature } from '@/hooks/use-new-feature';

export function NewFeature() {
  const { data, isLoading, error } = useNewFeature();
  
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading feature</div>;
  
  return (
    <div>
      <h2>New Feature</h2>
      <p>{data?.message}</p>
    </div>
  );
}
```

3. **Add Route** (if needed):
```tsx
// src/router.tsx
import NewFeature from '@/components/NewFeature';

// Add to routes
{
  path: '/new-feature',
  element: <NewFeature />,
}
```

### Working with Files

#### File Upload

The backend supports file uploads through the `/upload` endpoint:

```tsx
// Frontend file upload
const handleFileUpload = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch('/api/v1/upload', {
    method: 'POST',
    body: formData,
  });
  
  const result = await response.json();
  return result.data;
};
```

#### File Processing

Files are processed asynchronously using a job queue:

```ts
// src/routes/upload.ts
app.post('/', async (c) => {
  const formData = await c.req.formData();
  const file = formData.get('file') as File;
  
  // Create processing job
  const job = await db.insert(fileProcessingJobs).values({
    fileKey: file.name,
    status: 'PENDING',
  }).returning();
  
  return c.json({ success: true, jobId: job.id });
});
```

### Authentication Flow

#### Login Process

1. **Frontend Login**:
```tsx
import { useAuthStore } from '@/stores/auth-store';

function LoginForm() {
  const { login, isLoading, error } = useAuthStore();
  
  const handleSubmit = async (data) => {
    try {
      await login(data.email, data.password);
      // Redirect to dashboard
    } catch (error) {
      // Handle error
    }
  };
}
```

2. **Backend Authentication**:
```ts
// src/routes/auth.ts
app.post('/login', async (c) => {
  const { email, password } = await c.req.json();
  
  // Validate credentials
  const user = await validateUser(email, password);
  
  if (!user) {
    return c.json({ success: false, error: 'Invalid credentials' }, 401);
  }
  
  // Generate JWT
  const token = generateJWT(user);
  
  return c.json({ success: true, token, user });
});
```

#### Protected Routes

```tsx
// src/components/auth/ProtectedRoute.tsx
import { useAuthStore } from '@/stores/auth-store';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuthStore();
  
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" />;
  }
  
  return <>{children}</>;
}
```

### State Management

#### Client State (Zustand)

```ts
// src/stores/example-store.ts
import { create } from 'zustand';

interface ExampleState {
  items: Item[];
  addItem: (item: Item) => void;
  removeItem: (id: string) => void;
}

export const useExampleStore = create<ExampleState>((set) => ({
  items: [],
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  removeItem: (id) => set((state) => ({ items: state.items.filter(item => item.id !== id) })),
}));
```

#### Server State (TanStack Query)

```ts
// src/hooks/use-example.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export function useExampleData() {
  return useQuery({
    queryKey: ['example'],
    queryFn: () => apiClient.get('/example'),
  });
}

export function useCreateExample() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data) => apiClient.post('/example', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['example'] });
    },
  });
}
```

---

## Testing

### Running Tests

#### Backend Tests

```bash
cd apps/api

# Run all tests
bun run test

# Run tests in watch mode
bun run test:watch

# Run tests with coverage
bun run test:coverage

# Run specific test files
bun test test/error-tracking.test.ts
bun test test/d1-file-storage.test.ts
bun test test/job-queue.test.ts
```

#### Frontend Tests

```bash
cd apps/web

# Run tests (if configured)
bun test
```

### Test Structure

#### Backend Test Files

Test files are located in the `test/` directory:

- **`error-tracking.test.ts`**: Error handling tests
- **`d1-file-storage.test.ts`**: File storage functionality
- **`job-queue.test.ts`**: Job queue implementation
- **`cloudflare-native-integration.test.ts`**: Cloudflare integration tests

#### Writing Tests

```ts
// test/example.test.ts
import { describe, it, expect } from 'bun:test';
import { app } from '../src/index';

describe('API Endpoints', () => {
  it('should return health check', async () => {
    const response = await app.request('/health');
    const data = await response.json();
    
    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
  });
});
```

### Test Utilities

#### Mock Functions

```ts
// test/utils/mocks.ts
export const mockUser = {
  id: '1',
  name: 'Test User',
  email: 'test@example.com',
};

export const mockContent = {
  id: '1',
  title: 'Test Content',
  author: 'Test Author',
};
```

#### Test Database

For integration tests, use an in-memory database:

```ts
// test/utils/db.ts
import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';

const sqlite = new Database(':memory:');
export const testDb = drizzle(sqlite);
```

---

## Deployment

### Prerequisites

1. **Cloudflare Account**: Sign up at [cloudflare.com](https://dash.cloudflare.com/sign-up)
2. **Wrangler CLI**: Install and authenticate
3. **Environment Variables**: Configure production environment

### Production Deployment

#### 1. Configure Production Environment

```bash
cd apps/api

# Copy production environment file
cp .env.production.example .env.production

# Configure production variables
# - Set JWT secrets
# - Configure database IDs
# - Set production URLs
```

#### 2. Build the Application

```bash
# Build both frontend and backend
bun run build

# Or build individually
cd apps/api && bun run build
cd apps/web && bun run build
```

#### 3. Deploy Backend

```bash
# Deploy to Cloudflare Workers
bun run deploy:prod

# Or use wrangler directly
wrangler deploy --env production
```

#### 4. Deploy Frontend

The frontend can be deployed to:

- **Cloudflare Pages**
- **Vercel**
- **Netlify**
- **Any static hosting service**

#### 5. Run Production Migrations

```bash
cd apps/api

# Apply migrations to production database
bun run db:migrate:prod
```

### Environment Configuration

#### Production Environment Variables

```env
# Production API Configuration
ENVIRONMENT=production
FRONTEND_URL=https://your-domain.com

# Database
DB_NAME=readwise-production
DB_ID=your-production-d1-database-id

# Authentication
JWT_SECRET=your-production-jwt-secret
JWT_REFRESH_SECRET=your-production-jwt-refresh-secret

# Cloudflare
CF_ACCOUNT_ID=your-cloudflare-account-id
CF_API_TOKEN=your-cloudflare-api-token
```

### CI/CD Setup

#### GitHub Actions

The project includes GitHub Actions workflows for automated deployment:

1. **Development Workflow**: `/.github/workflows/development.yml`
2. **Production Workflow**: `/.github/workflows/production.yml`

#### Deployment Steps

1. **Push to Repository**: Changes trigger workflows
2. **Build Process**: Automated build and test
3. **Deployment**: Automatic deployment to Cloudflare
4. **Database Migrations**: Automatic migration execution

#### Manual Deployment

```bash
# Deploy specific environment
bun run deploy:prod

# Verify deployment
curl https://your-api.workers.dev/health
```

---

## Troubleshooting

### Common Issues

#### 1. Development Server Won't Start

**Problem**: `bun run dev` fails to start

**Solutions**:
```bash
# Check Node.js version
node --version

# Check Bun version
bun --version

# Reinstall dependencies
rm -rf node_modules
bun install

# Check port availability
lsof -i :8080  # Check if port is in use
```

#### 2. Database Connection Issues

**Problem**: Database operations fail

**Solutions**:
```bash
# Check if database exists
bun run db:studio

# Re-run migrations
bun run db:migrate

# Check environment variables
# Verify DB_ID and other database settings
```

#### 3. Authentication Problems

**Problem**: JWT authentication fails

**Solutions**:
```bash
# Check JWT secret configuration
# Verify JWT_SECRET in environment variables

# Clear browser storage
# Remove old tokens from localStorage

# Check token expiration
# Tokens expire after 24 hours by default
```

#### 4. CORS Issues

**Problem**: Cross-origin requests blocked

**Solutions**:
```bash
# Check FRONTEND_URL in backend .env
# Verify CORS configuration in middleware/cors.ts

# Development: Both apps should run on localhost
# Frontend: http://localhost:8080
# Backend: http://localhost:8787
```

#### 5. Build Failures

**Problem**: `bun run build` fails

**Solutions**:
```bash
# Check TypeScript errors
bun run typecheck

# Check linting errors
bun run lint

# Clean build cache
rm -rf dist .turbo
bun run build
```

### Debugging Tools

#### Browser Developer Tools

1. **Network Tab**: Check API requests and responses
2. **Console Tab**: View JavaScript errors and logs
3. **Application Tab**: Inspect localStorage and cookies
4. **Sources Tab**: Set breakpoints and debug code

#### Backend Debugging

```ts
// Add debug logging
console.log('Debug info:', variable);

// Check environment variables
console.log('Environment:', process.env.NODE_ENV);
console.log('JWT Secret exists:', !!process.env.JWT_SECRET);
```

#### Frontend Debugging

```tsx
// Use React DevTools
// Install browser extension for React debugging

// Add debug hooks
import { useEffect } from 'react';

useEffect(() => {
  console.log('Component state:', state);
}, [state]);
```

### Performance Issues

#### Slow Development Server

**Causes and Solutions**:
```bash
# Large node_modules
# Exclude from antivirus scanning

# File watcher issues
# Increase file watcher limits
echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf

# Memory issues
# Increase Node.js memory limit
NODE_OPTIONS="--max-old-space-size=4096"
```

#### Slow Build Times

**Causes and Solutions**:
```bash
# Large bundle size
# Check bundle analyzer output
bun run build --analyze

# Unnecessary dependencies
# Review package.json for unused packages

# TypeScript compilation
# Enable incremental compilation
# Check tsconfig.json settings
```

### Database Issues

#### Migration Problems

**Problem**: Migrations fail or don't apply

**Solutions**:
```bash
# Check migration status
bun run db:studio

# Reset database (development only)
rm -f .wrangler/state/v3/db/*.sqlite

# Re-run migrations
bun run db:migrate
```

#### Query Performance

**Problem**: Slow database queries

**Solutions**:
```ts
// Add indexes to frequently queried columns
// Check query execution plans
// Use database studio to analyze performance
```

### API Issues

#### 404 Errors

**Problem**: API endpoints return 404

**Solutions**:
```bash
# Check route registration in src/index.ts
# Verify route paths and HTTP methods
# Check middleware that might block requests
```

#### 500 Errors

**Problem**: Internal server errors

**Solutions**:
```bash
# Check server logs
# Add error handling and logging
# Verify environment variables
# Check database connections
```

### Authentication Issues

#### Token Problems

**Problem**: JWT tokens not working

**Solutions**:
```bash
# Check token format
# Verify JWT_SECRET configuration
# Check token expiration
# Clear browser storage and re-login
```

#### Session Issues

**Problem**: User sessions not persisting

**Solutions**:
```bash
# Check localStorage configuration
# Verify Zustand persistence setup
# Check for storage quota issues
# Review authentication flow
```

---

## Best Practices

### Code Organization

#### File Naming

- **Components**: PascalCase (`UserProfile.tsx`)
- **Utilities**: camelCase (`formatDate.ts`)
- **Styles**: kebab-case (`button-styles.css`)
- **Tests**: `.test.ts` or `.spec.ts` suffix

#### Directory Structure

```
src/
├── components/     # Reusable components
│   ├── ui/        # UI primitives
│   └── features/  # Feature-specific components
├── pages/         # Route components
├── hooks/         # Custom hooks
├── stores/        # State management
├── lib/           # Utilities and helpers
├── types/         # Type definitions
└── assets/        # Static assets
```

### TypeScript Best Practices

#### Type Definitions

```ts
// Use specific types instead of any
interface User {
  id: string;
  name: string;
  email: string;
}

// Use type aliases for complex types
type UserRole = 'admin' | 'user' | 'guest';

// Use utility types
type PartialUser = Partial<User>;
type RequiredUser = Required<User>;
```

#### Component Props

```tsx
// Define prop types explicitly
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

// Use defaultProps or default values
export function Button({ 
  children, 
  onClick, 
  variant = 'primary',
  disabled = false 
}: ButtonProps) {
  // Component implementation
}
```

### React Best Practices

#### Component Design

```tsx
// Keep components small and focused
// Single responsibility principle

// Use memoization when needed
import { useMemo, useCallback } from 'react';

const expensiveValue = useMemo(() => {
  return heavyCalculation(data);
}, [data]);

const handleClick = useCallback((id) => {
  // Handle click
}, [dependencies]);
```

#### State Management

```tsx
// Use Zustand for global state
// Use React state for local component state
// Use TanStack Query for server state

// Avoid prop drilling
// Use context or state management for deep nesting
```

### API Design

#### RESTful Conventions

```ts
// Use proper HTTP methods
GET    /api/v1/content     // Get list
POST   /api/v1/content     // Create
GET    /api/v1/content/:id // Get single
PUT    /api/v1/content/:id // Update
DELETE /api/v1/content/:id // Delete

// Use consistent response format
{
  "success": boolean,
  "data": any,
  "message": string,
  "error": string
}
```

#### Error Handling

```ts
// Use proper HTTP status codes
// Return consistent error responses
// Log errors for debugging

app.onError((err, c) => {
  console.error('Error:', err);
  
  return c.json({
    success: false,
    error: err.message,
  }, 500);
});
```

### Security Best Practices

#### Input Validation

```ts
// Always validate input with Zod
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const data = schema.parse(requestBody);
```

#### Authentication

```ts
// Use secure JWT practices
// Set proper expiration times
// Use HTTPS in production
// Store secrets securely

const token = await new jose.SignJWT({ userId: user.id })
  .setProtectedHeader({ alg: 'HS256' })
  .setExpirationTime('24h')
  .sign(new TextEncoder().encode(process.env.JWT_SECRET));
```

#### CORS

```ts
// Configure CORS properly
// Only allow trusted origins
// Don't use wildcard (*) in production

app.use('*', cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));
```

### Performance Optimization

#### Frontend Optimization

```tsx
// Use memoization for expensive calculations
const memoizedValue = useMemo(() => {
  return expensiveCalculation(props.data);
}, [props.data]);

// Use virtualization for long lists
import { FixedSizeList as List } from 'react-window';

// Optimize images
<img 
  src={imageSrc} 
  loading="lazy" 
  alt="description"
  width="300"
  height="200"
/>
```

#### Backend Optimization

```ts
// Use database indexes
// Implement caching with Redis
// Optimize queries
// Use connection pooling

// Example: Add database index
export const content = sqliteTable('content', {
  // ... other fields
}, (table) => ({
  // Add index for frequently queried field
  titleIndex: index('title_idx').on(table.title),
}));
```

### Testing Best Practices

#### Unit Tests

```ts
// Test individual functions
// Use descriptive test names
// Test edge cases

describe('formatDate', () => {
  it('should format date correctly', () => {
    const date = new Date('2023-01-01');
    expect(formatDate(date)).toBe('January 1, 2023');
  });
  
  it('should handle null dates', () => {
    expect(formatDate(null)).toBe('');
  });
});
```

#### Integration Tests

```ts
// Test API endpoints
// Use test database
// Mock external dependencies

describe('Content API', () => {
  it('should create content', async () => {
    const response = await app.request('/api/v1/content', {
      method: 'POST',
      body: JSON.stringify({ title: 'Test' }),
      headers: { 'Content-Type': 'application/json' },
    });
    
    expect(response.status).toBe(201);
  });
});
```

### Git Best Practices

#### Commit Messages

```
# Use clear, descriptive messages
feat: add user registration endpoint
fix: resolve authentication bug
docs: update API documentation
test: add unit tests for content service
chore: update dependencies
```

#### Branching Strategy

```
main/master     # Production code
develop         # Development branch
feature/*       # Feature branches
bugfix/*        # Bug fix branches
hotfix/*        # Emergency fixes
```

#### Pull Requests

- Write clear PR descriptions
- Include screenshots for UI changes
- Test changes before submitting
- Follow code review process

---

## File Structure Reference

### Root Directory

```
readera-cloudflare/
├── apps/                 # Application packages
│   ├── api/             # Backend API
│   │   ├── src/         # Source code
│   │   │   ├── routes/  # API routes
│   │   │   ├── middleware/ # Request middleware
│   │   │   ├── db/      # Database schema and queries
│   │   │   ├── lib/     # Utilities
│   │   │   └── types/   # Type definitions
│   │   ├── scripts/     # Setup and utility scripts
│   │   ├── test/        # Test files
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── wrangler.toml # Cloudflare configuration
│   └── web/             # Frontend application
│       ├── src/         # Source code
│       │   ├── components/ # React components
│       │   │   ├── ui/  # UI primitives
│       │   │   └── common/ # Shared components
│       │   ├── pages/   # Page components
│       │   ├── stores/  # State management
│       │   ├── hooks/   # Custom hooks
│       │   ├── lib/     # Utilities and API client
│       │   ├── types/   # Type definitions
│       │   └── assets/  # Static assets
│       ├── public/      # Public assets
│       ├── package.json
│       ├── tsconfig.json
│       ├── vite.config.ts # Vite configuration
│       └── tailwind.config.ts # Tailwind CSS configuration
├── packages/            # Shared packages
│   ├── types/          # Shared TypeScript types
│   │   ├── package.json
│   │   └── src/
│   └── utils/          # Shared utilities
│       ├── package.json
│       └── src/
├── docs/               # Documentation
│   ├── API_GUIDE.md    # API documentation
│   ├── DEPLOYMENT.md   # Deployment guide
│   └── TROUBLESHOOTING.md # Troubleshooting guide
├── scripts/            # Build and deployment scripts
├── .gitignore          # Git ignore rules
├── .env.example        # Environment variables template
├── package.json        # Root package configuration
├── tsconfig.json       # TypeScript configuration
├── turbo.json          # Turborepo configuration
└── README.md          # Project documentation
```

### Key Files and Their Purposes

#### Backend Key Files

- **`apps/api/src/index.ts`**: Main application entry point
- **`apps/api/src/routes/`**: API route handlers
- **`apps/api/src/middleware/`**: Request middleware
- **`apps/api/src/db/schema.ts`**: Database schema definitions
- **`apps/api/src/db/queries.ts`**: Database query functions
- **`apps/api/wrangler.toml`**: Cloudflare Workers configuration
- **`apps/api/package.json`**: Backend dependencies and scripts

#### Frontend Key Files

- **`apps/web/src/main.tsx`**: React application entry point
- **`apps/web/src/App.tsx`**: Main App component with providers
- **`apps/web/src/router.tsx`**: Route configuration
- **`apps/web/src/components/`**: Reusable UI components
- **`apps/web/src/pages/`**: Page components
- **`apps/web/src/stores/`**: State management stores
- **`apps/web/src/lib/api-client.ts`**: API client for backend communication
- **`apps/web/vite.config.ts`**: Vite build configuration

#### Shared Files

- **`packages/types/src/index.ts`**: Shared TypeScript type definitions
- **`packages/utils/src/index.ts`**: Shared utility functions
- **`apps/api/src/lib/errors.ts`**: Shared error types
- **`apps/api/src/lib/validators.ts`**: Shared validation schemas

---

## Useful Commands

### Development Commands

```bash
# Start both frontend and backend
bun run dev

# Start only frontend
cd apps/web && bun run dev

# Start only backend
cd apps/api && bun run dev

# Run type checking
bun run typecheck

# Run linting
bun run lint

# Install all dependencies
bun install

# Clean build artifacts
bun run clean
```

### Backend Commands

```bash
# Development server
bun run dev

# Production build
bun run build

# Database operations
bun run db:generate    # Generate migration files
bun run db:migrate     # Apply migrations
bun run db:studio      # Open database studio
bun run db:seed        # Seed database

# Testing
bun run test          # Run tests
bun run test:watch    # Watch mode
bun run test:coverage # Coverage report

# Deployment
bun run deploy        # Deploy to staging
bun run deploy:prod   # Deploy to production
```

### Frontend Commands

```bash
# Development server
bun run dev

# Production build
bun run build

# Preview build
bun run preview

# Type checking
bun run typecheck

# Linting
bun run lint
```

### Database Commands

```bash
# Generate migration
cd apps/api
bun run db:generate

# Apply migrations
bun run db:migrate

# Open database studio
bun run db:studio

# Seed database
bun run db:seed

# Production migrations
bun run db:migrate:prod
```

### Testing Commands

```bash
# Backend tests
cd apps/api
bun run test
bun run test:watch
bun run test:coverage

# Run specific test files
bun test test/error-tracking.test.ts
bun test test/d1-file-storage.test.ts
bun test test/job-queue.test.ts
```

### Build and Deployment

```bash
# Build entire project
bun run build

# Build individual apps
cd apps/api && bun run build
cd apps/web && bun run build

# Deploy backend
bun run deploy
bun run deploy:prod

# Clean everything
bun run clean
```

### Package Management

```bash
# Install dependencies (Bun)
bun install

# Install dependencies (npm)
npm install

# Install dependencies (yarn)
yarn install

# Add new dependency
bun add package-name

# Remove dependency
bun remove package-name
```

### Development Tools

```bash
# Open database studio
cd apps/api && bun run db:studio

# Check TypeScript types
bun run typecheck

# Run ESLint
bun run lint

# Format code (if configured)
bun run format
```

---

## Getting Help

### Documentation

- **API Documentation**: Check `docs/API_GUIDE.md`
- **Deployment Guide**: See `docs/DEPLOYMENT.md`
- **Troubleshooting**: Refer to `docs/TROUBLESHOOTING.md`

### Code References

- **Frontend Components**: `apps/web/src/components/`
- **API Routes**: `apps/api/src/routes/`
- **Database Schema**: `apps/api/src/db/schema.ts`
- **Type Definitions**: `packages/types/src/index.ts`

### Community and Support

- **GitHub Issues**: Report bugs and request features
- **Pull Requests**: Contribute improvements
- **Code Reviews**: Get feedback on your changes

### Development Tips

1. **Use TypeScript**: Leverage type checking for better code quality
2. **Write Tests**: Always test your changes
3. **Follow Conventions**: Adhere to existing code patterns
4. **Document Changes**: Update documentation for new features
5. **Test Locally**: Verify changes before pushing
6. **Use Git Hooks**: Automate quality checks

Welcome to the Readera Cloudflare project! We're excited to have you on board. If you have any questions or need assistance, don't hesitate to reach out to the team.

Happy coding! 🚀