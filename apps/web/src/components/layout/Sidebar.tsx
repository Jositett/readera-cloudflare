import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  Home,
  Library,
  BookOpen,
  Search,
  Plus,
  Settings,
  User,
  LogOut,
  Book,
  FileText,
  Newspaper,
  Clock,
  Star,
  Bookmark,
  Eye,
  Code,
  SunMoon,
  Menu,
  X,
} from 'lucide-react'
import { useAuthStore } from '@/stores/auth-store'
import { useUIStore } from '@/stores/ui-store'
// import { useSidebar } from '@/components/ui/sidebar'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

const navigation = [
  {
    title: 'Main',
    items: [
      { name: 'Home', href: '/', icon: Home },
      { name: 'Library', href: '/library', icon: Library },
      { name: 'Reader', href: '/reader', icon: BookOpen },
      { name: 'Search', href: '/search', icon: Search },
    ],
  },
  {
    title: 'Content',
    items: [
      { name: 'Books', href: '/library?type=book', icon: Book },
      { name: 'Articles', href: '/library?type=article', icon: FileText },
      { name: 'Newsletters', href: '/library?type=newsletter', icon: Newspaper },
    ],
  },
  {
    title: 'Features',
    items: [
      { name: 'Highlights', href: '/highlights', icon: Star },
      { name: 'Bookmarks', href: '/bookmarks', icon: Bookmark },
      { name: 'Progress', href: '/progress', icon: Eye },
      { name: 'Reading Time', href: '/reading-time', icon: Clock },
    ],
  },
]

export function Sidebar() {
  const [, setScrolled] = useState(false)
  const location = useLocation()
  const { user, logout } = useAuthStore()
  const { theme } = useUIStore()
  const [isOpen, setIsOpen] = useState(true)
  
  const toggle = () => setIsOpen(!isOpen)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = async () => {
    await logout()
  }

  const handleThemeToggle = () => {
    useUIStore.getState().toggleTheme()
  }

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      <div
        className={cn(
          'fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={toggle}
      />

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-50 h-screen w-64 bg-background border-r transition-transform duration-300 ease-in-out',
          'transform',
          isOpen ? 'translate-x-0' : '-translate-x-full',
          'md:translate-x-0 md:static md:inset-0'
        )}
      >
        <div className="flex h-16 items-center justify-between border-b px-4">
          <Link to="/" className="flex items-center space-x-3">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">
                R
              </span>
            </div>
            <span className="font-display text-lg font-medium tracking-tight">
              ReadWise
            </span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={toggle}
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex flex-col h-[calc(100%-4rem)]">
          {/* Navigation */}
          <nav className="flex-1 px-4 py-4 space-y-1">
            {navigation.map((section) => (
              <div key={section.title} className="space-y-1">
                <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {section.title}
                </h3>
                {section.items.map((item) => {
                  const isActive = location.pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={cn(
                        'group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
                        isActive
                          ? 'bg-primary/10 text-foreground'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      )}
                    >
                      <item.icon
                        className={cn(
                          'mr-3 h-4 w-4',
                          isActive ? 'text-foreground' : 'text-muted-foreground'
                        )}
                      />
                      {item.name}
                    </Link>
                  )
                })}
              </div>
            ))}
          </nav>

          {/* User Section */}
          <div className="border-t p-4 space-y-4">
            {user ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user.avatar} alt={user.displayName} />
                    <AvatarFallback>
                      {user.displayName
                        ? user.displayName
                            .split(' ')
                            .map((n) => n[0])
                            .join('')
                            .toUpperCase()
                        : user.username
                            .split(' ')
                            .map((n) => n[0])
                            .join('')
                            .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">
                      {user.displayName}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label="User menu">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/profile">
                        <User className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/settings">
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Settings</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Sign out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <div className="space-y-2">
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/login">
                    <User className="mr-2 h-4 w-4" />
                    Sign In
                  </Link>
                </Button>
                <Button className="w-full" asChild>
                  <Link to="/register">
                    <Plus className="mr-2 h-4 w-4" />
                    Sign Up
                  </Link>
                </Button>
              </div>
            )}

            {/* Theme Toggle */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Theme</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleThemeToggle}
                aria-label="Toggle theme"
                className="rounded-full"
              >
                {theme === 'dark' ? (
                  <SunMoon className="h-5 w-5" />
                ) : (
                  <SunMoon className="h-5 w-5" />
                )}
              </Button>
            </div>

            {/* Quick Actions */}
            <div className="space-y-2">
              <Button className="w-full" asChild>
                <Link to="/upload">
                  <Plus className="mr-2 h-4 w-4" />
                  Upload Content
                </Link>
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/help">
                    <BookOpen className="mr-2 h-3 w-3" />
                    Help
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/docs">
                    <Code className="mr-2 h-3 w-3" />
                    Docs
                  </Link>
                </Button>
              </div>
            </div>

            {/* App Info */}
            <div className="text-xs text-muted-foreground space-y-1">
              <div className="flex items-center justify-between">
                <span>Version</span>
                <span className="font-mono">1.0.0</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Status</span>
                <span className="text-green-600 flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-1" />
                  Online
                </span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 md:hidden"
        onClick={toggle}
        aria-label="Open sidebar"
      >
        <Menu className="h-5 w-5" />
      </Button>
    </>
  )
}