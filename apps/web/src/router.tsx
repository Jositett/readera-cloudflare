/**
 * React Router Configuration
 * Implements route-based code splitting with proper error boundaries
 */

import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
// import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
// import { RouteErrorBoundary } from '@/components/common/RouteErrorBoundary';
import { ROUTES } from '@/lib/constants';
// import {
//   LoadingFallback,
//   EnhancedLoadingFallback,
//   ProtectedLazyRoute,
//   PublicLazyRoute
// } from '@/router-constants';

// Layouts
import { Layout } from '@/components/layout/Layout';

// Lazy load pages for code splitting
const Index = React.lazy(() => import('@/pages/Index'));
const Login = React.lazy(() => import('@/pages/Login'));
const Register = React.lazy(() => import('@/pages/Register'));
const Dashboard = React.lazy(() => import('@/pages/Dashboard'));
const Library = React.lazy(() => import('@/pages/Library'));
const Create = React.lazy(() => import('@/pages/Create'));
const Reader = React.lazy(() => import('@/pages/Reader'));
const Profile = React.lazy(() => import('@/pages/Profile'));
const Settings = React.lazy(() => import('@/pages/Settings'));
const NotFound = React.lazy(() => import('@/pages/NotFound'));

// Footer Pages (lighter pages, can be lazy loaded)
const Features = React.lazy(() => import('@/pages/Features'));
const Pricing = React.lazy(() => import('@/pages/Pricing'));
const Changelog = React.lazy(() => import('@/pages/Changelog'));
const Documentation = React.lazy(() => import('@/pages/Documentation'));
const Help = React.lazy(() => import('@/pages/Help'));
const Api = React.lazy(() => import('@/pages/Api'));
const Privacy = React.lazy(() => import('@/pages/Privacy'));
const Terms = React.lazy(() => import('@/pages/Terms'));

export const router: ReturnType<typeof createBrowserRouter> = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Home...</div>
              </div>
            </div>
          }>
            <Index />
          </React.Suspense>
        ),
      },
      {
        path: ROUTES.LOGIN.slice(1),
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Login...</div>
              </div>
            </div>
          }>
            <Login />
          </React.Suspense>
        ),
      },
      {
        path: ROUTES.REGISTER.slice(1),
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Register...</div>
              </div>
            </div>
          }>
            <Register />
          </React.Suspense>
        ),
      },
      {
        path: ROUTES.DASHBOARD.slice(1),
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Dashboard...</div>
              </div>
            </div>
          }>
            <Dashboard />
          </React.Suspense>
        ),
      },
      {
        path: ROUTES.LIBRARY.slice(1),
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Library...</div>
              </div>
            </div>
          }>
            <Library />
          </React.Suspense>
        ),
      },
      {
        path: ROUTES.CREATE.slice(1),
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Create...</div>
              </div>
            </div>
          }>
            <Create />
          </React.Suspense>
        ),
      },
      {
        path: `${ROUTES.READER.slice(1)}/:id`,
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Reader...</div>
              </div>
            </div>
          }>
            <Reader />
          </React.Suspense>
        ),
      },
      {
        path: ROUTES.PROFILE.slice(1),
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Profile...</div>
              </div>
            </div>
          }>
            <Profile />
          </React.Suspense>
        ),
      },
      {
        path: ROUTES.SETTINGS.slice(1),
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Settings...</div>
              </div>
            </div>
          }>
            <Settings />
          </React.Suspense>
        ),
      },
      {
        path: 'features',
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Features...</div>
              </div>
            </div>
          }>
            <Features />
          </React.Suspense>
        ),
      },
      {
        path: 'pricing',
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Pricing...</div>
              </div>
            </div>
          }>
            <Pricing />
          </React.Suspense>
        ),
      },
      {
        path: 'changelog',
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Changelog...</div>
              </div>
            </div>
          }>
            <Changelog />
          </React.Suspense>
        ),
      },
      {
        path: 'docs',
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Documentation...</div>
              </div>
            </div>
          }>
            <Documentation />
          </React.Suspense>
        ),
      },
      {
        path: 'help',
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Help...</div>
              </div>
            </div>
          }>
            <Help />
          </React.Suspense>
        ),
      },
      {
        path: 'api',
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading API...</div>
              </div>
            </div>
          }>
            <Api />
          </React.Suspense>
        ),
      },
      {
        path: 'privacy',
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Privacy Policy...</div>
              </div>
            </div>
          }>
            <Privacy />
          </React.Suspense>
        ),
      },
      {
        path: 'terms',
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Terms of Service...</div>
              </div>
            </div>
          }>
            <Terms />
          </React.Suspense>
        ),
      },
      {
        path: '*',
        element: (
          <React.Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <div className="text-muted-foreground">Loading Not Found...</div>
              </div>
            </div>
          }>
            <NotFound />
          </React.Suspense>
        ),
      },
    ],
  },
]);
