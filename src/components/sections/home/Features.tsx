'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Leaf,
  Scissors,
  TreePine,
  Flower2,
  Droplets,
  Sun,
  Recycle,
  Shield,
  Calendar,
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Leaf,
      title: 'Organic Lawn Care',
      description:
        'Chemical-free treatments using natural fertilizers and organic pest control methods that are safe for your family and pets.',
      badge: 'Eco-Friendly',
    },
    {
      icon: Flower2,
      title: 'Native Garden Design',
      description:
        'Custom landscape designs featuring indigenous plants that thrive naturally and support local wildlife ecosystems.',
      badge: 'Design',
    },
    {
      icon: TreePine,
      title: 'Expert Tree Trimming',
      description:
        'Professional pruning and maintenance by certified arborists to keep your trees healthy and beautiful year-round.',
      badge: 'Tree Care',
    },
    {
      icon: Droplets,
      title: 'Smart Irrigation Systems',
      description:
        'Water-efficient sprinkler systems with smart controllers that reduce water usage by up to 40% while maintaining lush landscapes.',
      badge: 'Water Conservation',
    },
    {
      icon: Calendar,
      title: 'Seasonal Maintenance',
      description:
        'Year-round care programs including spring cleanup, summer maintenance, fall preparation, and winter protection services.',
      badge: 'Maintenance',
    },
    {
      icon: Recycle,
      title: 'Sustainable Practices',
      description:
        'Composting programs, mulch recycling, and eco-friendly disposal methods that minimize environmental impact.',
      badge: 'Sustainability',
    },
    {
      icon: Sun,
      title: 'Drought-Resistant Solutions',
      description:
        'Xeriscaping and drought-tolerant plant selections that create stunning landscapes while conserving precious water resources.',
      badge: 'Conservation',
    },
    {
      icon: Shield,
      title: 'Plant Health Guarantee',
      description:
        'Comprehensive plant warranty and ongoing health monitoring to ensure your landscape investment thrives for years to come.',
      badge: 'Guarantee',
    },
    {
      icon: Scissors,
      title: 'Precision Edging & Trimming',
      description:
        'Meticulous attention to detail with professional-grade equipment for crisp edges and perfectly manicured outdoor spaces.',
      badge: 'Precision',
    },
  ];

  const handleViewPortfolio = () => {
    window.location.href = '/portfolio';
  };

  const handleStartProject = () => {
    window.location.href = '/contact';
  };

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/30">
            Our Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Complete Landscape Solutions for
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Sustainable Beauty
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From organic lawn care to custom garden design, we create and maintain stunning outdoor
            spaces using environmentally responsible practices.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs bg-muted/50">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to transform your outdoor space with eco-friendly landscaping?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleViewPortfolio}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              View Portfolio
            </button>
            <button
              onClick={handleStartProject}
              className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors"
            >
              Start Project
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
