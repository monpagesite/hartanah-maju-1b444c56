import React, { useEffect, useRef, useState } from 'react';
import { Star, Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Testimonials: React.FC = () => {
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

    const cards = document.querySelectorAll('[data-reveal-testimonial]');
    cards.forEach((card) => observerRef.current?.observe(card));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <section id="testimonials" className="bg-background py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wide text-secondary font-medium mb-3">
            {siteContent.testimonials.overline}
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-text mb-4">
            {siteContent.testimonials.heading}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.testimonials.subtext}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {siteContent.testimonials.reviews.map((review, index) => (
            <div
              key={review.id}
              data-reveal-testimonial
              data-index={index}
              className={`bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-border relative group ${
                visibleCards.has(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-16 h-16 text-primary" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-base md:text-lg text-text leading-relaxed mb-6 relative z-10">
                "{review.text}"
              </p>

              {/* Reviewer Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-surface"
                />
                <div>
                  <div className="font-semibold text-text group-hover:text-primary transition-colors">
                    {review.name}
                  </div>
                  <div className="text-sm text-text-muted">
                    {review.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-surface px-8 py-4 rounded-2xl border border-border">
            <div className="flex -space-x-2">
              {siteContent.testimonials.reviews.slice(0, 4).map((review) => (
                <img
                  key={review.id}
                  src={review.image}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-surface"
                />
              ))}
            </div>
            <div className="text-left">
              <div className="font-semibold text-text">2,000+ Keluarga Malaysia</div>
              <div className="text-sm text-text-muted">Telah menemui rumah impian mereka</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
