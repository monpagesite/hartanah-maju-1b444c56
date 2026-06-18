import React from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const CTABanner: React.FC = () => {
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${siteContent.meta.whatsapp}`, '_blank');
  };

  const handlePhoneClick = () => {
    window.location.href = `tel:${siteContent.meta.phone}`;
  };

  return (
    <section id="cta" className="bg-gradient-to-br from-primary via-primary-dark to-[#164A31] py-16 md:py-24 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10">
        {/* Overline */}
        <p className="text-sm uppercase tracking-wide text-white/80 font-medium mb-3">
          {siteContent.ctaBanner.overline}
        </p>

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          {siteContent.ctaBanner.heading}
        </h2>

        {/* Subtext */}
        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
          {siteContent.ctaBanner.subtext}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={handlePhoneClick}
            className="bg-white text-primary px-8 py-4 rounded-full text-base md:text-lg font-medium hover:bg-surface transition-all duration-200 hover:-translate-y-1 active:scale-95 shadow-xl hover:shadow-2xl flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <Calendar className="w-5 h-5" />
            {siteContent.ctaBanner.cta.primary}
          </button>
          <button
            onClick={handleWhatsAppClick}
            className="bg-[#25D366] text-white px-8 py-4 rounded-full text-base md:text-lg font-medium hover:bg-[#20BA5A] transition-all duration-200 hover:-translate-y-1 active:scale-95 shadow-xl hover:shadow-2xl flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <MessageCircle className="w-5 h-5" />
            {siteContent.ctaBanner.cta.secondary}
          </button>
        </div>

        {/* Trust Indicator */}
        <div className="mt-10 flex flex-wrap justify-center items-center gap-6 text-white/80 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#25D366] rounded-full animate-pulse" />
            <span>Respons dalam 5 minit</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-white/30" />
          <div className="flex items-center gap-2">
            <span>✓</span>
            <span>Perbincangan 100% percuma</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-white/30" />
          <div className="flex items-center gap-2">
            <span>✓</span>
            <span>Tiada kewajipan</span>
          </div>
        </div>
      </div>
    </section>
  );
};
