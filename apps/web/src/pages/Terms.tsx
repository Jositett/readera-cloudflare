import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import {
  Trash2 as DatabaseTrashIcon,
  Minus as DatabaseMinusIcon,
  X as DatabaseXIcon,
  AlertCircle as AlertCircleIcon,
  CheckCircle as CheckCircleIcon,
  File as FileIcon,
  Lock as DatabaseLockIcon,
  Search as DatabaseSearchIcon,
  Users as UsersIcon,
  Settings as SettingsIcon,
  Mail as MailIcon,
} from 'lucide-react'

export default function TermsPage() {
  const [activeTab, setActiveTab] = useState('overview')

  const keyPoints = [
    {
      title: 'You must be at least 13 years old to use ReadWise',
      description: 'Users under 13 are not permitted to create accounts or use our services.'
    },
    {
      title: 'You are responsible for your account security and uploaded content',
      description: 'Keep your password confidential and ensure uploaded content complies with our policies.'
    },
    {
      title: 'We may terminate accounts for inappropriate behavior',
      description: 'Violations of our terms may result in account suspension or termination.'
    },
    {
      title: 'Your content remains yours, but you grant us usage rights',
      description: 'You retain ownership while granting us rights to provide and improve our services.'
    },
    {
      title: 'We are not liable for indirect damages or data loss',
      description: 'Our liability is limited to direct damages up to the amount you paid us.'
    }
  ]

  const sections = [
    {
      title: 'Acceptance of Terms',
      subtitle: 'Agreement',
      description: 'By accessing and using ReadWise, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to the terms of this agreement, you are prohibited from using or accessing the service.',
      icon: CheckCircleIcon,
      color: 'text-green-600'
    },
    {
      title: 'Eligibility',
      subtitle: 'Eligibility',
      description: 'You must be at least 13 years old to use our service. By using ReadWise, you represent and warrant that you have the right, authority, and capacity to enter into this agreement and to abide by all terms and conditions.',
      icon: UsersIcon,
      color: 'text-blue-600'
    },
    {
      title: 'User Accounts',
      subtitle: 'Account Responsibility',
      description: 'You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.',
      icon: SettingsIcon,
      color: 'text-purple-600'
    },
    {
      title: 'Content Ownership',
      subtitle: 'Content Ownership',
      description: 'You retain ownership of all content you upload to ReadWise. By uploading content, you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and display your content for the purpose of providing and improving our services.',
      icon: DatabaseSearchIcon,
      color: 'text-orange-600'
    },
    {
      title: 'Prohibited Activities',
      subtitle: 'Prohibited Activities',
      description: 'You agree not to engage in any of the following prohibited activities: reverse engineering, distributing spam, violating intellectual property rights, or attempting to gain unauthorized access to our systems.',
      icon: AlertCircleIcon,
      color: 'text-red-600'
    },
    {
      title: 'Intellectual Property',
      subtitle: 'Our Rights',
      description: 'ReadWise and its features, including but not limited to text, graphics, logos, and software, are our property and are protected by intellectual property laws. You may not use our intellectual property without our prior written permission.',
      icon: DatabaseLockIcon,
      color: 'text-indigo-600'
    },
    {
      title: 'Termination',
      subtitle: 'Account Termination',
      description: 'We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use the service will immediately cease.',
      icon: DatabaseTrashIcon,
      color: 'text-gray-600'
    },
    {
      title: 'Limitation of Liability',
      subtitle: 'Limitation of Damages',
      description: 'In no event shall ReadWise or its affiliates be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.',
      icon: DatabaseMinusIcon,
      color: 'text-yellow-600'
    },
    {
      title: 'Disclaimer of Warranties',
      subtitle: 'Service "As Is"',
      description: 'Our service is provided "as is". We disclaim all warranties of any kind, whether express or implied, including, without limitation, the warranties of merchantability, fitness for a particular purpose, and non-infringement.',
      icon: DatabaseXIcon,
      color: 'text-red-600'
    },
    {
      title: 'Changes to Terms',
      subtitle: 'Updates',
      description: 'We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days notice prior to any new terms taking effect.',
      icon: DatabaseTrashIcon,
      color: 'text-blue-600'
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
              <span>Terms of Service</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Terms of Service
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Please read these Terms of Service carefully before using the ReadWise service
              operated by us. Your access to and use of the Service is conditioned on your
              acceptance of and compliance with these Terms.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link to="/privacy">
                  <DatabaseLockIcon className="mr-2 h-5 w-5" />
                  Privacy Policy
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/contact">
                  <MailIcon className="mr-2 h-5 w-5" />
                  Contact Us
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/help">
                  <DatabaseSearchIcon className="mr-2 h-5 w-5" />
                  Help Center
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Points */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Key
              <span className="text-primary"> Points</span>
            </h2>
            <p className="text-xl text-muted-foreground">Important aspects of our Terms of Service</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {keyPoints.map((point, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">{point.title}</h3>
                  <p className="text-sm text-muted-foreground">{point.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-5xl mx-auto">
            <TabsList className="grid grid-cols-3">
              <TabsTrigger value="overview">
                <SettingsIcon className="mr-2 h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="terms">
                <FileIcon className="mr-2 h-4 w-4" />
                Terms
              </TabsTrigger>
              <TabsTrigger value="legal">
                <DatabaseLockIcon className="mr-2 h-4 w-4" />
                Legal Info
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Understanding Our Terms</CardTitle>
                  <CardDescription>
                    What you need to know about using ReadWise
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">What These Terms Cover</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        These Terms of Service govern your use of ReadWise and outline our
                        agreement with you regarding your rights and responsibilities as a user.
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        <li>• Your rights and responsibilities</li>
                        <li>• Content ownership and usage rights</li>
                        <li>• Account management and security</li>
                        <li>• Limitations and disclaimers</li>
                        <li>• How we resolve disputes</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Agreement to Terms</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        By accessing or using ReadWise, you agree to be bound by these Terms.
                        If you disagree with any part of the terms, you may not access the service.
                      </p>
                      <div className="bg-muted p-4 rounded-lg">
                        <p className="text-sm">
                          <strong>Note:</strong> These terms apply to all visitors, users, and others
                          who access or use our service.
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Changes to Terms</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        We reserve the right to modify these terms at any time. We will notify you
                        of any changes by posting the new Terms of Service on this page.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        You are advised to review these Terms periodically for any changes. Your
                        continued use of the Service after we post any modifications will constitute
                        your acknowledgment of the modifications and your consent to abide and be
                        bound by the modified Terms of Service.
                      </p>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="terms" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Terms of Service</CardTitle>
                  <CardDescription>
                    Detailed terms and conditions for using ReadWise
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {sections.map((section, index) => (
                      <Card key={index} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-start space-x-3">
                              <section.icon className={`h-6 w-6 ${section.color} mt-0.5`} />
                              <div>
                                <h3 className="font-semibold text-lg mb-1">{section.title}</h3>
                                <p className="text-sm text-muted-foreground">{section.description}</p>
                              </div>
                            </div>
                            <Badge variant="outline">{section.subtitle}</Badge>
                          </div>
                          <div className="bg-muted p-4 rounded-lg">
                            <h4 className="font-medium mb-2">Key Provisions:</h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              <li>• Full compliance required</li>
                              <li>• Binding legal agreement</li>
                              <li>• Governs all use of service</li>
                              <li>• Subject to updates and changes</li>
                            </ul>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="legal" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Legal Information</CardTitle>
                  <CardDescription>
                    Important legal details and jurisdiction information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Governing Law</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        These Terms shall be governed and construed in accordance with the laws of
                        the State of California, without regard to its conflict of law provisions.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium mb-2">Jurisdiction</h4>
                          <p className="text-sm text-muted-foreground">
                            Any dispute arising from or related to these Terms shall be subject to
                            the exclusive jurisdiction of the courts located in San Francisco County, California.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Service Location</h4>
                          <p className="text-sm text-muted-foreground">
                            Our Service is hosted in the United States and is intended for users
                            located worldwide, subject to applicable laws and regulations.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Dispute Resolution</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        If you have any concerns or disputes about the Service, you agree to first
                        try to resolve the dispute informally by contacting us.
                      </p>
                      <div className="bg-muted p-4 rounded-lg">
                        <h4 className="font-medium mb-2">Contact Information</h4>
                        <p className="text-sm text-muted-foreground">
                          Email: legal@readewise.com<br />
                          Address: Legal Department, ReadWise, 123 Tech Street, San Francisco, CA 94107
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Severability</h3>
                      <p className="text-sm text-muted-foreground">
                        If any provision of these Terms is held to be unenforceable, such provision
                        shall be struck and the remaining provisions shall be enforced to the fullest
                        extent under applicable law.
                      </p>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-2xl">Questions About Our Terms?</CardTitle>
              <CardDescription>
                If you have any questions about these Terms of Service, please contact us.
                We're here to help and ensure you understand your rights and responsibilities.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link to="/privacy">
                  <DatabaseLockIcon className="mr-2 h-5 w-5" />
                  View Privacy Policy
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/contact">
                  <MailIcon className="mr-2 h-5 w-5" />
                  Contact Legal Team
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/help">
                  <DatabaseSearchIcon className="mr-2 h-5 w-5" />
                  Visit Help Center
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}