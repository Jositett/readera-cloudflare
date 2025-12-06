/**
 * Features Page
 */

import { BookOpen, Eye, Settings, Users, Globe, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Features() {
  const features = [
    {
      icon: Eye,
      title: 'Distraction-Free Reading',
      description: 'Clean, minimal interface designed to keep you focused on your reading without interruptions.',
      features: ['Dark mode support', 'Customizable font sizes', 'Line spacing options', 'Night reading mode']
    },
    {
      icon: BookOpen,
      title: 'Multi-Format Support',
      description: 'Read your favorite books in any format you prefer.',
      features: ['EPUB', 'PDF', 'MOBI', 'Plain Text']
    },
    {
      icon: Settings,
      title: 'Advanced Customization',
      description: 'Personalize your reading experience to match your preferences.',
      features: ['Theme customization', 'Font selection', 'Reading progress tracking', 'Bookmark management']
    },
    {
      icon: Users,
      title: 'User Management',
      description: 'Complete user system with secure authentication and profile management.',
      features: ['Email verification', 'Password reset', 'Profile customization', 'Reading history']
    },
    {
      icon: Globe,
      title: 'Cloud Sync',
      description: 'Access your library and reading progress from any device.',
      features: ['Cross-device sync', 'Automatic backups', 'Offline reading', 'Progress restoration']
    },
    {
      icon: Zap,
      title: 'Performance Optimized',
      description: 'Built for speed and reliability with modern technologies.',
      features: ['Fast loading times', 'Responsive design', 'Optimized for all devices', 'Minimal resource usage']
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Powerful Features for
              <span className="text-primary"> Better Reading</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Experience reading like never before with our modern, feature-rich platform designed 
              to enhance your reading journey and keep you engaged with your favorite content.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Get Started
              </Button>
              <Button size="lg" variant="outline">
                View Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-2">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </div>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {feature.features.map((featureItem, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm">
                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                        {featureItem}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Ready to enhance your reading experience?
            </h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of readers who have already discovered the joy of distraction-free reading.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Start Reading Today
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}