/**
 * Main Layout Component
 * Provides consistent layout structure for all pages
 */

import { Outlet } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout() {

  return (
    <div className="relative min-h-screen flex flex-col bg-background">
      <Header />
      <main 
        className="flex-1"
      >
        <Outlet />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
