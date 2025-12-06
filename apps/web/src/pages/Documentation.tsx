import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import {
  Rocket as RocketIcon,
  Database as DatabaseCogIcon,
  DatabaseZap as DatabaseZapIcon,
  Terminal as TerminalIcon,
  AlertCircle as AlertCircleIcon,
  CheckCircle as CheckCircleIcon,
  ExternalLink as ExternalLinkIcon,
  File as FileIcon,
  Users as UsersIcon,
  Plus as DatabasePlusIcon,
  Download as DownloadIcon,
  Mail as MailIcon,
  RefreshCw as DatabaseRefreshIcon,
} from 'lucide-react'

export default function DocumentationPage() {
  const [activeTab, setActiveTab] = useState('getting-started')

  const documentationSections = [
    {
      title: 'Getting Started',
      description: 'Learn the basics and get up and running quickly',
      icon: RocketIcon,
      color: 'text-blue-600',
      links: [
        { title: 'Installation Guide', description: 'Step-by-step installation instructions', href: '/docs/installation' },
        { title: 'Quick Start', description: 'Get started in 5 minutes', href: '/docs/quickstart' },
        { title: 'System Requirements', description: 'Check compatibility and requirements', href: '/docs/requirements' },
        { title: 'First Steps', description: 'Your first reading session', href: '/docs/first-steps' }
      ]
    },
    {
      title: 'User Guide',
      description: 'Comprehensive guide for all users',
      icon: DatabaseCogIcon,
      color: 'text-green-600',
      links: [
        { title: 'Content Management', description: 'Upload and organize your content', href: '/docs/content' },
        { title: 'Reading Experience', description: 'Enhance your reading workflow', href: '/docs/reading' },
        { title: 'Highlights & Notes', description: 'Master annotation features', href: '/docs/highlights' },
        { title: 'Progress Tracking', description: 'Monitor your reading progress', href: '/docs/progress' }
      ]
    },
    {
      title: 'Advanced Features',
      description: 'Unlock the full potential of ReadWise',
      icon: DatabaseZapIcon,
      color: 'text-yellow-600',
      links: [
        { title: 'Search & Discovery', description: 'Powerful search capabilities', href: '/docs/search' },
        { title: 'Customization', description: 'Personalize your experience', href: '/docs/customization' },
        { title: 'Integrations', description: 'Connect with other tools', href: '/docs/integrations' },
        { title: 'Automation', description: 'Automate your workflow', href: '/docs/automation' }
      ]
    },
    {
      title: 'API Reference',
      description: 'Complete API documentation for developers',
      icon: TerminalIcon,
      color: 'text-purple-600',
      links: [
        { title: 'Authentication', description: 'Secure API access', href: '/docs/api/auth' },
        { title: 'Content API', description: 'Manage content programmatically', href: '/docs/api/content' },
        { title: 'User API', description: 'User management endpoints', href: '/docs/api/users' },
        { title: 'Search API', description: 'Search and discovery endpoints', href: '/docs/api/search' }
      ]
    },
    {
      title: 'Troubleshooting',
      description: 'Find solutions to common issues',
      icon: AlertCircleIcon,
      color: 'text-orange-600',
      links: [
        { title: 'Common Issues', description: 'Solutions to frequent problems', href: '/docs/troubleshooting/common' },
        { title: 'Error Codes', description: 'Understanding error messages', href: '/docs/troubleshooting/errors' },
        { title: 'Performance', description: 'Optimization and performance tips', href: '/docs/troubleshooting/performance' },
        { title: 'Support', description: 'Get help from our team', href: '/docs/troubleshooting/support' }
      ]
    },
    {
      title: 'Best Practices',
      description: 'Learn industry best practices',
      icon: CheckCircleIcon,
      color: 'text-red-600',
      links: [
        { title: 'Content Organization', description: 'Optimal content management', href: '/docs/best-practices/organization' },
        { title: 'Reading Habits', description: 'Building effective reading routines', href: '/docs/best-practices/habits' },
        { title: 'Data Security', description: 'Protecting your reading data', href: '/docs/best-practices/security' },
        { title: 'Team Collaboration', description: 'Working with teams effectively', href: '/docs/best-practices/collaboration' }
      ]
    }
  ]

  const tutorials = [
    {
      title: 'Setting Up Your First Reading Project',
      description: 'Learn how to organize your content and set up your first reading project',
      duration: '15 minutes',
      level: 'Beginner',
      icon: DatabasePlusIcon,
      color: 'text-green-600'
    },
    {
      title: 'Mastering Highlights and Notes',
      description: 'Discover advanced techniques for creating and managing highlights',
      duration: '20 minutes',
      level: 'Intermediate',
      icon: DatabaseZapIcon,
      color: 'text-blue-600'
    },
    {
      title: 'Building Custom Reading Workflows',
      description: 'Create personalized workflows to enhance your reading experience',
      duration: '25 minutes',
      level: 'Advanced',
      icon: DatabaseCogIcon,
      color: 'text-purple-600'
    },
    {
      title: 'Integrating with External Tools',
      description: 'Connect ReadWise with your favorite productivity tools',
      duration: '30 minutes',
      level: 'Intermediate',
      icon: UsersIcon,
      color: 'text-orange-600'
    }
  ]

  const resources = [
    {
      title: 'Video Tutorials',
      description: 'Step-by-step video guides to help you get the most out of ReadWise',
      action: 'Watch Videos',
      link: '/tutorials',
      icon: DatabaseZapIcon
    },
    {
      title: 'Community Forum',
      description: 'Connect with other users and share tips and tricks',
      action: 'Join Community',
      link: '/community',
      icon: UsersIcon
    },
    {
      title: 'API Reference',
      description: 'Complete API documentation for developers',
      action: 'View API Docs',
      link: '/docs/api',
      icon: TerminalIcon
    },
    {
      title: 'Changelog',
      description: 'Stay updated with the latest features and improvements',
      action: 'View Changes',
      link: '/changelog',
      icon: DatabaseRefreshIcon
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <FileIcon className="h-4 w-4" />
              <span>Documentation</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Find everything you need to know about ReadWise. From getting started guides
              to advanced API documentation, we've got you covered.
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Whether you're a new user or an experienced developer, our comprehensive
              documentation will help you make the most of your reading experience.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link to="/docs/getting-started">
                  <RocketIcon className="mr-2 h-5 w-5" />
                  Getting Started
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/docs/api">
                  <TerminalIcon className="mr-2 h-5 w-5" />
                  API Documentation
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/community">
                  <UsersIcon className="mr-2 h-5 w-5" />
                  Community Forum
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Documentation Sections */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-6xl mx-auto">
            <TabsList className="grid grid-cols-3 lg:grid-cols-6">
              <TabsTrigger value="getting-started">
                <RocketIcon className="mr-2 h-4 w-4" />
                Getting Started
              </TabsTrigger>
              <TabsTrigger value="user-guide">
                <DatabaseCogIcon className="mr-2 h-4 w-4" />
                User Guide
              </TabsTrigger>
              <TabsTrigger value="advanced">
                <DatabaseZapIcon className="mr-2 h-4 w-4" />
                Advanced
              </TabsTrigger>
              <TabsTrigger value="api">
                <TerminalIcon className="mr-2 h-4 w-4" />
                API
              </TabsTrigger>
              <TabsTrigger value="troubleshooting">
                <AlertCircleIcon className="mr-2 h-4 w-4" />
                Troubleshooting
              </TabsTrigger>
              <TabsTrigger value="best-practices">
                <CheckCircleIcon className="mr-2 h-4 w-4" />
                Best Practices
              </TabsTrigger>
            </TabsList>

            {documentationSections.map((section, index) => (
              <TabsContent key={index} value={section.title.toLowerCase().replace(/\s+/g, '-')} className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-center space-x-3 mb-2">
                      <section.icon className={`h-6 w-6 ${section.color}`} />
                      <CardTitle className="text-2xl">{section.title}</CardTitle>
                    </div>
                    <CardDescription>{section.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {section.links.map((link, linkIndex) => (
                        <Card key={linkIndex} className="hover:shadow-lg transition-shadow">
                          <CardContent className="p-6">
                            <h3 className="font-semibold mb-2">{link.title}</h3>
                            <p className="text-sm text-muted-foreground mb-4">{link.description}</p>
                            <Button variant="outline" size="sm" asChild>
                              <Link to={link.href}>
                                Read Guide
                                <ExternalLinkIcon className="ml-2 h-4 w-4" />
                              </Link>
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Tutorials Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Step-by-Step
              <span className="text-primary"> Tutorials</span>
            </h2>
            <p className="text-xl text-muted-foreground">Follow our detailed tutorials to master ReadWise</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {tutorials.map((tutorial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-3">
                      <tutorial.icon className={`h-6 w-6 ${tutorial.color} mt-0.5`} />
                      <div>
                        <h3 className="font-semibold">{tutorial.title}</h3>
                        <p className="text-sm text-muted-foreground">{tutorial.description}</p>
                      </div>
                    </div>
                    <Badge variant="outline">{tutorial.level}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      <DownloadIcon className="mr-2 h-4 w-4 inline" />
                      {tutorial.duration}
                    </span>
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/tutorials/${index}`}>
                        Start Tutorial
                        <ExternalLinkIcon className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Additional
              <span className="text-primary"> Resources</span>
            </h2>
            <p className="text-xl text-muted-foreground">Supplementary materials to enhance your learning</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {resources.map((resource, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <resource.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{resource.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{resource.description}</p>
                  <Button variant="outline" asChild>
                    <Link to={resource.link}>
                      {resource.action}
                      <ExternalLinkIcon className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-2xl">Can't find what you're looking for?</CardTitle>
              <CardDescription>
                Our documentation is constantly updated. If you need help with something
                specific, don't hesitate to reach out to our support team.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link to="/community">
                  <UsersIcon className="mr-2 h-5 w-5" />
                  Ask the Community
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/contact">
                  <MailIcon className="mr-2 h-5 w-5" />
                  Contact Support
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/feedback">
                  <DatabasePlusIcon className="mr-2 h-5 w-5" />
                  Request Documentation
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}