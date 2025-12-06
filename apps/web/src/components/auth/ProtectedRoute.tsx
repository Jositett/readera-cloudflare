/**
 * Protected Route Component
 * Redirects to login if user is not authenticated
 * Provides loading states and error handling for authentication checks
 */

import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/stores/auth-store';
import { ROUTES } from '@/lib/constants';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean; // Allow optional authentication requirement
  fallback?: React.ReactNode; // Custom fallback component
}

export function ProtectedRoute({
  children,
  requireAuth = true,
  fallback
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, error } = useAuthStore();
  const location = useLocation();

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
          <p className="text-muted-foreground">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // Handle authentication errors
  if (error && requireAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-4">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Authentication Error: {error}
            </AlertDescription>
          </Alert>
          <div className="flex gap-2">
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
            >
              Retry
            </button>
            <a
              href={ROUTES.LOGIN}
              className="px-4 py-2 bg-muted text-muted-foreground rounded-md hover:bg-muted/80"
            >
              Go to Login
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated and auth is required
  if (!isAuthenticated && requireAuth) {
    // Redirect to login, but save the attempted URL
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  // Show custom fallback if provided and user is not authenticated
  if (!isAuthenticated && !requireAuth && fallback) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
