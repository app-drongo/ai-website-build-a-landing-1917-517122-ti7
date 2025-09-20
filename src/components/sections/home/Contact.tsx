'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  Users,
  Headphones,
  Leaf,
  TreePine,
  Flower2,
  Scissors,
} from 'lucide-react';

export default function Contact() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  });

  // ACTION_PLACEHOLDER_START
  const handleScheduleConsultation = () => {
    router.push('/');
  };
  const handleViewPortfolio = () => {
    router.push('/');
  };
  // ACTION_PLACEHOLDER_END

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    handleScheduleConsultation();
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactMethods = [
    {
      icon: Phone,
      title: 'Free Consultation',
      description: 'Discuss your landscaping needs',
      contact: '(555) GREEN-01',
      action: 'Call Now',
    },
    {
      icon: Mail,
      title: 'Email Estimate',
      description: 'Get a detailed project quote',
      contact: 'estimates@greenthumb.com',
      action: 'Send Email',
    },
    {
      icon: MessageSquare,
      title: 'Quick Questions',
      description: 'Chat about organic solutions',
      contact: 'Available 7 days a week',
      action: 'Start Chat',
    },
  ];

  const serviceAreas = [
    {
      city: 'Downtown Metro',
      address: 'Serving 25+ neighborhoods',
      coverage: '100% Organic Methods',
    },
    {
      city: 'Suburban Districts',
      address: 'Family-friendly communities',
      coverage: 'Native Plant Specialists',
    },
    {
      city: 'Rural Properties',
      address: 'Large estates & acreage',
      coverage: 'Sustainable Practices',
    },
  ];

  const services = [
    'Organic Lawn Care',
    'Native Garden Design',
    'Expert Tree Trimming',
    'Seasonal Maintenance',
    'Landscape Installation',
    'Irrigation Systems',
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-4 py-2 bg-primary/10 text-primary border-primary/20"
          >
            <Leaf className="size-3 mr-1" />
            Contact GreenThumb
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Transform Your
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Outdoor Space?
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Get your free consultation today! Our eco-friendly landscaping experts are ready to
            create the sustainable outdoor paradise you've been dreaming of.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Contact Form */}
          <Card className="border-border/50 shadow-lg">
            <CardHeader className="bg-primary/5 rounded-t-lg">
              <CardTitle className="text-2xl flex items-center gap-2">
                <Send className="size-6 text-primary" />
                Schedule Free Consultation
              </CardTitle>
              <CardDescription>
                Tell us about your project and we'll provide a custom organic landscaping solution
                within 24 hours.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium mb-2">
                    Service Interest
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  >
                    <option value="">Select a service...</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                    placeholder="Describe your outdoor space, goals, and any specific eco-friendly requirements..."
                  />
                </div>

                <div className="space-y-3">
                  <Button
                    type="submit"
                    className="w-full text-base py-6 group bg-primary hover:bg-primary/90"
                  >
                    Schedule Free Consultation
                    <Leaf className="ml-2 size-4 transition-transform group-hover:rotate-12" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full text-base py-3"
                    onClick={handleViewPortfolio}
                  >
                    View Our Work
                    <TreePine className="ml-2 size-4" />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Quick Contact Methods */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Headphones className="size-5 text-primary" />
                Get Your Free Estimate
              </h3>
              <div className="grid gap-4">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <Card
                      key={index}
                      className="border-border/50 hover:border-primary/20 transition-colors cursor-pointer group hover:shadow-md"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <Icon className="size-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{method.title}</h4>
                            <p className="text-sm text-muted-foreground mb-2">
                              {method.description}
                            </p>
                            <p className="font-medium text-primary">{method.contact}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Service Areas */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <MapPin className="size-5 text-primary" />
                Service Areas
              </h3>
              <div className="space-y-3">
                {serviceAreas.map((area, index) => (
                  <div key={index} className="p-4 border border-border/50 rounded-lg bg-card/50">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">{area.city}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{area.address}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
                        {area.coverage}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Business Hours & Trust Indicators */}
            <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-primary/10">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Clock className="size-5 text-primary" />
                  Service Hours
                </h3>
                <div className="space-y-2 text-sm mb-6">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span>7:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span>8:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span>Emergency calls only</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <p className="text-sm text-primary font-medium flex items-center gap-2">
                      <Users className="size-4" />
                      2,500+ properties maintained since 2015
                    </p>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <p className="text-sm text-primary font-medium flex items-center gap-2">
                      <Leaf className="size-4" />
                      100% organic methods guaranteed
                    </p>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <p className="text-sm text-primary font-medium flex items-center gap-2">
                      <Flower2 className="size-4" />
                      15 years of eco-friendly expertise
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
