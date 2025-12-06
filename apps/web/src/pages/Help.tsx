import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import {
  Users as UsersIcon,
  Settings as SettingsIcon,
  ExternalLink as ExternalLinkIcon,
  File as FileIcon,
  Database as DatabaseIcon,
  Mail as MailIcon,
  Sparkles as SparklesIcon,
  AlertCircle as AlertCircleIcon,
  Terminal as TerminalIcon,
  Zap as DatabaseZapIcon,
} from 'lucide-react'

export default function HelpPage() {
  const [activeTab, setActiveTab] = useState('getting-started')

  const faqs = [
    {
      q: 'How do I upload my first book?',
      a: 'To upload a book, go to the Content page and click the "Upload Content" button. You can upload EPUB, PDF, and other supported formats. The file will be processed and added to your library automatically.'
    },
    {
      q: 'Can I access ReadWise on mobile devices?',
      a: 'Yes! ReadWise is fully responsive and works on all devices. You can also download our mobile app from the App Store or Google Play.'
    },
    {
      q: 'How do I create highlights and bookmarks?',
      a: 'While reading any content, simply select the text you want to highlight. A toolbar will appear allowing you to create highlights, add notes, or bookmark the section.'
    },
    {
      q: 'How do I change my reading settings?',
      a: 'Go to Settings > Reading to customize your reading experience. You can adjust font size, theme, line height, and other preferences.'
    },
    {
      q: 'What file formats are supported?',
      a: 'We support EPUB, PDF, and HTML formats. For the best reading experience, we recommend using EPUB files when possible.'
    },
    {
      q: 'How do I share my highlights?',
      a: 'You can share highlights from the Highlights page. Select the highlight you want to share and click the share button to copy a link or export to various formats.'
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
      title: 'Documentation',
      description: 'Comprehensive guides and API documentation for all users',
      action: 'Read Documentation',
      link: '/docs',
      icon: FileIcon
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
    }
  ]

  const supportOptions = [
    {
      title: 'Contact Support',
      description: 'Get help from our dedicated support team',
      icon: MailIcon,
      link: '/contact',
      color: 'text-blue-600'
    },
    {
      title: 'Report a Bug',
      description: 'Help us improve by reporting issues',
      icon: AlertCircleIcon,
      link: '/bugs',
      color: 'text-orange-600'
    },
    {
      title: 'Request Feature',
      description: 'Suggest new features and improvements',
      icon: DatabaseIcon,
      link: '/features',
      color: 'text-green-600'
    },
    {
      title: 'Community Help',
      description: 'Get help from other users',
      icon: UsersIcon,
      link: '/community',
      color: 'text-purple-600'
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <DatabaseIcon className="h-4 w-4" />
              <span>Help Center</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              How can we help you today?
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Find answers to common questions, get started with our guides,
              or connect with our support team. We're here to help you make
              the most of your ReadWise experience.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link to="/docs">
                  <FileIcon className="mr-2 h-5 w-5" />
                  Getting Started
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/community">
                  <UsersIcon className="mr-2 h-5 w-5" />
                  Community Forum
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/contact">
                  <MailIcon className="mr-2 h-5 w-5" />
                  Contact Support
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Help Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-6xl mx-auto">
            <TabsList className="grid grid-cols-3">
              <TabsTrigger value="getting-started">
                <SparklesIcon className="mr-2 h-4 w-4" />
                Getting Started
              </TabsTrigger>
              <TabsTrigger value="faq">
                <DatabaseIcon className="mr-2 h-4 w-4" />
                FAQ
              </TabsTrigger>
              <TabsTrigger value="support">
                <SettingsIcon className="mr-2 h-4 w-4" />
                Support
              </TabsTrigger>
            </TabsList>

            <TabsContent value="getting-started" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Getting Started with ReadWise</CardTitle>
                  <CardDescription>
                    Learn the basics and get up and running quickly
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Your First Steps</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Welcome to ReadWise! Here's what you need to know to get started:
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        <li>• <strong>Create your account:</strong> Sign up and verify your email</li>
                        <li>• <strong>Upload content:</strong> Add your first book or document</li>
                        <li>• <strong>Start reading:</strong> Explore the reading interface</li>
                        <li>• <strong>Customize settings:</strong> Adjust preferences to your liking</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Quick Tips</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium mb-2">Navigation</h4>
                          <p className="text-sm text-muted-foreground">
                            Use the sidebar to navigate between different sections of ReadWise.
                            Your content, highlights, and settings are all easily accessible.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Reading Experience</h4>
                          <p className="text-sm text-muted-foreground">
                            Customize your reading experience with different themes, fonts,
                            and layouts. Find these options in Settings &gt; Reading.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Highlights & Notes</h4>
                          <p className="text-sm text-muted-foreground">
                            Highlight important passages and add notes while you read.
                            All your highlights are saved and can be exported or shared.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Progress Tracking</h4>
                          <p className="text-sm text-muted-foreground">
                            ReadWise automatically tracks your reading progress.
                            View your stats and set reading goals in the Progress section.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">System Requirements</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium mb-2">Web Browser</h4>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li>• Chrome 90+</li>
                            <li>• Firefox 88+</li>
                            <li>• Safari 14+</li>
                            <li>• Edge 90+</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Mobile</h4>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li>• iOS 14+</li>
                            <li>• Android 8+</li>
                            <li>• Responsive web interface</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="faq" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Frequently Asked Questions</CardTitle>
                  <CardDescription>
                    Find answers to common questions about using ReadWise
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {faqs.map((faq, index) => (
                      <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold mb-2">{faq.q}</h3>
                              <p className="text-sm text-muted-foreground">{faq.a}</p>
                            </div>
                            <Badge variant="outline">Answer</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="support" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Support Options</CardTitle>
                  <CardDescription>
                    Get help when you need it through our various support channels
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-semibold mb-4">Quick Help</h3>
                      <div className="space-y-4">
                        {supportOptions.map((option, index) => (
                          <Card key={index} className="hover:shadow-lg transition-shadow">
                            <CardContent className="p-6">
                              <div className="flex items-start justify-between">
                                <div className="flex items-start space-x-3">
                                  <option.icon className={`h-6 w-6 ${option.color} mt-0.5`} />
                                  <div>
                                    <h4 className="font-semibold">{option.title}</h4>
                                    <p className="text-sm text-muted-foreground">{option.description}</p>
                                  </div>
                                </div>
                                <Button variant="outline" size="sm" asChild>
                                  <Link to={option.link}>
                                    Get Help
                                    <ExternalLinkIcon className="ml-2 h-4 w-4" />
                                  </Link>
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-4">Contact Information</h3>
                      <Card className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-6 space-y-4">
                          <div className="flex items-center space-x-3">
                            <MailIcon className="h-5 w-5 text-primary" />
                            <div>
                              <span className="font-medium">Email Support</span>
                              <p className="text-sm text-muted-foreground">support@readewise.com</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <DatabaseIcon className="h-5 w-5 text-primary" />
                            <div>
                              <span className="font-medium">Business Hours</span>
                              <p className="text-sm text-muted-foreground">Monday - Friday, 9 AM - 6 PM PST</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <UsersIcon className="h-5 w-5 text-primary" />
                            <div>
                              <span className="font-medium">Community</span>
                              <p className="text-sm text-muted-foreground">Join our Discord community for peer support</p>
                            </div>
                          </div>
                          <div className="bg-muted p-4 rounded-lg">
                            <h4 className="font-medium mb-2">Response Times</h4>
                            <p className="text-sm text-muted-foreground">
                              We typically respond to support requests within 24 hours.
                              For urgent issues, please include "URGENT" in your subject line.
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Helpful
              <span className="text-primary"> Resources</span>
            </h2>
            <p className="text-xl text-muted-foreground">Additional resources to help you succeed with ReadWise</p>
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
              <CardTitle className="text-2xl">Still Need Help?</CardTitle>
              <CardDescription>
                Our support team is ready to help you with any questions or issues you may have.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link to="/contact">
                  <MailIcon className="mr-2 h-5 w-5" />
                  Contact Support
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/community">
                  <UsersIcon className="mr-2 h-5 w-5" />
                  Join Community
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/docs">
                  <FileIcon className="mr-2 h-5 w-5" />
                  Browse Documentation
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
