import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import {
  Settings as SettingsIcon,
  AlertCircle as AlertCircleIcon,
  CheckCircle as CheckCircleIcon,
  File as FileIcon,
  Database as DatabaseIcon,
  Search as DatabaseSearchIcon,
  RefreshCw as DatabaseRefreshIcon,
  Trash2 as DatabaseTrashIcon,
  Download as DatabaseExportIcon,
  Minus as DatabaseMinusIcon,
  Plus as DatabasePlusIcon,
  Unlock as DatabaseUnlockIcon,
  Archive as DatabaseBackupIcon,
  Lock as DatabaseLockIcon,
  ExternalLink as ExternalLinkIcon,
  Mail as MailIcon,
} from 'lucide-react'

export default function PrivacyPage() {
  const [activeTab, setActiveTab] = useState('overview')

  const privacyPrinciples = [
    {
      title: 'Data Minimization',
      description: 'We only collect the minimum amount of personal data necessary to provide our services.',
      icon: DatabaseMinusIcon,
      color: 'text-green-600'
    },
    {
      title: 'Transparency',
      description: 'We are transparent about how we collect, use, and protect your personal information.',
      icon: DatabaseSearchIcon,
      color: 'text-blue-600'
    },
    {
      title: 'Security',
      description: 'Your data is protected with industry-standard encryption and security measures.',
      icon: DatabaseLockIcon,
      color: 'text-purple-600'
    },
    {
      title: 'User Control',
      description: 'You have full control over your data and can manage your privacy settings at any time.',
      icon: SettingsIcon,
      color: 'text-orange-600'
    }
  ]

  const dataTypes = [
    {
      category: 'Account Information',
      description: 'Basic information to create and manage your account',
      examples: ['Email address', 'Username', 'Password (hashed)', 'Profile information'],
      retention: 'Until account deletion'
    },
    {
      category: 'Content Data',
      description: 'Reading content and associated metadata',
      examples: ['Uploaded files (EPUB, PDF)', 'Book metadata', 'Reading progress', 'Highlights and notes'],
      retention: 'Until content deletion'
    },
    {
      category: 'Usage Data',
      description: 'Information about how you use our services',
      examples: ['Reading sessions', 'Search queries', 'App interactions', 'Performance metrics'],
      retention: 'Up to 24 months'
    },
    {
      category: 'Technical Data',
      description: 'Device and connection information',
      examples: ['IP address', 'Browser type', 'Device information', 'Cookies'],
      retention: 'Up to 12 months'
    }
  ]

  const yourRights = [
    {
      title: 'Access Your Data',
      description: 'Request a copy of all personal information we hold about you.',
      icon: DatabaseSearchIcon,
      color: 'text-blue-600'
    },
    {
      title: 'Correct Your Data',
      description: 'Request correction of inaccurate or incomplete personal data.',
      icon: DatabaseRefreshIcon,
      color: 'text-green-600'
    },
    {
      title: 'Delete Your Data',
      description: 'Request deletion of your personal data (right to be forgotten).',
      icon: DatabaseTrashIcon,
      color: 'text-red-600'
    },
    {
      title: 'Restrict Processing',
      description: 'Request restriction of processing your personal data.',
      icon: DatabaseLockIcon,
      color: 'text-purple-600'
    },
    {
      title: 'Data Portability',
      description: 'Receive your personal data in a structured, commonly used format.',
      icon: DatabaseExportIcon,
      color: 'text-orange-600'
    },
    {
      title: 'Object to Processing',
      description: 'Object to processing of your personal data for specific purposes.',
      icon: AlertCircleIcon,
      color: 'text-yellow-600'
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <DatabaseLockIcon className="h-4 w-4" />
              <span>Privacy Policy</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Your privacy is important to us
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              This policy explains how we collect, use, and protect your personal information when you use ReadWise.
              We are committed to ensuring your data is handled with care and transparency.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link to="/terms">
                  <FileIcon className="mr-2 h-5 w-5" />
                  Terms of Service
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/security">
                  <DatabaseLockIcon className="mr-2 h-5 w-5" />
                  Security Practices
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/contact">
                  <MailIcon className="mr-2 h-5 w-5" />
                  Contact Privacy Team
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-6xl mx-auto">
            <TabsList className="grid grid-cols-3">
              <TabsTrigger value="overview">
                <SettingsIcon className="mr-2 h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="data">
                <DatabaseIcon className="mr-2 h-4 w-4" />
                Data Collection
              </TabsTrigger>
              <TabsTrigger value="rights">
                <SettingsIcon className="mr-2 h-4 w-4" />
                Your Rights
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Privacy Overview</CardTitle>
                  <CardDescription>
                    Learn about our privacy principles and how we protect your information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Our Privacy Principles</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {privacyPrinciples.map((principle, index) => (
                          <div key={index} className="flex items-start space-x-3">
                            <principle.icon className={`h-5 w-5 ${principle.color} mt-0.5`} />
                            <div>
                              <h4 className="font-medium">{principle.title}</h4>
                              <p className="text-sm text-muted-foreground">{principle.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Last Updated</h3>
                      <p className="text-sm text-muted-foreground">
                        This Privacy Policy was last updated on December 1, 2024. We may update this policy from time to time.
                        We will notify you of any changes by posting the new Privacy Policy on this page.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Scope</h3>
                      <p className="text-sm text-muted-foreground">
                        This Privacy Policy applies to all information collected through our website, mobile applications,
                        and any related services, sales, marketing, or events.
                      </p>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="data" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Data Collection</CardTitle>
                  <CardDescription>
                    What information we collect and why
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {dataTypes.map((dataType, index) => (
                      <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="font-semibold text-lg">{dataType.category}</h3>
                              <p className="text-sm text-muted-foreground">{dataType.description}</p>
                            </div>
                            <Badge variant="outline">{dataType.retention}</Badge>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-medium mb-2">Examples</h4>
                              <ul className="text-sm text-muted-foreground space-y-1">
                                {dataType.examples.map((example, exampleIndex) => (
                                  <li key={exampleIndex} className="flex items-center">
                                    <CheckCircleIcon className="h-3 w-3 text-green-500 mr-2" />
                                    {example}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-medium mb-2">Purpose</h4>
                              <p className="text-sm text-muted-foreground">
                                We collect this data to provide and improve our services, ensure security,
                                and comply with legal obligations.
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="rights" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Your Privacy Rights</CardTitle>
                  <CardDescription>
                    Understand and exercise your data protection rights
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {yourRights.map((right, index) => (
                      <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-3">
                              <right.icon className={`h-6 w-6 ${right.color} mt-0.5`} />
                              <div>
                                <h3 className="font-semibold">{right.title}</h3>
                                <p className="text-sm text-muted-foreground">{right.description}</p>
                              </div>
                            </div>
                            <Button variant="outline" size="sm" asChild>
                              <Link to="/privacy/request">
                                Exercise Right
                                <ExternalLinkIcon className="ml-2 h-4 w-4" />
                              </Link>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Data Protection Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              How We Protect
              <span className="text-primary"> Your Data</span>
            </h2>
            <p className="text-xl text-muted-foreground">Security measures and data protection practices</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: 'Encryption',
                description: 'All data is encrypted in transit using TLS and at rest using AES-256 encryption.',
                icon: DatabaseLockIcon,
                color: 'text-green-600'
              },
              {
                title: 'Access Control',
                description: 'Strict access controls ensure only authorized personnel can access your data.',
                icon: DatabaseUnlockIcon,
                color: 'text-blue-600'
              },
              {
                title: 'Regular Audits',
                description: 'We conduct regular security audits and vulnerability assessments.',
                icon: DatabaseSearchIcon,
                color: 'text-purple-600'
              },
              {
                title: 'Data Backups',
                description: 'Regular encrypted backups ensure your data is never lost.',
                icon: DatabaseBackupIcon,
                color: 'text-orange-600'
              },
              {
                title: 'Incident Response',
                description: '24/7 monitoring and rapid response to any security incidents.',
                icon: AlertCircleIcon,
                color: 'text-red-600'
              },
              {
                title: 'Compliance',
                description: 'We comply with GDPR, CCPA, and other relevant data protection regulations.',
                icon: CheckCircleIcon,
                color: 'text-yellow-600'
              }
            ].map((protection, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <protection.icon className={`h-6 w-6 ${protection.color}`} />
                  </div>
                  <h3 className="font-semibold mb-2">{protection.title}</h3>
                  <p className="text-sm text-muted-foreground">{protection.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Questions About
              <span className="text-primary"> Privacy?</span>
            </h2>
            <p className="text-xl text-muted-foreground">We're here to help and answer any questions you may have</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">Contact Information</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Email: privacy@readewise.com<br />
                  Address: Privacy Department, ReadWise, 123 Tech Street, San Francisco, CA 94107
                </p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircleIcon className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Response within 48 hours</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircleIcon className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Confidential handling</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircleIcon className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Dedicated privacy team</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">Data Protection Officer</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Our Data Protection Officer (DPO) oversees data protection strategy and implementation.
                </p>
                <Button asChild>
                  <Link to="/contact?department=dpo">
                    <MailIcon className="mr-2 h-5 w-5" />
                    Contact DPO
                  </Link>
                </Button>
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
              <CardTitle className="text-2xl">Ready to get started?</CardTitle>
              <CardDescription>
                Your privacy is our priority. Start using ReadWise with confidence knowing your data is protected.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link to="/register">
                  <DatabasePlusIcon className="mr-2 h-5 w-5" />
                  Create Account
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/security">
                  <DatabaseLockIcon className="mr-2 h-5 w-5" />
                  Learn About Security
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/docs/privacy">
                  <FileIcon className="mr-2 h-5 w-5" />
                  Download Privacy Policy
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}