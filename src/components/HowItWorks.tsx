import React, { useEffect, useRef, useState } from 'react';
import * as Icons from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HowItWorks: React.FC = () => {
  const [visibleSteps, setVisibleSteps] = useState<Set<number>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleSteps((prev) => new Set(prev).add(index));
          }
        });
      },
      { threshold: 0.2 }
    );

    const steps = document.querySelectorAll('[data-reveal-step]');
    steps.forEach((step) => observerRef.current?.observe(step));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <section id="how-it-works" className="bg-surface py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wide text-secondary font-medium mb-3">
            {siteContent.howItWorks.overline}
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-text mb-4">
            {siteContent.howItWorks.heading}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.howItWorks.subtext}
          </p>
        </div>

        {/* Steps - Horizontal Timeline */}
        <div className="relative">
          {/* Connection Line - Desktop Only */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-border">
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent opacity-20" />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {siteContent.howItWorks.steps.map((step, index) => {
              const IconComponent = Icons[step.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
              
              return (
                <div
                  key={index}
                  data-reveal-step
                  data-index={index}
                  className={`relative transition-all duration-600 ${
                    visibleSteps.has(index)
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-8'
                  }`}
                  style={{
                    transitionDelay: `${index * 150}ms`,
                  }}
                >
                  {/* Step Number Circle */}
                  <div className="flex justify-center mb-6 relative z-10">
                    <div className="w-20 h-20 bg-white rounded-full border-4 border-primary shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl font-bold text-primary">{step.number}</span>
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-border group">
                    {/* Icon */}
                    <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-secondary/20 transition-all duration-300">
                      <IconComponent className="w-6 h-6 text-secondary" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-semibold text-text mb-3 group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-base text-text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow - Mobile Only */}
                  {index < siteContent.howItWorks.steps.length - 1 && (
                    <div className="lg:hidden flex justify-center my-4">
                      <div className="w-0.5 h-8 bg-gradient-to-b from-primary to-secondary opacity-30" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button
            onClick={() => document.querySelector('#cta')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-primary text-white px-8 py-4 rounded-full text-base md:text-lg font-medium hover:bg-primary-dark transition-all duration-200 hover:-translate-y-1 active:scale-95 shadow-lg hover:shadow-xl"
          >
            Mulakan Sekarang
          </button>
        </div>
      </div>
    </section>
  );
};
