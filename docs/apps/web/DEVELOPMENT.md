# ReadWise Frontend - Developer Guide

## Project Overview

**readewise-web** is the frontend submodule for the ReadWise platform - a modern reading application built with React 18, Vite 5, TypeScript, and Tailwind CSS. This guide provides everything you need to get started with development.

---

## 🚀 Quick Start

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Git**: Latest version

### Initial Setup

```bash
# Clone the repository
git clone <repository-url>
cd readewise-web

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

---

## 📁 Project Architecture

### Directory Structure

```
src/
├── assets/          # Static assets (images, fonts)
├── components/      # React components
│   ├── ui/         # shadcn/ui base components
│   ├── layout/     # Layout components (Header, Sidebar, Footer)
│   ├── auth/       # Authentication components
│   ├── content/    # Content management components
│   ├── reader/     # Reader interface components
│   ├── profile/    # User profile components
│   └── common/     # Shared/common components
├── hooks/          # Custom React hooks
├── lib/            # Utility libraries and helpers
├── pages/          # Page components (route views)
├── stores/         # Zustand state management stores
├── styles/         # Global styles and themes
└── types/          # TypeScript type definitions
```

### Key Technologies

- **React 18**: UI framework with concurrent features
- **Vite 5**: Fast build tool and dev server
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: High-quality component library
- **React Router**: Client-side routing
- **Zustand**: Lightweight state management
- **TanStack Query**: Data fetching and caching
- **Zod**: Schema validation
- **React Hook Form**: Form management

---

## 🛠️ Development Workflow

### Available Scripts

```bash
# Development
npm run dev              # Start dev server (port 3000)
npm run build            # Build for production
npm run preview          # Preview production build

# Code Quality
npm run lint             # Run ESLint
npm run typecheck        # Check TypeScript types

# Testing
npm run test             # Run unit tests
npm run test:ui          # Run tests with UI
npm run test:coverage    # Generate coverage report
```

### Environment Variables

Create a `.env.local` file:

```env
VITE_API_URL=http://localhost:8787
VITE_APP_NAME=ReadWise
VITE_APP_VERSION=1.0.0
```

---

## 🎨 Component Development

### Using shadcn/ui Components

Install components as needed:

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add dropdown-menu
```

### Component Structure

```tsx
// src/components/example/ExampleComponent.tsx
import { Button } from '@/components/ui/button';
import { useExample } from '@/hooks/useExample';

interface ExampleComponentProps {
  title: string;
  onAction?: () => void;
}

export function ExampleComponent({ title, onAction }: ExampleComponentProps) {
  const { data, isLoading } = useExample();

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold">{title}</h2>
      <Button onClick={onAction}>Action</Button>
    </div>
  );
}
```

### Styling Guidelines

1. **Use Tailwind utility classes** for styling
2. **Follow the design system** defined in `tailwind.config.ts`
3. **Use CSS variables** for theme colors
4. **Prefer composition** over custom CSS
5. **Keep components responsive** (mobile-first approach)

```tsx
// Good: Tailwind utilities with responsive design
<div className="flex flex-col md:flex-row gap-4 p-4 md:p-6">
  <div className="w-full md:w-1/2">Content</div>
</div>

// Avoid: Inline styles
<div style={{ display: 'flex', padding: '16px' }}>Content</div>
```

---

## 🔌 API Integration

### Using the API Client

```tsx
import { api } from '@/lib/api-client';
import { useQuery, useMutation } from '@tanstack/react-query';

// Fetching data
function useContent() {
  return useQuery({
    queryKey: ['content'],
    queryFn: () => api.getContent(),
  });
}

// Mutating data
function useCreateContent() {
  return useMutation({
    mutationFn: (data) => api.createContent(data),
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['content'] });
    },
  });
}
```

### Error Handling

```tsx
const { data, error, isLoading } = useContent();

if (error) {
  return <ErrorState message={error.message} />;
}

if (isLoading) {
  return <LoadingSpinner />;
}

return <ContentDisplay data={data} />;
```

---

## 🗄️ State Management

### Zustand Store Pattern

```typescript
// src/stores/example-store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ExampleState {
  items: Item[];
  selectedItem: Item | null;
  addItem: (item: Item) => void;
  selectItem: (id: string) => void;
  clearSelection: () => void;
}

export const useExampleStore = create<ExampleState>()(
  persist(
    (set, get) => ({
      items: [],
      selectedItem: null,

      addItem: (item) =>
        set((state) => ({
          items: [...state.items, item],
        })),

      selectItem: (id) =>
        set((state) => ({
          selectedItem: state.items.find((item) => item.id === id) || null,
        })),

      clearSelection: () =>
        set({ selectedItem: null }),
    }),
    {
      name: 'example-storage',
      partialize: (state) => ({ items: state.items }),
    }
  )
);
```

