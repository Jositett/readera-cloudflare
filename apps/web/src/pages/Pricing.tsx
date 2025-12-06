/**
 * Pricing Page
 */

import { Check, X, Zap, Crown, Shield, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Pricing() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      description: 'Perfect for casual readers',
      features: [
        'Access to basic reading features',
        'Up to 5 books in library',
        'Basic customization options',
        'Community support',
        'Mobile app access'
      ],
      limitations: [
        'No advanced features',
        'Limited cloud storage',
        'Basic themes only'
      ],
      cta: 'Get Started',
      popular: false
    },
    {
      name: 'Premium',
      price: '$4.99',
      period: '/month',
      description: 'For serious readers',
      features: [
        'Everything in Free',
        'Unlimited books in library',
        'Advanced customization',
        'Priority support',
        'All themes and fonts',
        'Advanced reading analytics',
        'Offline reading',
        'Cloud sync across devices'
      ],
      limitations: [],
      cta: 'Upgrade to Premium',
      popular: true
    },
    {
      name: 'Pro',
      price: '$9.99',
      period: '/month',
      description: 'For power users and authors',
      features: [
        'Everything in Premium',
        'Author dashboard',
        'Advanced analytics',
        'Custom domain support',
        'API access',
        'Team collaboration',
        'Premium support',
        'Early access to new features'
      ],
      limitations: [],
      cta: 'Go Pro',
      popular: false
    }
  ];

  const enterprise = {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large organizations',
    features: [
      'Everything in Pro',
      'Dedicated account manager',
      'Custom integrations',
      'Advanced security features',
      'SLA guarantees',
      'White-label solution',
      'Bulk licensing',
      'Custom feature development'
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Simple, Transparent
              <span className="text-primary"> Pricing</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Choose the plan that fits your reading needs. Upgrade or downgrade anytime.
              All plans include a 14-day free trial.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card 
                key={index} 
                className={`group hover:shadow-lg transition-all duration-300 ${
                  plan.popular ? 'border-primary/50 shadow-lg' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground text-sm px-3 py-1 rounded-full font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader className="pb-6">
                  <div className="flex items-center justify-between mb-4">
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold">{plan.price}</span>
                      <span className="text-sm text-muted-foreground">{plan.period}</span>
                    </div>
                  </div>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Features</h4>
                    <ul className="space-y-2">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-3 text-sm">
                          <Check className="h-4 w-4 text-green-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {plan.limitations.length > 0 && (
                    <div>
                      <h4 className="font-semibold mb-3">Limitations</h4>
                      <ul className="space-y-2">
                        {plan.limitations.map((limitation, limitationIndex) => (
                          <li key={limitationIndex} className="flex items-center gap-3 text-sm text-muted-foreground">
                            <X className="h-4 w-4 text-red-500" />
                            {limitation}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <Button 
                    className={`w-full ${
                      plan.popular 
                        ? 'bg-primary hover:bg-primary/90' 
                        : 'bg-secondary hover:bg-secondary/80'
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Section */}
      <section className="py-16 md:py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-primary/50">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Crown className="h-8 w-8 text-primary" />
                  <CardTitle className="text-3xl">Enterprise</CardTitle>
                </div>
                <CardDescription>{enterprise.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Everything in Pro, plus:</h4>
                    <ul className="space-y-2">
                      {enterprise.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-3 text-sm">
                          <Check className="h-4 w-4 text-green-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Perfect for:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-3 text-sm">
                        <Users className="h-4 w-4 text-primary" />
                        Large organizations
                      </li>
                      <li className="flex items-center gap-3 text-sm">
                        <Shield className="h-4 w-4 text-primary" />
                        Educational institutions
                      </li>
                      <li className="flex items-center gap-3 text-sm">
                        <Zap className="h-4 w-4 text-primary" />
                        Publishing companies
                      </li>
                      <li className="flex items-center gap-3 text-sm">
                        <Crown className="h-4 w-4 text-primary" />
                        Custom solutions
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    Contact Sales
                  </Button>
                  <Button size="lg" variant="outline">
                    Request Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-12 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {[
                {
                  q: 'Can I change my plan later?',
                  a: 'Yes, you can upgrade, downgrade, or cancel your plan at any time. Changes will be applied to your next billing cycle.'
                },
                {
                  q: 'Is there a free trial?',
                  a: 'Yes, all paid plans come with a 14-day free trial. You can explore all features before deciding.'
                },
                {
                  q: 'What payment methods do you accept?',
                  a: 'We accept all major credit cards, PayPal, and bank transfers for enterprise plans.'
                },
                {
                  q: 'Can I get a refund?',
                  a: 'We offer a 30-day money-back guarantee for all paid plans. Contact our support team if you need assistance.'
                },
                {
                  q: 'Do you offer discounts for students or non-profits?',
                  a: 'Yes, we offer special pricing for students and non-profit organizations. Please contact our sales team for more information.'
                }
              ].map((faq, index) => (
                <div key={index} className="border border-border rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}