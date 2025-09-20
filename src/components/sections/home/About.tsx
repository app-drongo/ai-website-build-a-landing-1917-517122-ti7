'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Target,
  Users,
  Award,
  Globe,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Heart,
  Lightbulb,
  Leaf,
  TreePine,
  Scissors,
  Flower2,
} from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Leaf,
      title: 'Eco-Conscious Approach',
      description:
        'We use only organic fertilizers and sustainable practices to nurture your landscape while protecting the environment for future generations.',
    },
    {
      icon: TreePine,
      title: 'Expert Craftsmanship',
      description:
        'Our certified arborists and landscape designers bring decades of experience to every project, ensuring your outdoor space thrives year-round.',
    },
    {
      icon: Heart,
      title: 'Community Focused',
      description:
        "We're deeply rooted in our local community, supporting native plant species and creating habitats that benefit local wildlife.",
    },
    {
      icon: Globe,
      title: 'Sustainable Future',
      description:
        'Every service we provide is designed to reduce environmental impact while creating beautiful, healthy outdoor spaces that last.',
    },
  ];

  const stats = [
    { value: '2015', label: 'Established', icon: Award },
    { value: '2,500+', label: 'Properties Maintained', icon: Users },
    { value: '100%', label: 'Organic Methods', icon: Leaf },
    { value: '15+', label: 'Service Areas', icon: Globe },
  ];

  const team = [
    {
      name: 'Marcus Thompson',
      role: 'Master Landscaper & Founder',
      image: 'MT',
      bio: 'Certified Master Gardener with 20+ years creating sustainable outdoor environments.',
    },
    {
      name: 'Elena Rodriguez',
      role: 'Lead Garden Designer',
      image: 'ER',
      bio: 'Award-winning designer specializing in native plant ecosystems and water-wise gardens.',
    },
    {
      name: 'James Mitchell',
      role: 'Certified Arborist',
      image: 'JM',
      bio: 'ISA Certified Arborist with expertise in tree health, pruning, and urban forestry.',
    },
    {
      name: 'Sarah Chen',
      role: 'Sustainability Coordinator',
      image: 'SC',
      bio: 'Environmental scientist ensuring all practices meet the highest eco-friendly standards.',
    },
  ];

  const handleReadStory = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewTeam = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/30">
            <Leaf className="size-3 mr-2" />
            Our Story
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Cultivating Beautiful Landscapes
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Since 2015
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We're passionate landscape professionals dedicated to creating stunning, sustainable
            outdoor spaces that enhance your property while protecting our planet's precious
            ecosystems.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Growing Green Dreams</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded by Master Landscaper Marcus Thompson, GreenThumb Landscapes began with a
                simple vision: creating beautiful outdoor spaces using only sustainable,
                eco-friendly practices.
              </p>
              <p>
                After witnessing the harmful effects of chemical-heavy lawn care on local
                ecosystems, Marcus pioneered organic landscape maintenance techniques that nurture
                both your property and the environment.
              </p>
              <p>
                Today, we proudly maintain over 2,500 properties across 15 service areas, using 100%
                organic methods and native plant species to create thriving outdoor sanctuaries.
              </p>
            </div>
            <Button onClick={handleReadStory} className="group bg-primary hover:bg-primary/90">
              <TreePine className="mr-2 size-4" />
              Explore Our Services
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div className="relative">
            <Card className="border-primary/20 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "Every garden tells a story of harmony between human creativity and nature's
                      wisdom."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">
                      - Marcus Thompson, Founder
                    </cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                key={index}
                className="text-center border-primary/20 hover:border-primary/40 transition-colors bg-card/50"
              >
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2 text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Green Values</h3>
            <p className="text-muted-foreground">
              The sustainable principles that guide every decision we make and every landscape we
              create.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="border-primary/20 hover:border-primary/40 transition-all duration-300 group bg-card/50"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Meet Our Green Team</h3>
            <p className="text-muted-foreground">
              Certified professionals passionate about creating sustainable landscapes that benefit
              both you and the environment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card
                key={index}
                className="border-primary/20 hover:border-primary/40 transition-all duration-300 group bg-card/50"
              >
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Button
              onClick={handleViewTeam}
              variant="outline"
              className="group border-primary/30 hover:border-primary"
            >
              <Users className="mr-2 size-4" />
              Schedule Consultation
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "GreenThumb transformed our property into a stunning eco-paradise. Their organic
                approach created a thriving garden that attracts butterflies and birds while
                requiring minimal water."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold">
                  RW
                </div>
                <div className="text-left">
                  <div className="font-semibold">Rebecca Williams</div>
                  <div className="text-sm text-muted-foreground">Homeowner, Riverside Gardens</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
