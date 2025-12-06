import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { useAuthStore } from '@/stores/auth-store';

// Mock the auth store
vi.mock('@/stores/auth-store', () => ({
  useAuthStore: vi.fn(),
}));

const mockUseAuthStore = vi.mocked(useAuthStore);

// Mock router hooks
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useLocation: () => ({ pathname: '/dashboard', state: null }),
    Navigate: ({ to }: { to: string; replace?: boolean }) => {
      return <div data-testid="navigate">Navigate to {to}</div>;
    },
  };
});

const TestComponent = () => <div data-testid="protected-content">Protected Content</div>;

const renderWithProviders = (component: React.ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        {component}
      </BrowserRouter>
    </QueryClientProvider>
  );
};

describe('ProtectedRoute', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render children when user is authenticated', () => {
    mockUseAuthStore.mockReturnValue({
      isAuthenticated: true,
      isLoading: false,
      error: null,
    } as ReturnType<typeof useAuthStore>);

    renderWithProviders(<ProtectedRoute><TestComponent /></ProtectedRoute>);
    
    expect(screen.getByTestId('protected-content')).toBeDefined();
  });

  it('should show loading state when checking authentication', () => {
    mockUseAuthStore.mockReturnValue({
      isAuthenticated: false,
      isLoading: true,
      error: null,
    } as ReturnType<typeof useAuthStore>);

    renderWithProviders(<ProtectedRoute><TestComponent /></ProtectedRoute>);
    
    expect(screen.getByText('Checking authentication...')).toBeDefined();
  });

  it('should redirect to login when user is not authenticated', () => {
    mockUseAuthStore.mockReturnValue({
      isAuthenticated: false,
      isLoading: false,
      error: null,
    } as ReturnType<typeof useAuthStore>);

    renderWithProviders(<ProtectedRoute><TestComponent /></ProtectedRoute>);
    
    expect(screen.getByTestId('navigate')).toBeDefined();
    expect(screen.getByText('Navigate to /login')).toBeDefined();
  });

  it('should show error state when authentication fails', () => {
    mockUseAuthStore.mockReturnValue({
      isAuthenticated: false,
      isLoading: false,
      error: 'Invalid credentials',
    } as ReturnType<typeof useAuthStore>);

    renderWithProviders(<ProtectedRoute><TestComponent /></ProtectedRoute>);
    
    expect(screen.getByText('Authentication Error: Invalid credentials')).toBeDefined();
  });

  it('should not redirect when requireAuth is false and user is not authenticated', () => {
    mockUseAuthStore.mockReturnValue({
      isAuthenticated: false,
      isLoading: false,
      error: null,
    } as ReturnType<typeof useAuthStore>);

    renderWithProviders(
      <ProtectedRoute requireAuth={false}>
        <TestComponent />
      </ProtectedRoute>
    );
    
    expect(screen.getByTestId('protected-content')).toBeDefined();
  });

  it('should show custom fallback when provided and user is not authenticated', () => {
    mockUseAuthStore.mockReturnValue({
      isAuthenticated: false,
      isLoading: false,
      error: null,
    } as ReturnType<typeof useAuthStore>);

    const FallbackComponent = () => <div data-testid="fallback">Custom Fallback</div>;

    renderWithProviders(
      <ProtectedRoute requireAuth={false} fallback={<FallbackComponent />}>
        <TestComponent />
      </ProtectedRoute>
    );
    
    expect(screen.getByTestId('fallback')).toBeDefined();
  });
});