### Using Stores in Components

```tsx
function ExampleComponent() {
  const { items, selectedItem, selectItem } = useExampleStore();

  return (
    <div>
      {items.map((item) => (
        <div
          key={item.id}
          onClick={() => selectItem(item.id)}
          className={selectedItem?.id === item.id ? 'selected' : ''}
        >
          {item.name}
        </div>
      ))}
    </div>
  );
}
```

---

## 🧪 Testing

### Unit Testing with Vitest

```typescript
// src/components/ExampleComponent.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ExampleComponent } from './ExampleComponent';

describe('ExampleComponent', () => {
  it('renders title correctly', () => {
    render(<ExampleComponent title="Test Title" />);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });

  it('calls onAction when button is clicked', async () => {
    const onAction = vi.fn();
    render(<ExampleComponent title="Test" onAction={onAction} />);
    
    const button = screen.getByRole('button');
    await userEvent.click(button);
    
    expect(onAction).toHaveBeenCalledOnce();
  });
});
```

---

## 🎯 Best Practices

### Code Organization

1. **One component per file**
2. **Group related files together**
3. **Use index files for clean imports**
4. **Keep components small and focused**
5. **Extract business logic to custom hooks**

### TypeScript Guidelines

```typescript
// Use explicit types for props
interface ComponentProps {
  title: string;
  count: number;
  onUpdate: (value: number) => void;
}

// Use type inference for simple variables
const items = [1, 2, 3]; // inferred as number[]

// Use utility types
type PartialProps = Partial<ComponentProps>;
type RequiredProps = Required<ComponentProps>;
type PickedProps = Pick<ComponentProps, 'title' | 'count'>;
```

### Performance Optimization

```tsx
// Memoize expensive computations
const sortedItems = useMemo(
  () => items.sort((a, b) => a.name.localeCompare(b.name)),
  [items]
);

// Memoize callbacks
const handleClick = useCallback(
  (id: string) => {
    console.log('Clicked:', id);
  },
  []
);

// Lazy load routes
const Dashboard = lazy(() => import('./pages/Dashboard'));
```

### Accessibility

```tsx
// Always include ARIA labels
<button aria-label="Close dialog" onClick={onClose}>
  <X className="h-4 w-4" />
</button>

// Use semantic HTML
<nav aria-label="Main navigation">
  <ul>
    <li><a href="/home">Home</a></li>
  </ul>
</nav>

// Keyboard navigation
<div
  role="button"
  tabIndex={0}
  onKeyDown={(e) => e.key === 'Enter' && handleAction()}
>
  Interactive element
</div>
```

---

## 🐛 Debugging

### Development Tools

1. **React DevTools**: Inspect component hierarchy
2. **TanStack Query DevTools**: Monitor API calls and cache
3. **Vite DevTools**: Check build performance
4. **Browser DevTools**: Network, Console, Performance tabs

### Common Issues

**Issue: Components not updating**
```tsx
// ✅ Use functional updates with useState
setCount((prev) => prev + 1);

// ❌ Avoid direct state mutation
count++; // Won't trigger re-render
```

**Issue: Stale closures in useEffect**
```tsx
// ✅ Include all dependencies
useEffect(() => {
  doSomething(value);
}, [value]);

// ❌ Missing dependencies
useEffect(() => {
  doSomething(value);
}, []); // ESLint will warn
```

---

## 📦 Build & Deployment

### Production Build

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

### Build Output

```
dist/
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── ... (chunked files)
├── index.html
└── manifest.json
```

### Environment-Specific Builds

```bash
# Build for staging
VITE_API_URL=https://staging-api.example.com npm run build

# Build for production
VITE_API_URL=https://api.example.com npm run build
```

---

## 🔐 Security Best Practices

1. **Never commit secrets** to version control
2. **Use environment variables** for sensitive data
3. **Validate all user inputs** with Zod schemas
4. **Sanitize user-generated content** before rendering
5. **Use HTTPS** in production
6. **Implement CSP headers** via server configuration
7. **Keep dependencies updated** regularly

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [TanStack Query Documentation](https://tanstack.com/query)
- [Zustand Documentation](https://github.com/pmndrs/zustand)

---

## 🆘 Getting Help

- **Internal Documentation**: Check `/docs` folder
- **Team Chat**: Ask in #frontend-help channel
- **GitHub Issues**: Report bugs and request features
- **Code Reviews**: Request feedback on pull requests

---

**Last Updated**: 2025-12-01
**Maintained by**: ReadWise Frontend Team
