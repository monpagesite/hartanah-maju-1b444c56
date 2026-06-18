import React, { useState, useEffect } from 'react';
import { Home, Menu, X, Phone, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${siteContent.meta.whatsapp}`, '_blank');
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={`flex items-center gap-2 text-2xl font-bold transition-colors duration-300 ${
                isScrolled ? 'text-text' : 'text-white'
              }`}
            >
              <Home className="w-7 h-7" />
              <span>{siteContent.header.logo}</span>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {siteContent.header.nav.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className={`text-base font-medium transition-colors duration-200 hover:text-primary ${
                    isScrolled ? 'text-text' : 'text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href={`tel:${siteContent.meta.phone}`}
                className={`flex items-center gap-2 text-base font-medium transition-colors duration-200 ${
                  isScrolled ? 'text-text' : 'text-white'
                }`}
              >
                <Phone className="w-4 h-4" />
                <span>{siteContent.meta.phone}</span>
              </a>
              <button
                onClick={handleWhatsAppClick}
                className="bg-primary text-white px-6 py-2.5 rounded-full text-base font-medium hover:bg-primary-dark transition-all duration-200 active:scale-95"
              >
                {siteContent.header.cta}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-3">
              <button
                onClick={handleWhatsAppClick}
                className={`p-2 rounded-full transition-colors duration-200 ${
                  isScrolled ? 'text-text hover:bg-surface' : 'text-white hover:bg-white/10'
                }`}
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-6 h-6" />
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  isScrolled ? 'text-text hover:bg-surface' : 'text-white hover:bg-white/10'
                }`}
                aria-label="Menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-text/80 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 w-full max-w-sm bg-background shadow-2xl">
            <div className="flex flex-col h-full">
              {/* Close Button */}
              <div className="flex justify-end p-6">
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-lg hover:bg-surface transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col items-center gap-8 px-6 py-8">
                {siteContent.header.nav.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className="text-3xl font-semibold text-text hover:text-primary transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
                <a
                  href={`tel:${siteContent.meta.phone}`}
                  className="flex items-center gap-3 text-2xl font-medium text-text hover:text-primary transition-colors mt-4"
                >
                  <Phone className="w-6 h-6" />
                  <span>{siteContent.meta.phone}</span>
                </a>
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
