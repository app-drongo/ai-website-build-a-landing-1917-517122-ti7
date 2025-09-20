// components/hero/SplitHero.tsx
'use client';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2, Leaf } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Hero() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ACTION_PLACEHOLDER_START
  const handlePrimaryAction = () => {
    router.push('/'); // Navigate to consultation booking
  };

  const handleSecondaryAction = () => {
    setIsModalOpen(true); // Open portfolio showcase modal
  };
  // ACTION_PLACEHOLDER_END

  return (
    <section className="relative overflow-hidden bg-background">
      {/* Natural gradient and organic pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/15" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.08)_1px,transparent_1px)] [background-size:32px_32px] opacity-60" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:gap-20 lg:py-32">
          {/* LEFT: Content */}
          <div className="flex flex-col justify-center">
            {/* Eco Badge */}
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/15 px-4 py-2 text-sm font-medium text-primary">
              <Leaf className="h-4 w-4" />
              100% Organic & Sustainable
            </div>

            {/* Headline */}
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Transform your landscape with
              <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                GreenThumb Experts
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Professional lawn care, stunning garden design, and expert tree services. We create
              thriving outdoor spaces using eco-friendly practices that protect your family and the
              environment.
            </p>

            {/* Service highlights */}
            <ul className="mt-6 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
              {[
                'Organic lawn treatments',
                'Custom garden design',
                'Professional tree care',
                'Seasonal maintenance',
              ].map(item => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-primary" />
                  {item}
                </li>
              ))}
            </ul>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                className="group px-7 text-base bg-primary hover:bg-primary/90"
                onClick={handlePrimaryAction}
                data-action-type="primary-cta"
              >
                Schedule Free Consultation
                <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base border-primary/30 hover:bg-primary/10"
                onClick={handleSecondaryAction}
                data-action-type="secondary-cta"
              >
                <Leaf className="mr-2 size-5" /> View Our Work
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">500+</span>
                <span>Happy Clients</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">15 Years</span>
                <span>Experience</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Visual */}
          <div className="relative">
            {/* Main image container */}
            <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-card shadow-2xl">
              <div className="aspect-[4/3] relative">
                <Image
                  src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1920&auto=format&fit=crop"
                  alt="Beautiful landscaped garden with lush green lawn and professional design"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Service badge overlay */}
              <div className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1.5 text-xs font-medium shadow-lg border border-primary/20">
                <span className="flex items-center gap-1">
                  <Leaf className="h-3 w-3 text-primary" />
                  Eco-Certified
                </span>
              </div>
            </div>

            {/* Floating service cards */}
            <div className="absolute -right-6 -top-6 hidden w-40 rounded-xl border border-primary/20 bg-background/95 p-4 shadow-xl sm:block">
              <p className="text-xs text-muted-foreground">This Month</p>
              <p className="text-sm font-semibold text-foreground">25 Gardens Transformed</p>
              <div className="mt-1 flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
                <span className="text-xs text-primary">Active Projects</span>
              </div>
            </div>

            <div className="absolute -left-6 -bottom-6 hidden w-40 rounded-xl border border-primary/20 bg-background/95 p-4 shadow-xl sm:block">
              <p className="text-xs text-muted-foreground">Customer Rating</p>
              <p className="text-sm">
                <span className="font-semibold text-foreground">4.9/5</span> ⭐⭐⭐⭐⭐
              </p>
              <p className="text-xs text-muted-foreground mt-1">Based on 200+ reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
