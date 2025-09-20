'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Leaf,
  TreePine,
  Scissors,
  Calendar,
  Droplets,
  Flower2,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: 'organic-lawn-care',
      title: 'Organic Lawn Care',
      description:
        "100% organic treatments and maintenance for a lush, healthy lawn that's safe for your family and pets.",
      icon: Leaf,
      badge: 'Eco-Friendly',
      features: ['Organic Fertilization', 'Natural Weed Control', 'Soil Health Testing'],
      link: '/services/lawn-care',
    },
    {
      id: 'native-garden-design',
      title: 'Native Garden Design',
      description:
        'Custom landscape designs using native plants that thrive naturally and support local ecosystems.',
      icon: Flower2,
      features: ['Native Plant Selection', 'Water-Wise Design', 'Pollinator Gardens'],
      link: '/services/garden-design',
    },
    {
      id: 'expert-tree-care',
      title: 'Expert Tree Care',
      description:
        'Professional tree trimming, pruning, and health assessments to keep your trees strong and beautiful.',
      icon: TreePine,
      badge: 'Certified',
      features: ['ISA Certified Arborists', 'Disease Prevention', 'Storm Damage Repair'],
      link: '/services/tree-care',
    },
    {
      id: 'seasonal-maintenance',
      title: 'Seasonal Maintenance',
      description:
        'Year-round property care including leaf removal, mulching, and seasonal plantings.',
      icon: Calendar,
      features: ['Spring Cleanup', 'Fall Leaf Removal', 'Winter Protection'],
      link: '/services/seasonal-care',
    },
    {
      id: 'irrigation-systems',
      title: 'Smart Irrigation',
      description:
        'Water-efficient irrigation systems that conserve resources while keeping your landscape thriving.',
      icon: Droplets,
      features: ['Drip Irrigation', 'Smart Controllers', 'Water Conservation'],
      link: '/services/irrigation',
    },
    {
      id: 'landscape-maintenance',
      title: 'Landscape Maintenance',
      description:
        'Comprehensive ongoing care to maintain the beauty and health of your outdoor spaces.',
      icon: Scissors,
      badge: 'Popular',
      features: ['Weekly Service', 'Organic Methods', 'Equipment Included'],
      link: '/services/maintenance',
    },
  ];

  const handleViewPortfolio = () => {
    window.location.href = '/portfolio';
  };

  const handleStartProject = () => {
    window.location.href = '/consultation';
  };

  const handleServiceClick = (link: string) => {
    window.location.href = link;
  };

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-4 py-2 bg-accent/10 text-accent border-accent/20"
          >
            GreenThumb Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Sustainable Landscaping
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Solutions
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Eco-friendly landscaping services that enhance your property while protecting the
            environment
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(service => {
            const Icon = service.icon;

            return (
              <Card
                key={service.id}
                className="group relative overflow-hidden border-border/50 hover:border-accent/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10"
              >
                {/* Background Gradient on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="size-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                      <Icon className="size-6 text-accent" />
                    </div>
                    {service.badge && (
                      <Badge
                        variant="secondary"
                        className="text-xs bg-primary/10 text-primary border-primary/20"
                      >
                        {service.badge}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl group-hover:text-accent transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative space-y-4">
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>

                  {/* Features List */}
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <CheckCircle className="size-3 text-accent mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Learn More Link */}
                  <Button
                    variant="ghost"
                    className="w-full group/btn justify-between hover:bg-accent/10"
                    onClick={() => handleServiceClick(service.link)}
                  >
                    <span>Learn More</span>
                    <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-accent/20 transition-colors duration-300 pointer-events-none" />
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to transform your outdoor space with sustainable practices?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={handleStartProject} className="bg-accent hover:bg-accent/90">
              Start Project
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={handleViewPortfolio}
              className="border-accent/20 hover:bg-accent/10"
            >
              View Portfolio
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
