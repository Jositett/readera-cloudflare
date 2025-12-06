import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import {
  Sparkles as SparklesIcon,
  TrendingUp as TrendingUpIcon,
  CheckCircle as CheckCircleIcon,
  File as FileIcon,
  Users as UsersIcon,
  DatabaseZap as DatabaseZapIcon,
  Database as DatabaseSearchIcon,
  Settings as DatabaseCogIcon,
  BarChart3 as BarChart3Icon,
  Lock as DatabaseLockIcon,
  ExternalLink as ExternalLinkIcon,
  RefreshCw as DatabaseRefreshIcon,
  Upload as DatabaseArrowUpIcon,
  Plus as DatabasePlusIcon,
} from 'lucide-react'

export default function ChangelogPage() {
  const [activeTab, setActiveTab] = useState('latest')

  const releases = [
    {
      version: 'v2.1.0',
      date: '2024-12-01',
      type: 'major',
      features: [
        {
          title: 'Enhanced Reading Experience',
          description: 'Completely redesigned reading interface with improved typography and accessibility',
          icon: DatabaseZapIcon,
          color: 'text-green-600'
        },
        {
          title: 'Advanced Search',
          description: 'Full-text search across all content with powerful filtering options',
          icon: DatabaseSearchIcon,
          color: 'text-blue-600'
        },
        {
          title: 'Collaboration Features',
          description: 'Share highlights and notes with team members',
          icon: UsersIcon,
          color: 'text-purple-600'
        }
      ],
      improvements: [
        'Performance improvements across all platforms',
        'Enhanced mobile responsiveness',
        'Better keyboard navigation',
        'Improved accessibility compliance'
      ],
      fixes: [
        'Fixed issue with PDF rendering on mobile devices',
        'Resolved search indexing problems',
        'Fixed highlight synchronization issues',
        'Improved file upload reliability'
      ]
    },
    {
      version: 'v2.0.1',
      date: '2024-11-15',
      type: 'patch',
      features: [],
      improvements: [
        'Enhanced error handling and reporting',
        'Improved loading states and animations',
        'Better handling of large files',
        'Optimized database queries'
      ],
      fixes: [
        'Fixed memory leaks in long reading sessions',
        'Resolved authentication timeout issues',
        'Fixed export functionality for certain file types',
        'Improved stability on low-end devices'
      ]
    },
    {
      version: 'v2.0.0',
      date: '2024-11-01',
      type: 'major',
      features: [
        {
          title: 'Complete Platform Rewrite',
          description: 'Modernized architecture with improved performance and scalability',
          icon: DatabaseCogIcon,
          color: 'text-orange-600'
        },
        {
          title: 'New Dashboard',
          description: 'Completely redesigned dashboard with better insights and controls',
          icon: BarChart3Icon,
          color: 'text-red-600'
        },
        {
          title: 'Advanced Analytics',
          description: 'Detailed reading statistics and progress tracking',
          icon: DatabaseSearchIcon,
          color: 'text-indigo-600'
        }
      ],
      improvements: [
        'Major performance improvements',
        'Enhanced security measures',
        'Better mobile experience',
        'Improved accessibility features'
      ],
      fixes: [
        'Fixed numerous bugs from previous version',
        'Resolved data synchronization issues',
        'Improved file compatibility',
        'Enhanced user interface responsiveness'
      ]
    },
    {
      version: 'v1.5.2',
      date: '2024-10-20',
      type: 'minor',
      features: [
        {
          title: 'Dark Mode',
          description: 'New dark theme option for comfortable reading at night',
          icon: DatabaseLockIcon,
          color: 'text-gray-600'
        }
      ],
      improvements: [
        'Better handling of large EPUB files',
        'Improved highlight accuracy',
        'Enhanced search functionality',
        'Faster page loading times'
      ],
      fixes: [
        'Fixed highlight positioning issues',
        'Resolved export formatting problems',
        'Fixed navigation issues in long documents',
        'Improved text selection behavior'
      ]
    }
  ]

  const categories = [
    { key: 'features', label: 'Features', icon: SparklesIcon, color: 'text-green-600' },
    { key: 'improvements', label: 'Improvements', icon: TrendingUpIcon, color: 'text-blue-600' },
    { key: 'fixes', label: 'Bug Fixes', icon: CheckCircleIcon, color: 'text-red-600' }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <DatabaseRefreshIcon className="h-4 w-4" />
              <span>What's New</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              What's New in
              <span className="text-primary"> ReadWise</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Stay up to date with the latest features, improvements, and bug fixes.
              We're constantly working to improve your reading experience.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link to="/docs">
                  <FileIcon className="mr-2 h-5 w-5" />
                  Documentation
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/roadmap">
                  <DatabaseArrowUpIcon className="mr-2 h-5 w-5" />
                  View Roadmap
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/community">
                  <UsersIcon className="mr-2 h-5 w-5" />
                  Join Community
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Changelog Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-6xl mx-auto">
            <TabsList className="grid grid-cols-4">
              <TabsTrigger value="latest">
                <DatabaseRefreshIcon className="mr-2 h-4 w-4" />
                Latest
              </TabsTrigger>
              <TabsTrigger value="features">
                <SparklesIcon className="mr-2 h-4 w-4" />
                Features
              </TabsTrigger>
              <TabsTrigger value="improvements">
                <TrendingUpIcon className="mr-2 h-4 w-4" />
                Improvements
              </TabsTrigger>
              <TabsTrigger value="fixes">
                <CheckCircleIcon className="mr-2 h-4 w-4" />
                Fixes
              </TabsTrigger>
            </TabsList>

            <TabsContent value="latest" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {releases.map((release, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <CardTitle className="text-xl">{release.version}</CardTitle>
                        <Badge variant={
                          release.type === 'major' ? 'default' :
                          release.type === 'minor' ? 'secondary' : 'outline'
                        }>
                          {release.type.toUpperCase()}
                        </Badge>
                      </div>
                      <CardDescription>{release.date}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {release.features.length > 0 && (
                        <div>
                          <h4 className="font-semibold mb-3">New Features</h4>
                          <div className="space-y-3">
                            {release.features.map((feature, featureIndex) => (
                              <div key={featureIndex} className="flex items-start space-x-3">
                                <feature.icon className={`h-5 w-5 ${feature.color} mt-0.5`} />
                                <div>
                                  <h5 className="font-medium">{feature.title}</h5>
                                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      <div>
                        <h4 className="font-semibold mb-3">Improvements</h4>
                        <ul className="space-y-2">
                          {release.improvements.map((improvement, improvementIndex) => (
                            <li key={improvementIndex} className="flex items-start space-x-2">
                              <TrendingUpIcon className="h-4 w-4 text-blue-600 mt-0.5" />
                              <span className="text-sm">{improvement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3">Bug Fixes</h4>
                        <ul className="space-y-2">
                          {release.fixes.map((fix, fixIndex) => (
                            <li key={fixIndex} className="flex items-start space-x-2">
                              <CheckCircleIcon className="h-4 w-4 text-red-600 mt-0.5" />
                              <span className="text-sm">{fix}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex justify-between items-center pt-4">
                        <Badge variant="outline">v2.1.0</Badge>
                        <Button variant="outline" size="sm" asChild>
                          <Link to={`/releases/${release.version}`}>
                            Release Notes
                            <ExternalLinkIcon className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {categories.map((category) => (
              <TabsContent key={category.key} value={category.key} className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {releases.map((release, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between mb-2">
                          <CardTitle className="text-xl">{release.version}</CardTitle>
                          <Badge variant="outline">{release.date}</Badge>
                        </div>
                        <CardDescription>
                          <category.icon className={`mr-2 h-4 w-4 ${category.color} inline`} />
                          {category.label}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        {category.key === 'features' && release.features.length > 0 && (
                          <div className="space-y-4">
                            {release.features.map((feature, featureIndex) => (
                              <div key={featureIndex} className="flex items-start space-x-3">
                                <feature.icon className={`h-6 w-6 ${feature.color} mt-0.5`} />
                                <div>
                                  <h5 className="font-semibold">{feature.title}</h5>
                                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {category.key === 'improvements' && (
                          <ul className="space-y-3">
                            {release.improvements.map((improvement, improvementIndex) => (
                              <li key={improvementIndex} className="flex items-start space-x-3">
                                <TrendingUpIcon className="h-5 w-5 text-blue-600 mt-0.5" />
                                <span className="text-sm">{improvement}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {category.key === 'fixes' && (
                          <ul className="space-y-3">
                            {release.fixes.map((fix, fixIndex) => (
                              <li key={fixIndex} className="flex items-start space-x-3">
                                <CheckCircleIcon className="h-5 w-5 text-red-600 mt-0.5" />
                                <span className="text-sm">{fix}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Version History */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Version
              <span className="text-primary"> History</span>
            </h2>
            <p className="text-xl text-muted-foreground">Complete history of all ReadWise releases</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {[
                    { version: 'v2.1.0', date: 'December 1, 2024', type: 'Major Release' },
                    { version: 'v2.0.1', date: 'November 15, 2024', type: 'Patch Release' },
                    { version: 'v2.0.0', date: 'November 1, 2024', type: 'Major Release' },
                    { version: 'v1.5.2', date: 'October 20, 2024', type: 'Minor Release' },
                    { version: 'v1.5.1', date: 'September 15, 2024', type: 'Patch Release' },
                    { version: 'v1.5.0', date: 'August 10, 2024', type: 'Minor Release' },
                    { version: 'v1.4.3', date: 'July 5, 2024', type: 'Patch Release' },
                    { version: 'v1.4.2', date: 'June 20, 2024', type: 'Patch Release' },
                    { version: 'v1.4.1', date: 'May 15, 2024', type: 'Patch Release' },
                    { version: 'v1.4.0', date: 'April 1, 2024', type: 'Minor Release' }
                  ].map((release, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-background rounded-lg">
                      <div className="flex items-center space-x-4">
                        <Badge variant={
                          release.type.includes('Major') ? 'default' :
                          release.type.includes('Minor') ? 'secondary' : 'outline'
                        }>
                          {release.type}
                        </Badge>
                        <div>
                          <h4 className="font-semibold">{release.version}</h4>
                          <p className="text-sm text-muted-foreground">{release.date}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" asChild>
                        <Link to={`/releases/${release.version}`}>
                          View Details
                          <ExternalLinkIcon className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-2xl">Want to stay updated?</CardTitle>
              <CardDescription>
                Get notified about new releases and features. Follow our development
                and join the conversation with other users.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link to="/community">
                  <UsersIcon className="mr-2 h-5 w-5" />
                  Join Community
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/roadmap">
                  <DatabaseArrowUpIcon className="mr-2 h-5 w-5" />
                  View Roadmap
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/feedback">
                  <DatabasePlusIcon className="mr-2 h-5 w-5" />
                  Request Feature
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}