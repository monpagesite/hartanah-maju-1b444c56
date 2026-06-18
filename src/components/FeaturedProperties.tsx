import React, { useEffect, useRef, useState } from 'react';
import { Bed, Bath, Square, MapPin, Tag } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const FeaturedProperties: React.FC = () => {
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

    const cards = document.querySelectorAll('[data-reveal]');
    cards.forEach((card) => observerRef.current?.observe(card));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <section id="properties" className="bg-surface py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center md:text-left mb-12">
          <p className="text-sm uppercase tracking-wide text-secondary font-medium mb-3">
            {siteContent.featuredProperties.overline}
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-text mb-4">
            {siteContent.featuredProperties.heading}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl">
            {siteContent.featuredProperties.subtext}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {siteContent.featuredProperties.properties.map((property, index) => (
            <div
              key={property.id}
              data-reveal
              data-index={index}
              className={`bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group ${
                property.featured ? 'md:col-span-2' : ''
              } ${
                visibleCards.has(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Status Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-accent/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    {property.status}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 md:p-6">
                {/* Price */}
                <div className="text-2xl md:text-3xl font-bold text-primary mb-2">
                  {property.price}
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-semibold text-text mb-2 group-hover:text-primary transition-colors">
                  {property.title}
                </h3>

                {/* Location */}
                <div className="flex items-center gap-2 text-text-muted mb-4">
                  <MapPin className="w-4 h-4 text-secondary flex-shrink-0" />
                  <span className="text-sm">{property.location}</span>
                </div>

                {/* Features */}
                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border">
                  {property.beds > 0 && (
                    <div className="flex items-center gap-1.5 text-text-muted">
                      <Bed className="w-4 h-4 text-secondary" />
                      <span className="text-sm font-medium">{property.beds} Bilik</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 text-text-muted">
                    <Bath className="w-4 h-4 text-secondary" />
                    <span className="text-sm font-medium">{property.baths} Bilik Air</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-text-muted">
                    <Square className="w-4 h-4 text-secondary" />
                    <span className="text-sm font-medium">{property.sqft} kps</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button
            onClick={() => document.querySelector('#cta')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-2 border-primary text-primary px-8 py-4 rounded-full text-base md:text-lg font-medium hover:bg-primary hover:text-white transition-all duration-200 active:scale-95 shadow-sm hover:shadow-lg"
          >
            Lihat Semua Hartanah
          </button>
        </div>
      </div>
    </section>
  );
};
