import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { title: 'Home', href: '/' },
    { title: 'Library', href: '/library' },
    { title: 'Reader', href: '/reader' },
    { title: 'Search', href: '/search' },
    { title: 'Profile', href: '/profile' },
  ]

  const supportLinks = [
    { title: 'Help Center', href: '/help' },
    { title: 'Documentation', href: '/docs' },
    { title: 'Privacy Policy', href: '/privacy' },
    { title: 'Terms of Service', href: '/terms' },
    { title: 'Contact Us', href: '/contact' },
  ]

  const socialLinks = [
    {
      title: 'Facebook',
      href: 'https://facebook.com/readwise',
      icon: Facebook,
    },
    {
      title: 'Twitter',
      href: 'https://twitter.com/readwise',
      icon: Twitter,
    },
    {
      title: 'Instagram',
      href: 'https://instagram.com/readewise',
      icon: Instagram,
    },
    {
      title: 'YouTube',
      href: 'https://youtube.com/readewise',
      icon: Youtube,
    },
  ]

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'support@readewise.com',
      href: 'mailto:support@readewise.com',
    },
    {
      icon: Phone,
      label: 'Support',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'San Francisco, CA',
    },
  ]

  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">
                  R
                </span>
              </div>
              <span className="font-display text-xl font-medium tracking-tight">
                ReadWise
              </span>
            </Link>
            <p className="text-sm text-muted-foreground mt-2 max-w-sm">
              Your intelligent reading companion. Discover, organize, and enjoy
              your digital library with ease.
            </p>
            <div className="flex space-x-4 mt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.title}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={social.title}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.title}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Support</h3>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link.title}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact Us</h3>
            <div className="space-y-3">
              {contactInfo.map((contact) => (
                <div key={contact.label} className="flex items-center space-x-3">
                  <contact.icon className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {contact.label}
                    </p>
                    {contact.href ? (
                      <a
                        href={contact.href}
                        className="text-sm hover:text-foreground transition-colors"
                      >
                        {contact.value}
                      </a>
                    ) : (
                      <p className="text-sm">{contact.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Newsletter */}
        <div className="bg-muted rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <h3 className="font-semibold text-foreground mb-2">
                Stay Updated
              </h3>
              <p className="text-sm text-muted-foreground">
                Subscribe to our newsletter for the latest features, book
                recommendations, and exclusive content.
              </p>
            </div>
            <div className="space-y-2">
              <form className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-3 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                  required
                />
                <Button type="submit" className="whitespace-nowrap">
                  Subscribe
                </Button>
              </form>
              <p className="text-xs text-muted-foreground">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-6 text-xs text-muted-foreground">
            <span>© {currentYear} ReadWise. All rights reserved.</span>
            <div className="flex space-x-4">
              <Link
                to="/privacy"
                className="hover:text-foreground transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="hover:text-foreground transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                to="/cookies"
                className="hover:text-foreground transition-colors"
              >
                Cookie Policy
              </Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-xs text-muted-foreground">
              Made with ❤️ for readers
            </span>
            <div className="flex space-x-2">
              <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full">
                Secure
              </span>
              <span className="px-2 py-1 text-xs bg-green-500/10 text-green-600 rounded-full">
                Fast
              </span>
              <span className="px-2 py-1 text-xs bg-blue-500/10 text-blue-600 rounded-full">
                Modern
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}