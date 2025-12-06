import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import {
  Sparkles as SparklesIcon,
  Rocket as RocketIcon,
  TrendingUp as TrendingUpIcon,
  Upload as UploadIcon,
  CheckCircle as CheckCircleIcon,
  ExternalLink as ExternalLinkIcon,
  File as FileIcon,
  Heart as HeartIcon,
  DatabaseZap as DatabaseZapIcon,
  Search as DatabaseSearchIcon,
  Settings as DatabaseCogIcon,
} from 'lucide-react'

export default function IndexPage() {
  const [activeTab, setActiveTab] = useState('features')

  const features = [
    {
      title: 'Upload & Read',
      description: 'Support for EPUB, PDF, and HTML formats with seamless reading experience',
      icon: UploadIcon,
      color: 'text-blue-600',
      details: [
        'Drag and drop file uploads',
        'Automatic format detection',
        'Progressive loading for large files',
        'Offline reading support'
      ]
    },
    {
      title: 'Highlights & Notes',
      description: 'Create and organize highlights with rich note-taking capabilities',
      icon: DatabaseZapIcon,
      color: 'text-green-600',
      details: [
        'Highlight text with color coding',
        'Add detailed notes to any highlight',
        'Organize highlights by tags',
        'Export highlights to multiple formats'
      ]
    },
    {
      title: 'Progress Tracking',
      description: 'Track your reading progress and set achievable goals',
      icon: TrendingUpIcon,
      color: 'text-purple-600',
      details: [
        'Automatic progress saving',
        'Reading time analytics',
        'Goal setting and tracking',
        'Reading streaks and achievements'
      ]
    },
    {
      title: 'Smart Search',
      description: 'Find content quickly with powerful search and filtering options',
      icon: DatabaseSearchIcon,
      color: 'text-orange-600',
      details: [
        'Full-text search across all content',
        'Filter by tags, authors, and dates',
        'Search within highlights and notes',
        'Advanced search operators'
      ]
    },
    {
      title: 'Custom Themes',
      description: 'Personalize your reading experience with customizable themes',
      icon: DatabaseCogIcon,
      color: 'text-pink-600',
      details: [
        'Multiple theme options',
        'Customizable fonts and colors',
        'Day and night modes',
        'Personalized reading settings'
      ]
    },
    {
      title: 'Data Export',
      description: 'Export your data in various formats for backup or sharing',
      icon: DatabaseZapIcon,
      color: 'text-red-600',
      details: [
        'Export highlights and notes',
        'Multiple export formats (JSON, CSV, PDF)',
        'Backup and restore functionality',
        'Share content with others'
      ]
    }
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Software Engineer',
      content: 'ReadWise has completely transformed how I consume technical documentation. The highlighting and search features are incredibly powerful.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'University Student',
      content: 'As a student, I rely on ReadWise to organize my research materials. The progress tracking helps me stay on top of my reading assignments.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Content Creator',
      content: 'The ability to upload and organize different content formats makes ReadWise perfect for my content curation workflow.',
      rating: 4
    }
  ]

  const pricing = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      features: [
        'Upload up to 10 files',
        'Basic highlighting',
        'Progress tracking',
        'Search across content',
        'Custom themes'
      ],
      cta: 'Get Started Free',
      popular: false
    },
    {
      name: 'Premium',
      price: '$9.99',
      period: '/month',
      features: [
        'Unlimited file uploads',
        'Advanced highlighting and notes',
        'Export highlights and notes',
        'Priority support',
        'All Free features'
      ],
      cta: 'Upgrade to Premium',
      popular: true
    },
    {
      name: 'Enterprise',
      price: '$29.99',
      period: '/month',
      features: [
        'Everything in Premium',
        'Team collaboration',
        'Advanced analytics',
        'Custom integrations',
        'Dedicated support'
      ],
      cta: 'Contact Sales',
      popular: false
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-3 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <SparklesIcon className="h-4 w-4" />
                <span>New: Enhanced Reading Experience</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Read smarter, not harder. Transform your reading experience with ReadWise.
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
                Join thousands of readers who are getting more from their books. Upload, organize, and enhance your reading with powerful tools designed for modern readers.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" asChild>
                  <Link to="/register">
                    <RocketIcon className="mr-2 h-5 w-5" />
                    Get Started Free
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/demo">
                    <DatabaseSearchIcon className="mr-2 h-5 w-5" />
                    View Demo
                  </Link>
                </Button>
              </div>
              <div className="mt-8 flex items-center space-x-6">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="h-8 w-8 bg-primary rounded-full border-2 border-background"
                      style={{ zIndex: i }}
                    />
                  ))}
                </div>
                <div>
                  <p className="text-sm font-medium">Join 10,000+ satisfied readers</p>
                  <div className="flex items-center space-x-2 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <CheckCircleIcon key={i} className="h-4 w-4 text-green-500" />
                    ))}
                    <span className="text-sm text-muted-foreground">Rated 4.9/5 stars</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-2xl blur-3xl"></div>
              <div className="relative bg-card rounded-2xl p-8 shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {features.slice(0, 4).map((feature, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                          <feature.icon className={`h-6 w-6 ${feature.color}`} />
                        </div>
                        <h3 className="font-semibold mb-2">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Everything you need to
              <span className="text-primary"> read better</span>
            </h2>
            <p className="text-xl text-muted-foreground">Powerful features designed to enhance your reading experience</p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-4xl mx-auto">
            <TabsList className="grid grid-cols-3">
              <TabsTrigger value="features">
                <DatabaseCogIcon className="mr-2 h-4 w-4" />
                Features
              </TabsTrigger>
              <TabsTrigger value="benefits">
                <HeartIcon className="mr-2 h-4 w-4" />
                Benefits
              </TabsTrigger>
              <TabsTrigger value="integration">
                <DatabaseZapIcon className="mr-2 h-4 w-4" />
                Integration
              </TabsTrigger>
            </TabsList>

            <TabsContent value="features" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                        <feature.icon className={`h-6 w-6 ${feature.color}`} />
                      </div>
                      <h3 className="font-semibold mb-2">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
                      <ul className="space-y-2">
                        {feature.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-center text-xs text-muted-foreground">
                            <CheckCircleIcon className="h-3 w-3 text-green-500 mr-2" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="benefits" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Benefits of Using ReadWise</CardTitle>
                  <CardDescription>
                    How ReadWise helps you become a better reader
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-2">For Students</h4>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        <li>• Organize research materials efficiently</li>
                        <li>• Track reading progress across courses</li>
                        <li>• Create comprehensive study notes</li>
                        <li>• Prepare for exams with highlighted content</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">For Professionals</h4>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        <li>• Stay updated with industry content</li>
                        <li>• Build knowledge repositories</li>
                        <li>• Share insights with team members</li>
                        <li>• Track professional development</li>
                      </ul>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-2">For Researchers</h4>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        <li>• Manage large volumes of content</li>
                        <li>• Cross-reference materials easily</li>
                        <li>• Export data for analysis</li>
                        <li>• Maintain research trails</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">For Casual Readers</h4>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        <li>• Discover new content</li>
                        <li>• Track reading habits</li>
                        <li>• Join reading communities</li>
                        <li>• Set and achieve reading goals</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="integration" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Seamless Integration</CardTitle>
                  <CardDescription>
                    Works with your existing tools and workflows
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Supported Formats</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {['EPUB', 'PDF', 'HTML', 'MOBI', 'AZW3', 'TXT'].map((format, index) => (
                        <Badge key={index} variant="outline">{format}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Export Options</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {['JSON', 'CSV', 'PDF', 'EPUB', 'Markdown', 'Plain Text'].map((format, index) => (
                        <Badge key={index} variant="outline">{format}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Cloud Integration</h4>
                    <div className="flex space-x-2">
                      {['Google Drive', 'Dropbox', 'OneDrive'].map((service, index) => (
                        <Badge key={index} variant="secondary">{service}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">API Access</h4>
                    <p className="text-sm text-muted-foreground">
                      Build custom integrations and automate your workflow with our comprehensive API.
                    </p>
                    <Button variant="outline" size="sm" asChild>
                      <Link to="/docs/api">
                        API Documentation
                        <ExternalLinkIcon className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Loved by
              <span className="text-primary"> readers worldwide</span>
            </h2>
            <p className="text-xl text-muted-foreground">Hear what our users have to say about ReadWise</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <CheckCircleIcon key={i} className="h-4 w-4 text-yellow-500" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">"{testimonial.content}"</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    </div>
                    <Badge variant="outline">Verified User</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Simple, transparent
              <span className="text-primary"> pricing</span>
            </h2>
            <p className="text-xl text-muted-foreground">Choose the plan that fits your reading needs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricing.map((plan, index) => (
              <Card key={index} className={plan.popular ? 'ring-2 ring-primary/50' : ''}>
                {plan.popular && (
                  <div className="absolute bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full ml-4 mt-4">
                    Most Popular
                  </div>
                )}
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <div className="text-3xl font-bold">
                    {plan.price}
                    <span className="text-sm text-muted-foreground">{plan.period}</span>
                  </div>
                  <CardDescription>
                    {plan.name === 'Free' ? 'No credit card required' : 'Billed monthly'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full" variant={plan.popular ? 'default' : 'outline'} asChild>
                    <Link to={plan.name === 'Enterprise' ? '/contact' : '/register'}>
                      {plan.cta}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-2xl">Ready to transform your reading experience?</CardTitle>
              <CardDescription>
                Join thousands of readers who are getting more from their books with ReadWise.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link to="/register">
                  <RocketIcon className="mr-2 h-5 w-5" />
                  Start Reading Free
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/demo">
                  <DatabaseSearchIcon className="mr-2 h-5 w-5" />
                  View Live Demo
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/docs">
                  <FileIcon className="mr-2 h-5 w-5" />
                  Read Documentation
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}