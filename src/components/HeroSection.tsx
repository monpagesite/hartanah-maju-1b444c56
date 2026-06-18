import React, { useState, useEffect } from 'react';
import { MessageCircle, Calendar } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const [propertyType, setPropertyType] = useState('Rumah');
  const [location, setLocation] = useState('Lembah Klang');
  const [priceRange, setPriceRange] = useState([100000, 2000000]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const propertiesSection = document.querySelector('#properties');
    if (propertiesSection) {
      propertiesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${siteContent.meta.whatsapp}`, '_blank');
  };

  const formatPrice = (value: number) => {
    if (value >= 1000000) {
      return `RM ${(value / 1000000).toFixed(1)}M`;
    }
    return `RM ${(value / 1000).toFixed(0)}k`;
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-radial from-background via-background to-surface">
      {/* Decorative Pattern */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 400 400" fill="none">
          <circle cx="350" cy="50" r="100" fill="currentColor" className="text-primary" />
          <rect x="250" y="150" width="150" height="150" fill="currentColor" className="text-secondary" transform="rotate(45 325 225)" />
          <circle cx="300" cy="350" r="80" fill="currentColor" className="text-primary" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 w-full">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          {/* Left Content */}
          <div className="md:col-span-3 space-y-6">
            {/* Badge */}
            <div
              className={`transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <span className="bg-accent/10 text-secondary rounded-full px-4 py-2 text-sm font-medium inline-block">
                {siteContent.hero.badge}
              </span>
            </div>

            {/* Heading */}
            <h1
              className={`text-5xl md:text-7xl font-bold text-text leading-tight tracking-tight transition-all duration-600 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              {siteContent.hero.heading.before}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {siteContent.hero.heading.highlight}
              </span>
              {siteContent.hero.heading.after}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {siteContent.hero.heading.highlightEnd}
              </span>
            </h1>

            {/* Subtext */}
            <p
              className={`text-lg md:text-xl text-text-muted leading-relaxed max-w-xl transition-all duration-600 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              {siteContent.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-wrap gap-4 transition-all duration-600 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <button
                onClick={() => document.querySelector('#cta')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-primary text-white px-8 py-4 rounded-full text-base md:text-lg font-medium hover:bg-primary-dark transition-all duration-200 hover:-translate-y-1 active:scale-95 shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                {siteContent.hero.cta.primary}
              </button>
              <button
                onClick={handleWhatsAppClick}
                className="bg-[#25D366] text-white px-8 py-4 rounded-full text-base md:text-lg font-medium hover:bg-[#20BA5A] transition-all duration-200 hover:-translate-y-1 active:scale-95 shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                {siteContent.hero.cta.whatsapp}
              </button>
            </div>
          </div>

          {/* Right Content - Search Card */}
          <div
            className={`md:col-span-2 transition-all duration-800 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <form
              onSubmit={handleSearch}
              className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 border border-border"
            >
              <h2 className="text-2xl font-semibold text-text mb-6">
                {siteContent.hero.searchCard.heading}
              </h2>

              <div className="space-y-4">
                {/* Property Type */}
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    {siteContent.hero.searchCard.propertyType.label}
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full border border-border rounded-xl px-4 py-3 text-text bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  >
                    {siteContent.hero.searchCard.propertyType.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    {siteContent.hero.searchCard.location.label}
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full border border-border rounded-xl px-4 py-3 text-text bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  >
                    {siteContent.hero.searchCard.location.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    {siteContent.hero.searchCard.priceRange.label}
                  </label>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min={siteContent.hero.searchCard.priceRange.min}
                      max={siteContent.hero.searchCard.priceRange.max}
                      step="50000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                    <div className="flex justify-between text-sm text-text-muted">
                      <span>{formatPrice(siteContent.hero.searchCard.priceRange.min)}</span>
                      <span className="font-semibold text-primary">{formatPrice(priceRange[1])}</span>
                      <span>{formatPrice(siteContent.hero.searchCard.priceRange.max)}</span>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-primary text-white px-8 py-4 rounded-xl text-base md:text-lg font-medium hover:bg-primary-dark transition-all duration-200 active:scale-95 shadow-lg hover:shadow-xl mt-2"
                >
                  {siteContent.hero.searchCard.submitButton}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
