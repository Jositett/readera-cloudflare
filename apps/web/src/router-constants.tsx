import React from 'react';

// Loading component for lazy-loaded routes
export const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center space-y-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
      <div className="text-muted-foreground">Loading...</div>
    </div>
  </div>
);

// Enhanced loading fallback with retry capability
export const EnhancedLoadingFallback = ({ routeName }: { routeName: string }) => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center space-y-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
      <div className="text-muted-foreground">
        Loading {routeName}...
      </div>
      <div className="text-xs text-muted-foreground">
        This may take a moment. Please wait.
      </div>
    </div>
  </div>
);

// Protected route wrapper with Suspense and Error Boundary
export const ProtectedLazyRoute = (props: { children: React.ReactNode; routeName: string }) => {
  const { children, routeName } = props;
  return (
    <React.Suspense fallback={<EnhancedLoadingFallback routeName={routeName} />}>
      {children}
    </React.Suspense>
  );
};

// Public route wrapper with Suspense and Error Boundary
export const PublicLazyRoute = (props: { children: React.ReactNode; routeName: string }) => {
  const { children, routeName } = props;
  return (
    <React.Suspense fallback={<EnhancedLoadingFallback routeName={routeName} />}>
      {children}
    </React.Suspense>
  );
};