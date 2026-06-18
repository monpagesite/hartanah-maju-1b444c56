import React, { useEffect, useRef, useState } from 'react';
import * as Icons from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const WhyUs: React.FC = () => {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleCards((prev) => new Set(prev).add(index));
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll('[data-reveal-why]');
    cards.forEach((card) => observerRef.current?.observe(card));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <section id="why-us" className="bg-background py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wide text-secondary font-medium mb-3">
            {siteContent.whyUs.overline}
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-text mb-4">
            {siteContent.whyUs.heading}
          </h2>
          <p className="text-lg text-text-muted max-w-3xl mx-auto">
            {siteContent.whyUs.subtext}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteContent.whyUs.features.map((feature, index) => {
            const IconComponent = Icons[feature.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
            
            return (
              <div
                key={index}
                data-reveal-why
                data-index={index}
                className={`bg-white rounded-2xl p-6 md:p-8 border border-border hover:border-primary/30 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group ${
                  visibleCards.has(index)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-secondary/20 transition-all duration-300">
                  <IconComponent className="w-7 h-7 text-secondary" />
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-semibold text-text mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-base text-text-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
