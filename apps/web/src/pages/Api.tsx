import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Sparkles as SparklesIcon,
  Lock as LockIcon,
  Search as SearchIcon,
  Settings as SettingsIcon,
  Upload as UploadIcon,
  DatabaseZap as DatabaseZapIcon,
  TrendingUp as TrendingUpIcon,
  Users as UsersIcon,
  Terminal as TerminalIcon,
  File as FileIcon,
  Download as DownloadIcon,
  Database as DatabaseIcon,
  CheckCircle as CheckCircleIcon,
  ExternalLink as ExternalLinkIcon,
} from 'lucide-react'

export default function ApiPage() {
  const [activeTab, setActiveTab] = useState('overview')

  const apiFeatures = [
    {
      title: 'Authentication',
      description: 'Secure API access with JWT tokens',
      icon: LockIcon,
      color: 'text-green-600',
      endpoints: [
        { method: 'POST', path: '/api/v1/auth/login', description: 'User login' },
        { method: 'POST', path: '/api/v1/auth/register', description: 'User registration' },
        { method: 'POST', path: '/api/v1/auth/refresh', description: 'Token refresh' },
        { method: 'POST', path: '/api/v1/auth/logout', description: 'User logout' }
      ]
    },
    {
      title: 'Content Management',
      description: 'Upload and manage your reading content',
      icon: UploadIcon,
      color: 'text-blue-600',
      endpoints: [
        { method: 'GET', path: '/api/v1/content', description: 'List all content' },
        { method: 'POST', path: '/api/v1/content', description: 'Upload new content' },
        { method: 'GET', path: '/api/v1/content/:id', description: 'Get content details' },
        { method: 'PUT', path: '/api/v1/content/:id', description: 'Update content' },
        { method: 'DELETE', path: '/api/v1/content/:id', description: 'Delete content' }
      ]
    },
    {
      title: 'Highlights & Notes',
      description: 'Manage your reading highlights and notes',
      icon: DatabaseZapIcon,
      color: 'text-yellow-600',
      endpoints: [
        { method: 'GET', path: '/api/v1/highlights', description: 'List highlights' },
        { method: 'POST', path: '/api/v1/highlights', description: 'Create highlight' },
        { method: 'GET', path: '/api/v1/highlights/:id', description: 'Get highlight details' },
        { method: 'PUT', path: '/api/v1/highlights/:id', description: 'Update highlight' },
        { method: 'DELETE', path: '/api/v1/highlights/:id', description: 'Delete highlight' }
      ]
    },
    {
      title: 'Progress Tracking',
      description: 'Track and analyze your reading progress',
      icon: TrendingUpIcon,
      color: 'text-purple-600',
      endpoints: [
        { method: 'GET', path: '/api/v1/progress', description: 'Get reading progress' },
        { method: 'POST', path: '/api/v1/progress', description: 'Update progress' },
        { method: 'GET', path: '/api/v1/progress/stats', description: 'Get reading statistics' }
      ]
    },
    {
      title: 'Search & Discovery',
      description: 'Powerful search across all your content',
      icon: SearchIcon,
      color: 'text-orange-600',
      endpoints: [
        { method: 'GET', path: '/api/v1/search', description: 'Search content' },
        { method: 'GET', path: '/api/v1/search/highlights', description: 'Search highlights' },
        { method: 'GET', path: '/api/v1/search/notes', description: 'Search notes' }
      ]
    },
    {
      title: 'User Management',
      description: 'Manage user accounts and preferences',
      icon: UsersIcon,
      color: 'text-red-600',
      endpoints: [
        { method: 'GET', path: '/api/v1/users/profile', description: 'Get user profile' },
        { method: 'PUT', path: '/api/v1/users/profile', description: 'Update profile' },
        { method: 'GET', path: '/api/v1/users/settings', description: 'Get user settings' },
        { method: 'PUT', path: '/api/v1/users/settings', description: 'Update settings' }
      ]
    }
  ]

  const codeExamples = {
    authentication: {
      curl: `curl -X POST https://api.readewise.com/api/v1/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "user@example.com",
    "password": "your-password"
  }'`,
      javascript: `const response = await fetch('https://api.readewise.com/api/v1/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'your-password'
  })
});

const data = await response.json();`,
      python: `import requests

url = 'https://api.readewise.com/api/v1/auth/login'
headers = {'Content-Type': 'application/json'}
data = {
    'email': 'user@example.com',
    'password': 'your-password'
}

response = requests.post(url, json=data, headers=headers)
result = response.json()`
    },
    upload: {
      curl: `curl -X POST https://api.readewise.com/api/v1/upload/presigned-url \\
  -H "Authorization: Bearer your-jwt-token" \\
  -H "Content-Type: application/json" \\
  -d '{
    "filename": "sample.pdf",
    "contentType": "application/pdf"
  }'`,
      javascript: `const uploadFile = async (file) => {
  // Get presigned URL
  const presignedResponse = await fetch('/api/v1/upload/presigned-url', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer your-jwt-token',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      filename: file.name,
      contentType: file.type
    })
  });

  const { url, fields } = await presignedResponse.json();

  // Upload to storage
  const formData = new FormData();
  Object.entries(fields).forEach(([key, value]) => {
    formData.append(key, value);
  });
  formData.append('file', file);

  await fetch(url, {
    method: 'POST',
    body: formData
  });
};`,
      python: `import requests

def upload_file(file_path, jwt_token):
    # Get presigned URL
    url = 'https://api.readewise.com/api/v1/upload/presigned-url'
    headers = {
        'Authorization': f'Bearer {jwt_token}',
        'Content-Type': 'application/json'
    }
    data = {
        'filename': file_path.split('/')[-1],
        'contentType': 'application/pdf'
    }

    response = requests.post(url, json=data, headers=headers)
    presigned_data = response.json()

    # Upload file
    files = {'file': open(file_path, 'rb')}
    requests.post(presigned_data['url'], data=presigned_data['fields'], files=files)`
    },
    highlights: {
      curl: `curl -X GET "https://api.readewise.com/api/v1/highlights?contentId=123" \\
  -H "Authorization: Bearer your-jwt-token"`,
      javascript: `const getHighlights = async (contentId) => {
  const response = await fetch(\`/api/v1/highlights?contentId=\${contentId}\`, {
    headers: {
      'Authorization': 'Bearer your-jwt-token'
    }
  });

  const highlights = await response.json();
  return highlights;
};`,
      python: `import requests

def get_highlights(content_id, jwt_token):
    url = f'https://api.readewise.com/api/v1/highlights?contentId={content_id}'
    headers = {'Authorization': f'Bearer {jwt_token}'}

    response = requests.get(url, headers=headers)
    return response.json()`
    }
  }

  const rateLimits = [
    { endpoint: 'Authentication', limit: '60 requests/minute' },
    { endpoint: 'Content Upload', limit: '10 requests/minute' },
    { endpoint: 'Content Management', limit: '100 requests/minute' },
    { endpoint: 'Highlights & Notes', limit: '200 requests/minute' },
    { endpoint: 'Search', limit: '50 requests/minute' },
    { endpoint: 'User Management', limit: '100 requests/minute' }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <TerminalIcon className="h-4 w-4" />
              <span>Developer API</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Build powerful integrations with our comprehensive REST API.
              Access all ReadWise features programmatically with secure,
              well-documented endpoints.
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Whether you're building a custom reading workflow, integrating with
              existing tools, or creating new reading experiences, our API provides
              everything you need to extend ReadWise functionality.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link to="/docs/api">
                  <FileIcon className="mr-2 h-5 w-5" />
                  API Documentation
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/api-explorer">
                  <SearchIcon className="mr-2 h-5 w-5" />
                  API Explorer
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/sdk">
                  <DownloadIcon className="mr-2 h-5 w-5" />
                  SDK Downloads
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* API Features */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              API
              <span className="text-primary"> Features</span>
            </h2>
            <p className="text-xl text-muted-foreground">Everything you need to build amazing integrations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {apiFeatures.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
                  <div className="space-y-2">
                    {feature.endpoints.map((endpoint, endpointIndex) => (
                      <div key={endpointIndex} className="flex items-center justify-between text-xs">
                        <span className="font-mono">{endpoint.method}</span>
                        <span className="text-muted-foreground">{endpoint.path}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* API Documentation */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-6xl mx-auto">
            <TabsList className="grid grid-cols-3">
              <TabsTrigger value="overview">
                <SettingsIcon className="mr-2 h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="authentication">
                <LockIcon className="mr-2 h-4 w-4" />
                Authentication
              </TabsTrigger>
              <TabsTrigger value="examples">
                <SparklesIcon className="mr-2 h-4 w-4" />
                Code Examples
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">API Overview</CardTitle>
                  <CardDescription>
                    Learn the basics of our REST API and start building integrations
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Base URL</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        All API endpoints are available under the following base URL:
                      </p>
                      <div className="bg-background p-3 rounded-lg">
                        <code className="text-sm">https://api.readewise.com/api/v1</code>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Response Format</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        All API responses are returned in JSON format. Successful responses
                        follow this structure:
                      </p>
                      <pre className="bg-background p-3 rounded-lg text-sm overflow-auto">
{`{
  "success": true,
  "data": {
    // Response data
  },
  "meta": {
    "timestamp": "2024-12-01T10:30:00Z",
    "version": "1.0.0"
  }
}`}
                      </pre>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Error Handling</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Error responses follow this structure:
                      </p>
                      <pre className="bg-background p-3 rounded-lg text-sm overflow-auto">
{`{
  "success": false,
  "error": {
    "code": "INVALID_REQUEST",
    "message": "The request was invalid",
    "details": {
      // Additional error details
    }
  }
}`}
                      </pre>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Rate Limiting</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Our API implements rate limiting to ensure fair usage. Limits vary by endpoint:
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {rateLimits.map((limit, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-background rounded-lg">
                            <span className="text-sm font-medium">{limit.endpoint}</span>
                            <span className="text-sm text-muted-foreground">{limit.limit}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="authentication" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Authentication</CardTitle>
                  <CardDescription>
                    Secure your API requests with JWT tokens
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">JWT Authentication</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        All API endpoints require authentication using JWT tokens. Include your token
                        in the Authorization header:
                      </p>
                      <div className="bg-background p-3 rounded-lg">
                        <code className="text-sm">Authorization: Bearer your-jwt-token-here</code>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Getting an API Token</h3>
                      <ol className="text-sm text-muted-foreground space-y-2">
                        <li>1. Log in to your ReadWise account</li>
                        <li>2. Navigate to Settings &gt; API</li>
                        <li>3. Click "Generate New Token"</li>
                        <li>4. Copy and store your token securely</li>
                      </ol>
                      <div className="mt-4 bg-yellow-50 border border-yellow-200 text-yellow-800 p-3 rounded-lg">
                        <strong>Security Note:</strong> Never share your API token or commit it to version control.
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Token Refresh</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Access tokens expire after 15 minutes. Use the refresh endpoint to get a new token:
                      </p>
                      <pre className="bg-background p-3 rounded-lg text-sm overflow-auto">
{`POST /api/v1/auth/refresh
Authorization: Bearer expired-token
Content-Type: application/json

{
  "refreshToken": "your-refresh-token"
}`}
                      </pre>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="examples" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Code Examples</CardTitle>
                  <CardDescription>
                    See how to use our API in different programming languages
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Authentication Example</h3>
                      <Tabs defaultValue="curl" className="w-full">
                        <TabsList>
                          <TabsTrigger value="curl">cURL</TabsTrigger>
                          <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                          <TabsTrigger value="python">Python</TabsTrigger>
                        </TabsList>
                        <TabsContent value="curl">
                          <pre className="bg-background p-4 rounded-lg text-sm overflow-auto">
{codeExamples.authentication.curl}
                          </pre>
                        </TabsContent>
                        <TabsContent value="javascript">
                          <pre className="bg-background p-4 rounded-lg text-sm overflow-auto">
{codeExamples.authentication.javascript}
                          </pre>
                        </TabsContent>
                        <TabsContent value="python">
                          <pre className="bg-background p-4 rounded-lg text-sm overflow-auto">
{codeExamples.authentication.python}
                          </pre>
                        </TabsContent>
                      </Tabs>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">File Upload Example</h3>
                      <Tabs defaultValue="curl" className="w-full">
                        <TabsList>
                          <TabsTrigger value="curl">cURL</TabsTrigger>
                          <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                          <TabsTrigger value="python">Python</TabsTrigger>
                        </TabsList>
                        <TabsContent value="curl">
                          <pre className="bg-background p-4 rounded-lg text-sm overflow-auto">
{codeExamples.upload.curl}
                          </pre>
                        </TabsContent>
                        <TabsContent value="javascript">
                          <pre className="bg-background p-4 rounded-lg text-sm overflow-auto">
{codeExamples.upload.javascript}
                          </pre>
                        </TabsContent>
                        <TabsContent value="python">
                          <pre className="bg-background p-4 rounded-lg text-sm overflow-auto">
{codeExamples.upload.python}
                          </pre>
                        </TabsContent>
                      </Tabs>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-3">Highlights Management</h3>
                      <Tabs defaultValue="curl" className="w-full">
                        <TabsList>
                          <TabsTrigger value="curl">cURL</TabsTrigger>
                          <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                          <TabsTrigger value="python">Python</TabsTrigger>
                        </TabsList>
                        <TabsContent value="curl">
                          <pre className="bg-background p-4 rounded-lg text-sm overflow-auto">
{codeExamples.highlights.curl}
                          </pre>
                        </TabsContent>
                        <TabsContent value="javascript">
                          <pre className="bg-background p-4 rounded-lg text-sm overflow-auto">
{codeExamples.highlights.javascript}
                          </pre>
                        </TabsContent>
                        <TabsContent value="python">
                          <pre className="bg-background p-4 rounded-lg text-sm overflow-auto">
{codeExamples.highlights.python}
                          </pre>
                        </TabsContent>
                      </Tabs>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* SDKs and Tools */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              SDKs and
              <span className="text-primary"> Tools</span>
            </h2>
            <p className="text-xl text-muted-foreground">Accelerate your development with our official SDKs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'JavaScript/Node.js', icon: DatabaseIcon, color: 'text-yellow-600', features: ['Full API coverage', 'Promise-based', 'TypeScript support'] },
              { name: 'Python', icon: SettingsIcon, color: 'text-blue-600', features: ['Async support', 'Type hints', 'Comprehensive docs'] },
              { name: 'Go', icon: DatabaseZapIcon, color: 'text-green-600', features: ['High performance', 'Goroutine support', 'Lightweight'] }
            ].map((sdk, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <sdk.icon className={`h-6 w-6 ${sdk.color}`} />
                  </div>
                  <h3 className="font-semibold mb-2">{sdk.name}</h3>
                  <ul className="text-sm text-muted-foreground space-y-1 mb-4">
                    {sdk.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircleIcon className="h-3 w-3 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" size="sm" asChild>
                    <Link to={`/sdk/${sdk.name.toLowerCase()}`}>
                      View Documentation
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
              <CardTitle className="text-2xl">Ready to build with our API?</CardTitle>
              <CardDescription>
                Get started with our comprehensive documentation and developer tools.
                Join our developer community and start building amazing integrations.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link to="/docs/api">
                  <FileIcon className="mr-2 h-5 w-5" />
                  Read API Documentation
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/api-explorer">
                  <SearchIcon className="mr-2 h-5 w-5" />
                  Try API Explorer
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/community">
                  <UsersIcon className="mr-2 h-5 w-5" />
                  Join Developer Community
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
